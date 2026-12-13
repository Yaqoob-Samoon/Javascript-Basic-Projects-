// Zero Kaata: tic tac toe.
// The 2021 version followed a tutorial and had no draw check, used "0"
// instead of "O", and the winning line only lined up on a big screen.
// This version adds draws, a saved score, a computer player (easy and
// unbeatable with minimax) and a winning line that works on any size.

const grid = document.getElementById("grid");
const statusEl = document.getElementById("status");
const strike = document.getElementById("strike");
const strikeLine = document.getElementById("strikeLine");
const muteBtn = document.getElementById("muteBtn");

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

let cells = [];       // the 9 buttons
let board = [];       // "X", "O" or "" for each square
let turn = "X";
let over = false;
let score = JSON.parse(localStorage.getItem("zk-score")) || { X: 0, O: 0, draw: 0 };

// make the 9 squares
for (let i = 0; i < 9; i++) {
  const btn = document.createElement("button");
  btn.className = "cell";
  btn.setAttribute("aria-label", `Square ${i + 1}`);
  btn.addEventListener("click", () => play(i));
  grid.insertBefore(btn, strike);
  cells.push(btn);
}

function mode() {
  return document.querySelector('input[name="mode"]:checked').value;
}

function newRound() {
  board = Array(9).fill("");
  turn = "X";
  over = false;
  cells.forEach((c) => {
    c.textContent = "";
    c.className = "cell";
    c.disabled = false;
  });
  strike.classList.remove("show");
  statusEl.textContent = "X goes first";
}

// returns { player, line } if someone won, "draw" if the board is full, or null
function result(b) {
  for (const line of LINES) {
    const [a, c, d] = line;
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return { player: b[a], line };
  }
  return b.every((v) => v) ? "draw" : null;
}

function play(i) {
  if (over || board[i]) return;
  // when playing the computer, ignore clicks while it is O's turn
  if (mode() !== "friend" && turn === "O") return;
  place(i);
  if (!over && mode() !== "friend") {
    setTimeout(computerMove, 350); // a small pause feels more natural
  }
}

function place(i) {
  board[i] = turn;
  cells[i].textContent = turn;
  cells[i].classList.add(turn.toLowerCase());
  cells[i].disabled = true;
  beep(turn === "X" ? 520 : 390, 0.06);

  const r = result(board);
  if (r) return finish(r);
  turn = turn === "X" ? "O" : "X";
  statusEl.textContent = mode() !== "friend" && turn === "O" ? "Computer is thinking…" : `${turn}'s turn`;
}

function finish(r) {
  over = true;
  cells.forEach((c) => (c.disabled = true));
  if (r === "draw") {
    score.draw++;
    statusEl.textContent = "Draw. Nobody wins.";
    beep(300, 0.25, "triangle");
  } else {
    score[r.player]++;
    const who = mode() !== "friend" ? (r.player === "X" ? "You win!" : "Computer wins") : `${r.player} wins!`;
    statusEl.textContent = who;
    r.line.forEach((i) => cells[i].classList.add("win"));
    drawStrike(r.line);
    beep(660, 0.1); setTimeout(() => beep(880, 0.18), 110);
  }
  localStorage.setItem("zk-score", JSON.stringify(score));
  showScore();
}

// the svg uses a 3x3 coordinate system, so square i has its centre at
// (column + 0.5, row + 0.5). That's why the line fits on every screen size.
function drawStrike(line) {
  const centre = (i) => [(i % 3) + 0.5, Math.floor(i / 3) + 0.5];
  const [x1, y1] = centre(line[0]);
  const [x2, y2] = centre(line[2]);
  strikeLine.setAttribute("x1", x1); strikeLine.setAttribute("y1", y1);
  strikeLine.setAttribute("x2", x2); strikeLine.setAttribute("y2", y2);
  strike.classList.remove("show");
  void strike.getBoundingClientRect(); // restart the animation
  strike.classList.add("show");
}

// ---------- computer player ----------
function computerMove() {
  if (over) return;
  const free = board.map((v, i) => (v ? null : i)).filter((i) => i !== null);
  let move;
  if (mode() === "easy") {
    // easy: wins if it can, blocks you sometimes, otherwise random
    move = findWinningMove("O") ?? (Math.random() < 0.5 ? findWinningMove("X") : null) ??
      free[Math.floor(Math.random() * free.length)];
  } else {
    move = bestMove();
  }
  place(move);
}

function findWinningMove(player) {
  for (let i = 0; i < 9; i++) {
    if (board[i]) continue;
    const copy = [...board];
    copy[i] = player;
    const r = result(copy);
    if (r && r !== "draw") return i;
  }
  return null;
}

// minimax: try every move, assume both sides then play perfectly,
// and score the end: +10 if O wins, -10 if X wins, 0 for a draw.
// Subtracting depth makes it prefer quicker wins.
function minimax(b, player, depth) {
  const r = result(b);
  if (r === "draw") return 0;
  if (r) return r.player === "O" ? 10 - depth : depth - 10;

  let best = player === "O" ? -Infinity : Infinity;
  for (let i = 0; i < 9; i++) {
    if (b[i]) continue;
    b[i] = player;
    const s = minimax(b, player === "O" ? "X" : "O", depth + 1);
    b[i] = "";
    best = player === "O" ? Math.max(best, s) : Math.min(best, s);
  }
  return best;
}

function bestMove() {
  let bestScore = -Infinity;
  let move = null;
  for (let i = 0; i < 9; i++) {
    if (board[i]) continue;
    board[i] = "O";
    const s = minimax(board, "X", 1);
    board[i] = "";
    if (s > bestScore) { bestScore = s; move = i; }
  }
  return move;
}

// ---------- score + buttons ----------
function showScore() {
  document.getElementById("winsX").textContent = score.X;
  document.getElementById("winsO").textContent = score.O;
  document.getElementById("draws").textContent = score.draw;
}

document.getElementById("newRound").addEventListener("click", newRound);
document.getElementById("clearScore").addEventListener("click", () => {
  score = { X: 0, O: 0, draw: 0 };
  localStorage.setItem("zk-score", JSON.stringify(score));
  showScore();
});
document.querySelectorAll('input[name="mode"]').forEach((r) => r.addEventListener("change", newRound));

function showMute() { muteBtn.textContent = isMuted() ? "Sound off" : "Sound on"; }
muteBtn.addEventListener("click", () => { toggleMute(); showMute(); });

showMute();
showScore();
newRound();
