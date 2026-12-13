// Calculator.
// I first wrote this from a YouTube tutorial using a Calculator class.
// I kept the class idea and added: keyboard support, %, ±, a proper
// "can't divide by 0" message, and rounding so 0.1 + 0.2 shows 0.3.

class Calculator {
  constructor(prevEl, currEl) {
    this.prevEl = prevEl;
    this.currEl = currEl;
    this.clear();
  }

  clear() {
    this.curr = "0";
    this.prev = "";
    this.op = null;
    this.justCalculated = false;
  }

  delete() {
    if (this.justCalculated) return this.clear();
    this.curr = this.curr.length > 1 ? this.curr.slice(0, -1) : "0";
    if (this.curr === "-") this.curr = "0";
  }

  appendNumber(n) {
    if (this.justCalculated) { this.curr = "0"; this.justCalculated = false; }
    if (n === "." && this.curr.includes(".")) return;
    if (this.curr.replace(/[-.]/g, "").length >= 15) return; // too long to show
    this.curr = this.curr === "0" && n !== "." ? n : this.curr + n;
  }

  chooseOp(op) {
    if (this.curr === "Error") return;
    if (this.prev !== "" && !this.justCalculated) this.compute();
    if (this.curr === "Error") return;
    this.op = op;
    this.prev = this.curr;
    this.curr = "0";
    this.justCalculated = false;
  }

  percent() { this.curr = String(this.round(parseFloat(this.curr) / 100)); }

  toggleSign() {
    if (this.curr === "0") return;
    this.curr = this.curr.startsWith("-") ? this.curr.slice(1) : "-" + this.curr;
  }

  // 0.1 + 0.2 is 0.30000000000000004 in JavaScript, so round to 12 digits
  round(x) { return parseFloat(x.toPrecision(12)); }

  compute() {
    const a = parseFloat(this.prev);
    const b = parseFloat(this.curr);
    if (isNaN(a) || isNaN(b) || !this.op) return;
    let result;
    switch (this.op) {
      case "+": result = a + b; break;
      case "−": result = a - b; break;
      case "×": result = a * b; break;
      case "÷":
        if (b === 0) { this.curr = "Error"; this.prev = "Can't divide by 0"; this.op = null; this.justCalculated = true; return; }
        result = a / b;
        break;
    }
    this.prev = `${this.format(this.prev)} ${this.op} ${this.format(this.curr)} =`;
    this.curr = String(this.round(result));
    this.op = null;
    this.justCalculated = true;
  }

  // 1234567.5 -> "1,234,567.5"
  format(numText) {
    if (numText === "Error") return numText;
    const [whole, decimals] = numText.split(".");
    const pretty = Number(whole).toLocaleString("en");
    const sign = whole === "-0" ? "-" : "";
    return decimals !== undefined ? `${sign}${pretty}.${decimals}` : sign + pretty;
  }

  show() {
    const text = this.format(this.curr);
    this.currEl.textContent = text;
    this.currEl.classList.toggle("small", text.length > 11);
    this.prevEl.textContent = this.op ? `${this.format(this.prev)} ${this.op}` : this.prev;
    document.querySelectorAll("[data-op]").forEach((b) =>
      b.classList.toggle("active", b.dataset.op === this.op && this.curr === "0"));
  }
}

const calc = new Calculator(document.getElementById("prev"), document.getElementById("curr"));

document.querySelector(".keys").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.num) calc.appendNumber(b.dataset.num);
  if (b.dataset.op) calc.chooseOp(b.dataset.op);
  if (b.dataset.action === "clear") calc.clear();
  if (b.dataset.action === "delete") calc.delete();
  if (b.dataset.action === "percent") calc.percent();
  if (b.dataset.action === "sign") calc.toggleSign();
  if (b.dataset.action === "equals") calc.compute();
  calc.show();
});

const KEY_OPS = { "+": "+", "-": "−", "*": "×", "/": "÷" };
window.addEventListener("keydown", (e) => {
  if (/^[0-9.]$/.test(e.key)) calc.appendNumber(e.key);
  else if (KEY_OPS[e.key]) { e.preventDefault(); calc.chooseOp(KEY_OPS[e.key]); }
  else if (e.key === "Enter" || e.key === "=") { e.preventDefault(); calc.compute(); }
  else if (e.key === "Backspace") calc.delete();
  else if (e.key === "Escape") calc.clear();
  else if (e.key === "%") calc.percent();
  else return;
  calc.show();
});

calc.show();
