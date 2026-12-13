// Dark mode toggle.
// The old version only flipped the page between black and white.
// Now it starts from the device's own setting (prefers-color-scheme),
// switches CSS variables so the whole card changes, and saves your choice.

const demo = document.getElementById("demo");
const toggle = document.getElementById("switch");

const saved = localStorage.getItem("dark-mode"); // "true", "false" or null
let dark = saved !== null ? saved === "true" : window.matchMedia("(prefers-color-scheme: dark)").matches;

function apply() {
  demo.classList.toggle("dark", dark);
  toggle.setAttribute("aria-checked", dark);
}

toggle.addEventListener("click", () => {
  dark = !dark;
  localStorage.setItem("dark-mode", dark);
  apply();
});

apply();
