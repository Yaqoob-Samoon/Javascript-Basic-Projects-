// Loan calculator in Pakistani rupees.
// My first version used  amount / months + simple interest / months,
// which is not how banks work. This uses the reducing-balance (EMI) formula:
//   EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
// P = amount, r = yearly rate / 12 / 100, n = months.

const pairs = [
  ["amount", "amountRange"],
  ["rate", "rateRange"],
  ["months", "monthsRange"],
];

// 1500000 -> "Rs 15,00,000" (lakh / crore grouping like we write in Pakistan)
function rupees(x) {
  return "Rs " + Math.round(x).toLocaleString("en-IN");
}

function emi(P, yearlyRate, n) {
  if (yearlyRate === 0) return P / n; // no interest: just split it
  const r = yearlyRate / 12 / 100;
  const grow = Math.pow(1 + r, n);
  return (P * r * grow) / (grow - 1);
}

function update() {
  const P = Number(document.getElementById("amount").value);
  const rate = Number(document.getElementById("rate").value);
  const n = Math.round(Number(document.getElementById("months").value));
  if (!(P > 0) || !(n > 0) || rate < 0) return;

  const monthly = emi(P, rate, n);
  const total = monthly * n;
  const interest = total - P;

  document.getElementById("emi").textContent = rupees(monthly);
  document.getElementById("principal").textContent = rupees(P);
  document.getElementById("interest").textContent = rupees(interest);
  document.getElementById("total").textContent = rupees(total);
  document.getElementById("barPrincipal").style.width = (P / total) * 100 + "%";
  document.getElementById("barInterest").style.width = (interest / total) * 100 + "%";
}

// keep each number box and its slider in sync
pairs.forEach(([boxId, rangeId]) => {
  const box = document.getElementById(boxId);
  const range = document.getElementById(rangeId);
  box.addEventListener("input", () => { range.value = box.value; update(); });
  range.addEventListener("input", () => { box.value = range.value; update(); });
});

update();
