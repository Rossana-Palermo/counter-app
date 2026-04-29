
const state = {
  count:   parseInt(localStorage.getItem("cv"))   || 0,
  step:    parseInt(localStorage.getItem("cs"))   || 1,
  history: JSON.parse(localStorage.getItem("ch")) || [],
  maxVal:  parseInt(localStorage.getItem("cmax")) || 0,
  minVal:  parseInt(localStorage.getItem("cmin")) || 0,
  ops:     parseInt(localStorage.getItem("cops")) || 0,
};


let displayEl, historyListEl, toastEl, stepValEl;
let statOpsEl, statMaxEl, statMinEl;


function persist() {
  localStorage.setItem("cv",   state.count);
  localStorage.setItem("cs",   state.step);
  localStorage.setItem("ch",   JSON.stringify(state.history));
  localStorage.setItem("cmax", state.maxVal);
  localStorage.setItem("cmin", state.minVal);
  localStorage.setItem("cops", state.ops);
  showToast("// SAVED");
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastEl._t);
  toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 1100);
}


function updateDisplay() {
  displayEl.textContent = state.count;
  displayEl.classList.remove("positive","negative","zero","pop","glitch");
  void displayEl.offsetWidth;
  displayEl.classList.add("pop", "glitch");
  if (state.count > 0)      displayEl.classList.add("positive");
  else if (state.count < 0) displayEl.classList.add("negative");
  else                       displayEl.classList.add("zero");
}

function updateStats() {
  statOpsEl.textContent = state.ops;
  statMaxEl.textContent = state.maxVal;
  statMaxEl.className = "stat-val" + (state.maxVal !== 0 ? " pink" : "");
  statMinEl.textContent = state.minVal;
  statMinEl.className = "stat-val" + (state.minVal < 0 ? " cyan" : "");
}


function addHistory(op, val, result) {
  state.history.unshift({
    op, val, result,
    time: new Date().toLocaleTimeString("it-IT", { hour:"2-digit", minute:"2-digit", second:"2-digit" })
  });
  if (state.history.length > 10) state.history.pop();
  renderHistory();
}

function renderHistory() {
  historyListEl.innerHTML = "";
  if (!state.history.length) {
    const e = document.createElement("div");
    e.className = "h-item";
    e.style.cssText = "color:rgba(255,0,200,0.2);border-color:transparent;font-size:10px;letter-spacing:.12em;";
    e.textContent = "// nessuna operazione";
    historyListEl.appendChild(e);
    return;
  }
  state.history.forEach(({ op, val, result, time }) => {
    const item = document.createElement("div");
    item.className = "h-item " + (op === "+" ? "up" : "down");

    const opEl  = document.createElement("span");
    opEl.className = "h-op";
    opEl.textContent = `${op}${val}`;

    const resEl = document.createElement("span");
    resEl.className = "h-res " + (result >= 0 ? "pos" : "neg");
    resEl.textContent = `→ ${result}`;

    const timeEl = document.createElement("span");
    timeEl.className = "h-time";
    timeEl.textContent = time;

    item.appendChild(opEl);
    item.appendChild(resEl);
    item.appendChild(timeEl);
    historyListEl.appendChild(item);
  });
}


function increment() {
  state.count += state.step;
  state.ops++;
  if (state.count > state.maxVal) state.maxVal = state.count;
  updateDisplay();
  addHistory("+", state.step, state.count);
  updateStats();
  persist();
}

function decrement() {
  state.count -= state.step;
  state.ops++;
  if (state.count < state.minVal) state.minVal = state.count;
  updateDisplay();
  addHistory("−", state.step, state.count);
  updateStats();
  persist();
}

function reset() {
  state.count = 0;
  state.history = [];
  state.maxVal = 0;
  state.minVal = 0;
  state.ops = 0;
  updateDisplay();
  renderHistory();
  updateStats();
  persist();
}

function changeStep(delta) {
  state.step = Math.max(1, state.step + delta);
  stepValEl.textContent = state.step;
  persist();
}


