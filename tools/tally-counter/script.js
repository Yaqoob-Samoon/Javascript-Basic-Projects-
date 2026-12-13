// Tally counter.
// The tutorial version had + / reset / − and turned the number green or red.
// I added a step size, a target with a progress bar, keyboard keys,
// a small vibration on phones when you reach the target, and saving.

const countEl = document.getElementById("count");
const stepEl = document.getElementById("step");
const targetEl = document.getElementById("target");
const progress = document.getElementById("progress");
const goalText = document.getElementById("goalText");

const saved = JSON.parse(localStorage.getItem("tally")) || {};
let count = saved.count || 0;
stepEl.value = saved.step || "1";
targetEl.value = saved.target || "";

function render(bump) {
  countEl.textContent = count;
  countEl.className = "count" + (count > 0 ? " up" : count < 0 ? " down" : "") + (bump ? " bump" : "");

  const target = Number(targetEl.value);
  if (target > 0) {
    progress.style.width = Math.min(Math.max(count / target, 0), 1) * 100 + "%";
    const done = count >= target;
    goalText.textContent = done ? `Target of ${target} reached` : `${target - count} to go`;
    goalText.classList.toggle("done", done);
  } else {
    progress.style.width = "0";
    goalText.textContent = "No target set";
    goalText.classList.remove("done");
  }
  localStorage.setItem("tally", JSON.stringify({ count, step: stepEl.value, target: targetEl.value }));
}

function change(direction) {
  const before = count;
  count += direction * Number(stepEl.value);
  const target = Number(targetEl.value);
  if (target > 0 && before < target && count >= target && navigator.vibrate) navigator.vibrate(200);
  render(true);
  setTimeout(() => countEl.classList.remove("bump"), 200);
}

document.getElementById("plus").addEventListener("click", () => change(1));
document.getElementById("minus").addEventListener("click", () => change(-1));
document.getElementById("reset").addEventListener("click", () => { count = 0; render(); });
stepEl.addEventListener("change", () => render());
targetEl.addEventListener("input", () => render());

window.addEventListener("keydown", (e) => {
  if (e.target === targetEl) return; // typing a target, not counting
  if (e.key === "+" || e.key === "=" || e.key === "ArrowUp") change(1);
  if (e.key === "-" || e.key === "ArrowDown") change(-1);
  if (e.key === "0") { count = 0; render(); }
});

render();
