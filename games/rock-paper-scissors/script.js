// Pathar Kaghaz Qainchi: rock paper scissors.
// My old folder for this only had an empty script.js, so I wrote it
// from scratch in 2026. The "clever" computer counts which move you use
// most and plays the move that beats it, most of the time.

const ICONS = {
  rock: `<svg viewBox="0 0 64 64"><path d="M14 34c-3-9 3-19 13-21 6-6 17-4 21 3 8 2 11 11 7 18 1 9-6 16-15 15-4 4-13 4-17-1-8 0-12-7-9-14z" fill="#8d8a80" stroke="#1a1a2e" stroke-width="3" stroke-linejoin="round"/><path d="M26 24c4 1 6 4 6 7M40 30c2 2 3 5 2 8" fill="none" stroke="#1a1a2e" stroke-width="3" stroke-linecap="round"/></svg>`,
  paper: `<svg viewBox="0 0 64 64"><path d="M16 8h24l10 10v38H16z" fill="#fff" stroke="#1a1a2e" stroke-width="3" stroke-linejoin="round"/><path d="M40 8v10h10M22 28h22M22 36h22M22 44h14" fill="none" stroke="#3fa7d6" stroke-width="3" stroke-linecap="round"/></svg>`,
  scissors: `<svg viewBox="0 0 64 64"><circle cx="18" cy="46" r="8" fill="none" stroke="#e0245e" stroke-width="4"/><circle cx="40" cy="50" r="8" fill="none" stroke="#e0245e" stroke-width="4"/><path d="M23 40 50 8M35 44 30 10" stroke="#1a1a2e" stroke-width="4" stroke-linecap="round"/></svg>`,
};
const NAMES = { rock: "Pathar", paper: "Kaghaz", scissors: "Qainchi" };
const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" }; // key beats value
const WINS_NEEDED = 3;

const youHand = document.getElementById("youHand");
const cpuHand = document.getElementById("cpuHand");
const verdict = document.getElementById("verdict");
const historyEl = document.getElementById("history");
const choiceBtns = document.querySelectorAll(".choice");
const clever = document.getElementById("clever");
const muteBtn = document.getElementById("muteBtn");

let you = 0, cpu = 0, busy = false;
let used = { rock: 0, paper: 0, scissors: 0 }; // how often you picked each move

choiceBtns.forEach((btn) => {
  btn.querySelector(".icon").innerHTML = ICONS[btn.dataset.move];
  btn.addEventListener("click", () => play(btn.dataset.move));
});

function computerPick() {
  const moves = Object.keys(ICONS);
  const total = used.rock + used.paper + used.scissors;
  if (clever.checked && total >= 3 && Math.random() < 0.7) {
    // find your favourite move, then pick what beats it
    const fav = moves.reduce((a, b) => (used[a] >= used[b] ? a : b));
    return moves.find((m) => BEATS[m] === fav);
  }
  return moves[Math.floor(Math.random() * 3)];
}

function play(move) {
  if (busy || you === WINS_NEEDED || cpu === WINS_NEEDED) return;
  busy = true;
  choiceBtns.forEach((b) => (b.disabled = true));
  const cpuMove = computerPick();
  used[move]++;

  // shake both fists first, like counting "pathar, kaghaz, qainchi"
  youHand.innerHTML = ICONS.rock;
  cpuHand.innerHTML = ICONS.rock;
  youHand.className = cpuHand.className = "hand";
  void youHand.offsetWidth; // restart the animation
  youHand.classList.add("shake");
  cpuHand.classList.add("shake");
  beep(300, 0.05);

  setTimeout(() => reveal(move, cpuMove), 480);
}

function reveal(move, cpuMove) {
  youHand.innerHTML = ICONS[move];
  cpuHand.innerHTML = ICONS[cpuMove];
  youHand.classList.remove("shake");
  cpuHand.classList.remove("shake");

  let text, cls;
  if (move === cpuMove) {
    text = "Same move. Again!";
    cls = "d";
    beep(330, 0.12, "triangle");
  } else if (BEATS[move] === cpuMove) {
    you++;
    text = `${NAMES[move]} beats ${NAMES[cpuMove]}`;
    cls = "w";
    youHand.classList.add("won");
    beep(660, 0.12);
  } else {
    cpu++;
    text = `${NAMES[cpuMove]} beats ${NAMES[move]}`;
    cls = "l";
    cpuHand.classList.add("won");
    beep(200, 0.15, "sawtooth");
  }

  if (you === WINS_NEEDED) text = "You win the match!";
  if (cpu === WINS_NEEDED) text = "Computer wins the match";

  verdict.textContent = text;
  document.getElementById("youPts").textContent = you;
  document.getElementById("cpuPts").textContent = cpu;

  const li = document.createElement("li");
  li.className = cls;
  li.textContent = `${NAMES[move]} vs ${NAMES[cpuMove]}`;
  historyEl.prepend(li);
  while (historyEl.children.length > 8) historyEl.lastChild.remove();

  busy = false;
  const matchOver = you === WINS_NEEDED || cpu === WINS_NEEDED;
  choiceBtns.forEach((b) => (b.disabled = matchOver));
}

function newMatch() {
  you = cpu = 0;
  used = { rock: 0, paper: 0, scissors: 0 };
  youHand.innerHTML = cpuHand.innerHTML = "";
  youHand.className = cpuHand.className = "hand";
  document.getElementById("youPts").textContent = 0;
  document.getElementById("cpuPts").textContent = 0;
  verdict.textContent = `First to ${WINS_NEEDED} wins the match`;
  historyEl.innerHTML = "";
  choiceBtns.forEach((b) => (b.disabled = false));
}

window.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  if (key === "r") play("rock");
  if (key === "p") play("paper");
  if (key === "s") play("scissors");
});

document.getElementById("newMatch").addEventListener("click", newMatch);
function showMute() { muteBtn.textContent = isMuted() ? "Sound off" : "Sound on"; }
muteBtn.addEventListener("click", () => { toggleMute(); showMute(); });
showMute();
