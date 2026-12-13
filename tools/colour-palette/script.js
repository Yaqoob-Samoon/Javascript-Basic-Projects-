// Colour palette generator.
// The old one filled the page with 30 random colours with white text,
// which you couldn't read on light colours. Now: 5 colours that go
// together (same base hue, spread around the colour wheel), text that
// switches between dark and light, click to copy, and locks.

const palette = document.getElementById("palette");
const toast = document.getElementById("toast");
let colours = []; // { hex, locked }

// HSL -> "#rrggbb"
function hslToHex(h, s, l) {
  s /= 100; l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return "#" + [f(0), f(8), f(4)].map((x) => Math.round(x * 255).toString(16).padStart(2, "0")).join("");
}

// is the colour light? (uses the usual brightness formula)
function isLight(hex) {
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}

const rand = (min, max) => Math.floor(min + Math.random() * (max - min));

function generate() {
  const base = rand(0, 360);
  const steps = [0, 30, 160, 200, 330]; // mix of neighbours and opposites
  colours = steps.map((step, i) => {
    if (colours[i] && colours[i].locked) return colours[i];
    const hue = (base + step + rand(-12, 12) + 360) % 360;
    return { hex: hslToHex(hue, rand(45, 85), rand(28, 78)), locked: false };
  });
  draw();
}

function draw() {
  palette.innerHTML = "";
  colours.forEach((c, i) => {
    const div = document.createElement("div");
    div.className = "swatch " + (isLight(c.hex) ? "light" : "dark");
    div.style.backgroundColor = c.hex;
    div.innerHTML = `
      <button class="hex" title="Copy">${c.hex.toUpperCase()}</button>
      <button class="lock" aria-pressed="${c.locked}"><span>${c.locked ? "Locked" : "Lock"}</span></button>`;
    div.querySelector(".hex").addEventListener("click", () => copy(c.hex));
    div.querySelector(".lock").addEventListener("click", () => { colours[i].locked = !c.locked; draw(); });
    palette.appendChild(div);
  });
}

async function copy(hex) {
  try {
    await navigator.clipboard.writeText(hex.toUpperCase());
    toast.textContent = `Copied ${hex.toUpperCase()}`;
  } catch {
    toast.textContent = `Couldn't copy. The code is ${hex.toUpperCase()}`;
  }
  clearTimeout(copy.timer);
  copy.timer = setTimeout(() => (toast.textContent = ""), 1800);
}

document.getElementById("generate").addEventListener("click", generate);
window.addEventListener("keydown", (e) => {
  if (e.code === "Space" && e.target.tagName !== "BUTTON") { e.preventDefault(); generate(); }
});

generate();
