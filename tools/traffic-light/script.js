// Traffic signal.
// The tutorial version lit each colour for 3 seconds and counted 1, 2, 3.
// Mine works like a real signal: different times for each light,
// a countdown, a button for people who want to cross, and pause.

const PHASES = [
  { light: "green", seconds: 12, text: "Go" },
  { light: "yellow", seconds: 3, text: "Slow down" },
  { light: "red", seconds: 10, text: "Stop" },
];

let phase = 2; // start on red
let left = PHASES[phase].seconds;
let paused = false;
let someoneWaiting = false;

const timerEl = document.getElementById("timer");
const stateEl = document.getElementById("state");
const walkEl = document.getElementById("walk");

function show() {
  const p = PHASES[phase];
  ["red", "yellow", "green"].forEach((c) =>
    document.getElementById(c).classList.toggle("on", c === p.light));
  stateEl.textContent = p.text;
  timerEl.textContent = left;
  timerEl.style.color = p.light === "green" ? "#2fe08a" : p.light === "yellow" ? "#ffc527" : "#ff3b3b";
  walkEl.textContent = p.light === "red" ? "Safe to cross now" : someoneWaiting ? "Wait, the light will change soon" : "";
}

function tick() {
  if (paused) return;
  left--;
  if (left <= 0) {
    phase = (phase + 1) % PHASES.length;
    left = PHASES[phase].seconds;
    if (PHASES[phase].light === "red") someoneWaiting = false;
  }
  show();
}

document.getElementById("walkBtn").addEventListener("click", () => {
  someoneWaiting = true;
  // if it's green with lots of time left, cut it short to 3 seconds
  if (PHASES[phase].light === "green" && left > 3) left = 3;
  show();
});

const pauseBtn = document.getElementById("pauseBtn");
pauseBtn.addEventListener("click", () => {
  paused = !paused;
  pauseBtn.textContent = paused ? "Resume" : "Pause";
});

show();
setInterval(tick, 1000);
