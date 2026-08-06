const seedRecipients = [
  { id: "emp-001", name: "Payroll Cohort A", address: "GCOHORTA7STELLARPRIVATE", tier: "employee_verified", limit: 2500, allowed: true },
  { id: "ven-014", name: "Andes Robotics SRL", address: "GANDES7KYC4TESTNETCONFIDENTIAL", tier: "business_verified", limit: 10000, allowed: true },
  { id: "rwa-302", name: "RWA Investor Desk 302", address: "GRWAINVESTOR302ACCREDITED", tier: "investor_accredited", limit: 50000, allowed: true },
  { id: "blocked-9", name: "Unverified Counterparty", address: "GUNKNOWNNOIDENTITY", tier: "unverified", limit: 0, allowed: false },
];

const initialState = {
  tvl: 128450,
  ledger: [],
  recipients: seedRecipients,
  disclosures: [],
  nextLedger: 3146500,
};

let state = loadState();

function loadState() {
  const stored = localStorage.getItem("auditline-state");
  if (!stored) return structuredClone(initialState);
  try {
    return JSON.parse(stored);
  } catch {
    return structuredClone(initialState);
  }
}

function saveState() {
  localStorage.setItem("auditline-state", JSON.stringify(state));
}

function shortHash(value) {
  return `${value.slice(0, 10)}...${value.slice(-8)}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;",
  }[char]));
}

async function digest(input) {
  const bytes = new TextEncoder().encode(input);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function money(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

function nowLabel() {
  return new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date());
}

function switchTab(id) {
  document.querySelectorAll(".tab").forEach((tab) => tab.classList.toggle("is-active", tab.dataset.tab === id));
  document.querySelectorAll(".view").forEach((view) => view.classList.toggle("is-visible", view.id === id));
}

function renderRecipients() {
  const select = document.getElementById("recipientSelect");
  select.innerHTML = state.recipients.map((r) => `<option value="${escapeHtml(r.id)}">${escapeHtml(r.name)} - ${escapeHtml(r.tier)}</option>`).join("");

  document.getElementById("recipientCards").innerHTML = state.recipients.map((r) => `
    <article class="card">
      <strong>${escapeHtml(r.name)}</strong>
      <p class="hash">${escapeHtml(r.address)}</p>
      <span class="pill ${r.allowed ? "" : "deny"}">${r.allowed ? "ALLOW" : "BLOCK"}</span>
      <span class="pill">${escapeHtml(r.tier)}</span>
      <span class="pill">cap ${money(r.limit)}</span>
    </article>
  `).join("");
}

function renderLedger() {
  document.getElementById("metricTvl").textContent = money(state.tvl);
  document.getElementById("metricAllowed").textContent = String(state.recipients.filter((r) => r.allowed).length);
  document.getElementById("metricAudits").textContent = String(state.disclosures.filter((d) => !d.revealed).length);

  document.getElementById("operatorRows").innerHTML = state.ledger.map((tx) => `
    <tr>
      <td>${escapeHtml(tx.time)}</td>
      <td>${escapeHtml(tx.recipientName)}</td>
      <td>${escapeHtml(tx.purpose)}</td>
      <td>${money(tx.amount)}</td>
      <td><span class="pill">${escapeHtml(tx.policy)}</span></td>
      <td class="hash">${shortHash(tx.commitment)}</td>
    </tr>
  `).join("") || `<tr><td colspan="6">No private movements yet.</td></tr>`;

  document.getElementById("publicRows").innerHTML = state.ledger.map((tx) => `
    <tr>
      <td>${tx.ledger}</td>
      <td class="hash">${shortHash(tx.commitment)}</td>
      <td class="hash">${shortHash(tx.nullifier)}</td>
      <td class="hash">${shortHash(tx.policyHash)}</td>
      <td><span class="pill">CONFIDENTIAL</span></td>
    </tr>
  `).join("") || `<tr><td colspan="5">No public commitments yet.</td></tr>`;

  document.getElementById("auditQueue").innerHTML = state.disclosures.map((item) => `
    <article class="audit-item">
      <div>
        <strong>${escapeHtml(item.requestId)}</strong>
        <p>${escapeHtml(item.reason)}</p>
        <p class="hash">${shortHash(item.commitment)}</p>
      </div>
      <button class="ghost" data-disclose="${item.txId}">${item.revealed ? "View" : "Reveal"}</button>
    </article>
  `).join("") || `<p class="hint">Create a payment to generate a scoped audit request.</p>`;
}

function drawFlow() {
  const canvas = document.getElementById("flowCanvas");
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#191914";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(244,241,232,0.12)";
  for (let x = 0; x < w; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const nodes = [
    ["Policy", 110, 96, "#b62f2f"],
    ["Treasury", 310, 210, "#fffaf0"],
    ["Private Pool", 520, 118, "#1e6f63"],
    ["Auditor", 560, 304, "#1d4d7a"],
  ];

  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(255,250,240,0.62)";
  [[0,1], [1,2], [2,3], [1,3]].forEach(([a,b]) => {
    ctx.beginPath();
    ctx.moveTo(nodes[a][1], nodes[a][2]);
    ctx.lineTo(nodes[b][1], nodes[b][2]);
    ctx.stroke();
  });

  nodes.forEach(([label, x, y, color]) => {
    ctx.beginPath();
    ctx.arc(x, y, 44, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "#fffaf0";
    ctx.stroke();
    ctx.fillStyle = color === "#fffaf0" ? "#171814" : "#fffaf0";
    ctx.font = "700 18px Georgia";
    ctx.textAlign = "center";
    ctx.fillText(label, x, y + 6);
  });

  ctx.fillStyle = "#fffaf0";
  ctx.font = "14px Trebuchet MS";
  ctx.textAlign = "left";
  ctx.fillText("Observer output: commitment + nullifier + policy hash", 28, h - 34);
}

async function createPayment(data) {
  const recipient = state.recipients.find((r) => r.id === data.recipientId);
  const amount = Number(data.amount);
  if (!recipient || !recipient.allowed) return { ok: false, reason: "Recipient is not allow-listed." };
  if (amount > recipient.limit) return { ok: false, reason: `Amount exceeds recipient cap ${money(recipient.limit)}.` };
  if (amount > state.tvl) return { ok: false, reason: "Insufficient private treasury TVL." };

  const entropy = `${Date.now()}-${recipient.address}-${amount}-${data.memo}-${state.nextLedger}`;
  const commitment = await digest(`auditline:commitment:${entropy}`);
  const nullifier = await digest(`auditline:nullifier:${recipient.address}:${state.nextLedger}`);
  const policyHash = await digest(`auditline:policy:${recipient.tier}:${recipient.limit}:${data.purpose}`);
  const txId = await digest(`auditline:tx:${commitment}`);
  const tx = {
    txId,
    ledger: state.nextLedger++,
    time: nowLabel(),
    recipientId: recipient.id,
    recipientName: recipient.name,
    purpose: data.purpose,
    amount,
    memo: data.memo,
    policy: "ALLOW",
    commitment,
    nullifier,
    policyHash,
  };
  state.tvl -= amount;
  state.ledger.unshift(tx);
  state.disclosures.unshift({
    txId,
    requestId: `AUD-${String(state.disclosures.length + 1).padStart(3, "0")}`,
    reason: `${data.purpose} spot check`,
    commitment,
    revealed: false,
  });
  saveState();
  return { ok: true };
}

function reveal(txId) {
  const tx = state.ledger.find((item) => item.txId === txId);
  const disclosure = state.disclosures.find((item) => item.txId === txId);
  if (!tx || !disclosure) return;
  disclosure.revealed = true;
  saveState();
  document.getElementById("disclosureOutput").textContent = JSON.stringify({
    scope: "single_payment",
    requestId: disclosure.requestId,
    recipient: tx.recipientName,
    purpose: tx.purpose,
    amount: tx.amount,
    memo: tx.memo,
    commitment: tx.commitment,
    nullifier: tx.nullifier,
    statement: "Commitment opens to the disclosed amount for this audit request only.",
  }, null, 2);
  render();
}

function render() {
  renderRecipients();
  renderLedger();
  drawFlow();
}

document.querySelectorAll(".tab").forEach((tab) => tab.addEventListener("click", () => switchTab(tab.dataset.tab)));

document.getElementById("paymentForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const result = await createPayment({
    recipientId: document.getElementById("recipientSelect").value,
    purpose: document.getElementById("purpose").value,
    amount: document.getElementById("amount").value,
    memo: document.getElementById("memo").value,
  });
  const status = document.getElementById("policyStatus");
  status.textContent = result.ok ? "Policy approved" : result.reason;
  status.classList.toggle("good", result.ok);
  render();
});

document.getElementById("recipientForm").addEventListener("submit", (event) => {
  event.preventDefault();
  state.recipients.unshift({
    id: `rec-${Date.now()}`,
    name: document.getElementById("newName").value,
    address: document.getElementById("newAddress").value,
    tier: document.getElementById("newTier").value,
    limit: Number(document.getElementById("newLimit").value),
    allowed: true,
  });
  saveState();
  render();
});

document.getElementById("auditQueue").addEventListener("click", (event) => {
  const button = event.target.closest("[data-disclose]");
  if (button) reveal(button.dataset.disclose);
});

document.getElementById("resetDemo").addEventListener("click", () => {
  state = structuredClone(initialState);
  saveState();
  render();
});

document.getElementById("seedPayroll").addEventListener("click", async () => {
  await createPayment({ recipientId: "emp-001", purpose: "payroll", amount: 1850, memo: "Batch payroll A" });
  await createPayment({ recipientId: "ven-014", purpose: "vendor", amount: 4200, memo: "Robotics invoice settlement" });
  render();
});

render();