function buildUI() {
  const app = document.getElementById("app");

  
  const topbar = document.createElement("div");
  topbar.className = "topbar";
  topbar.innerHTML = `
    <div class="sys-id">SYS_<span>CNT</span>_v2.0</div>
    <div class="status-pill"><div class="pulse"></div>ONLINE</div>
  `;
  app.appendChild(topbar);

  
  const panel = document.createElement("div");
  panel.className = "panel";
  panel.innerHTML = `<div class="corner-br"></div><div class="corner-tl2"></div>`;
  app.appendChild(panel);

  
  const dispSec = document.createElement("div");
  dispSec.className = "display-section";

  const secLabel = document.createElement("div");
  secLabel.className = "section-label";
  secLabel.textContent = "OUTPUT VALORE";

  displayEl = document.createElement("div");
  displayEl.className = "display zero";
  displayEl.textContent = state.count;

  dispSec.appendChild(secLabel);
  dispSec.appendChild(displayEl);
  panel.appendChild(dispSec);

  
  const btnSec = document.createElement("div");
  btnSec.className = "btn-section";

  const btnRow = document.createElement("div");
  btnRow.className = "btn-row";

  const btnDec = document.createElement("button");
  btnDec.className = "btn dec";
  btnDec.textContent = "−";
  btnDec.setAttribute("aria-label","Decrementa");
  btnDec.addEventListener("click", decrement);

  const btnRst = document.createElement("button");
  btnRst.className = "btn-rst";
  btnRst.textContent = "RST";
  btnRst.addEventListener("click", reset);

  const btnInc = document.createElement("button");
  btnInc.className = "btn inc";
  btnInc.textContent = "+";
  btnInc.setAttribute("aria-label","Incrementa");
  btnInc.addEventListener("click", increment);

  btnRow.appendChild(btnDec);
  btnRow.appendChild(btnRst);
  btnRow.appendChild(btnInc);
  btnSec.appendChild(btnRow);

  
  const stepRow = document.createElement("div");
  stepRow.className = "step-row";

  const stepLabel = document.createElement("div");
  stepLabel.className = "step-label";
  stepLabel.textContent = "STEP_SIZE";

  const stepControls = document.createElement("div");
  stepControls.className = "step-controls";

  const stepMinus = document.createElement("button");
  stepMinus.className = "step-btn";
  stepMinus.textContent = "−";
  stepMinus.addEventListener("click", () => changeStep(-1));

  stepValEl = document.createElement("div");
  stepValEl.className = "step-val";
  stepValEl.textContent = state.step;

  const stepPlus = document.createElement("button");
  stepPlus.className = "step-btn";
  stepPlus.textContent = "+";
  stepPlus.addEventListener("click", () => changeStep(1));

  stepControls.appendChild(stepMinus);
  stepControls.appendChild(stepValEl);
  stepControls.appendChild(stepPlus);
  stepRow.appendChild(stepLabel);
  stepRow.appendChild(stepControls);
  btnSec.appendChild(stepRow);

  panel.appendChild(btnSec);

  
  const statsSec = document.createElement("div");
  statsSec.className = "stats-section";

  [
    { label: "OPS_TOTAL", ref: "ops" },
    { label: "MAX_VALUE", ref: "max" },
    { label: "MIN_VALUE", ref: "min" },
  ].forEach(({ label, ref }) => {
    const s = document.createElement("div");
    s.className = "stat";
    const l = document.createElement("div");
    l.className = "stat-label";
    l.textContent = label;
    const v = document.createElement("div");
    v.className = "stat-val";
    v.textContent = 0;
    s.appendChild(l);
    s.appendChild(v);
    statsSec.appendChild(s);
    if (ref === "ops") statOpsEl = v;
    if (ref === "max") statMaxEl = v;
    if (ref === "min") statMinEl = v;
  });

  panel.appendChild(statsSec);

  // — History
  const histSec = document.createElement("div");
  histSec.className = "history-section";

  const histHead = document.createElement("div");
  histHead.className = "history-head";

  const histTitle = document.createElement("div");
  histTitle.className = "h-title";
  histTitle.textContent = "LOG OPERAZIONI";

  const histClear = document.createElement("button");
  histClear.className = "h-clear";
  histClear.textContent = "CLEAR";
  histClear.addEventListener("click", () => { state.history = []; renderHistory(); persist(); });

  histHead.appendChild(histTitle);
  histHead.appendChild(histClear);

  historyListEl = document.createElement("div");
  historyListEl.className = "history-list";

  histSec.appendChild(histHead);
  histSec.appendChild(historyListEl);
  panel.appendChild(histSec);

  
  const kbd = document.createElement("div");
  kbd.className = "kbd-hint";
  kbd.textContent = "↑ INC  ·  ↓ DEC  ·  R RESET";
  app.appendChild(kbd);

 
  toastEl = document.createElement("div");
  toastEl.className = "toast";
  document.body.appendChild(toastEl);

  updateDisplay();
  updateStats();
  renderHistory();
}


document.addEventListener("keydown", e => {
  if (e.key === "ArrowUp"   || e.key === "+") increment();
  if (e.key === "ArrowDown" || e.key === "-") decrement();
  if (e.key === "r" || e.key === "R")         reset();
});


buildUI();