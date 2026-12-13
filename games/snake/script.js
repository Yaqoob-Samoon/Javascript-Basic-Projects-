// Saanp: my snake game.
// First version (2021) followed a YouTube tutorial. In 2026 I rewrote it:
// working Start/Pause, no walls mode, levels, a queue for key presses so
// fast turns don't kill you, touch controls, and sounds without mp3 files.

const SIZE = 18; // the board is 18 x 18 squares, numbered 1..18
const board = document.getElementById("board");
const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const levelEl = document.getElementById("level");
const overlay = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlayTitle");
const overlayText = document.getElementById("overlayText");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const restartBtn = document.getElementById("restartBtn");
const muteBtn = document.getElementById("muteBtn");
const wrapMode = document.getElementById("wrapMode");

const DIRS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

let snake, dir, turnQueue, mango, score, running, paused, lastStep;

// best score is saved separately for "walls" and "no walls"
function bestKey() {
  return wrapMode.checked ? "saanp-best-wrap" : "saanp-best-walls";
}
function getBest() {
  return Number(localStorage.getItem(bestKey())) || 0;
}

function reset() {
  snake = [{ x: 9, y: 10 }, { x: 9, y: 11 }, { x: 9, y: 12 }];
  dir = DIRS.up;
  turnQueue = [];
  score = 0;
  running = false;
  paused = false;
  mango = randomEmptySquare();
  updateScores();
  draw();
}

// pick a square that the snake is not sitting on
function randomEmptySquare() {
  const empty = [];
  for (let y = 1; y <= SIZE; y++) {
    for (let x = 1; x <= SIZE; x++) {
      if (!snake.some((part) => part.x === x && part.y === y)) empty.push({ x, y });
    }
  }
  return empty[Math.floor(Math.random() * empty.length)];
}

function level() {
  return Math.floor(score / 5) + 1;
}

// steps per second: starts at 7 and gets faster each level (max 16)
function speed() {
  return Math.min(7 + (level() - 1) * 1.5, 16);
}

function updateScores() {
  scoreEl.textContent = score;
  bestEl.textContent = getBest();
  levelEl.textContent = level();
}

// ---------- game loop (requestAnimationFrame) ----------
function loop(time) {
  if (!running) return;
  requestAnimationFrame(loop);
  if (paused) return;
  if (time - lastStep < 1000 / speed()) return;
  lastStep = time;
  step();
}

function step() {
  // use the next queued turn, if any
  if (turnQueue.length) dir = turnQueue.shift();

  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

  if (wrapMode.checked) {
    if (head.x < 1) head.x = SIZE;
    if (head.x > SIZE) head.x = 1;
    if (head.y < 1) head.y = SIZE;
    if (head.y > SIZE) head.y = 1;
  } else if (head.x < 1 || head.x > SIZE || head.y < 1 || head.y > SIZE) {
    return gameOver("You hit the wall.");
  }

  const ate = head.x === mango.x && head.y === mango.y;
  // the tail moves away this step, so it is safe to move into it unless we grow
  const bodyToCheck = ate ? snake : snake.slice(0, -1);
  if (bodyToCheck.some((part) => part.x === head.x && part.y === head.y)) {
    return gameOver("You bit yourself.");
  }

  snake.unshift(head);
  if (ate) {
    score++;
    const oldLevel = levelEl.textContent;
    updateScores();
    if (String(level()) !== oldLevel) beep(880, 0.15, "triangle");
    else beep(660, 0.07);
    if (snake.length === SIZE * SIZE) return gameOver("You filled the whole board!");
    mango = randomEmptySquare();
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  board.innerHTML = "";
  snake.forEach((part, i) => {
    const el = document.createElement("div");
    el.style.gridColumnStart = part.x;
    el.style.gridRowStart = part.y;
    el.className = i === 0 ? "head" : "body c" + (i % 3);
    board.appendChild(el);
  });
  const m = document.createElement("div");
  m.className = "mango";
  m.style.gridColumnStart = mango.x;
  m.style.gridRowStart = mango.y;
  board.appendChild(m);
}

function start() {
  if (running) return;
  if (overlayTitle.textContent !== "Saanp") reset(); // starting again after a game over
  running = true;
  paused = false;
  overlay.hidden = true;
  pauseBtn.disabled = false;
  pauseBtn.textContent = "Pause";
  wrapMode.disabled = true; // no switching modes in the middle of a game
  lastStep = performance.now();
  requestAnimationFrame(loop);
}

function togglePause() {
  if (!running) return;
  paused = !paused;
  pauseBtn.textContent = paused ? "Resume" : "Pause";
  overlay.hidden = !paused;
  if (paused) {
    overlayTitle.textContent = "Paused";
    overlayText.textContent = "Press Space or Resume to carry on.";
    startBtn.hidden = true;
  }
}

function gameOver(reason) {
  running = false;
  beep(140, 0.4, "sawtooth");
  const newBest = score > getBest();
  if (newBest) localStorage.setItem(bestKey(), score);
  updateScores();
  overlayTitle.textContent = newBest && score > 0 ? "New best!" : "Game over";
  overlayText.textContent = `${reason} You ate ${score} mango${score === 1 ? "" : "es"}.`;
  startBtn.textContent = "Play again";
  startBtn.hidden = false;
  overlay.hidden = false;
  pauseBtn.disabled = true;
  wrapMode.disabled = false;
}

function restart() {
  running = false;
  overlayTitle.textContent = "Saanp";
  reset();
  start();
}

// ---------- controls ----------
function turn(name) {
  const next = DIRS[name];
  // compare with the last planned direction, not the current one,
  // so two quick key presses can't make the snake reverse into itself
  const last = turnQueue.length ? turnQueue[turnQueue.length - 1] : dir;
  if (next.x === -last.x && next.y === -last.y) return; // no 180° turns
  if (next === last) return;
  if (turnQueue.length < 3) turnQueue.push(next);
  if (!running && !overlay.hidden && startBtn.textContent === "Start") start();
}

const KEYS = {
  ArrowUp: "up", w: "up", W: "up",
  ArrowDown: "down", s: "down", S: "down",
  ArrowLeft: "left", a: "left", A: "left",
  ArrowRight: "right", d: "right", D: "right",
};

window.addEventListener("keydown", (e) => {
  if (KEYS[e.key]) {
    e.preventDefault();
    if (!paused) turn(KEYS[e.key]);
  } else if (e.key === " ") {
    e.preventDefault();
    running ? togglePause() : start();
  }
});

// swipe on the board
let touchStart = null;
board.addEventListener("touchstart", (e) => {
  touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
}, { passive: true });
board.addEventListener("touchend", (e) => {
  if (!touchStart) return;
  const dx = e.changedTouches[0].clientX - touchStart.x;
  const dy = e.changedTouches[0].clientY - touchStart.y;
  touchStart = null;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return; // just a tap
  if (Math.abs(dx) > Math.abs(dy)) turn(dx > 0 ? "right" : "left");
  else turn(dy > 0 ? "down" : "up");
});

document.querySelectorAll(".dpad button").forEach((btn) => {
  btn.addEventListener("click", () => turn(btn.dataset.dir));
});

startBtn.addEventListener("click", start);
pauseBtn.addEventListener("click", togglePause);
restartBtn.addEventListener("click", restart);
wrapMode.addEventListener("change", updateScores);

function showMute() {
  muteBtn.textContent = isMuted() ? "Sound off" : "Sound on";
}
muteBtn.addEventListener("click", () => {
  toggleMute();
  showMute();
});

showMute();
reset();
