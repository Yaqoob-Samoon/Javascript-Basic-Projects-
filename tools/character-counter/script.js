// Character counter.
// Old bugs: it listened to "keyup" (so pasting didn't count), the box
// started with two spaces, and "remaining" said 20 when the limit was 50.
// Now it uses the "input" event and counts words and reading time too.

const text = document.getElementById("text");
const bar = document.getElementById("bar");
const leftEl = document.getElementById("left");

function limit() {
  return Number(document.querySelector('input[name="limit"]:checked').value);
}

function update() {
  const value = text.value;
  // [...value] counts emoji as 1 character instead of 2
  const chars = [...value].length;
  const words = value.trim() ? value.trim().split(/\s+/).length : 0;
  const left = limit() - chars;
  const seconds = Math.round((words / 200) * 60); // about 200 words a minute

  document.getElementById("chars").textContent = chars;
  document.getElementById("words").textContent = words;
  leftEl.textContent = left;
  leftEl.classList.toggle("over", left < 0);
  document.getElementById("read").textContent = seconds < 60 ? `${seconds} s` : `${Math.round(seconds / 60)} min`;

  const used = Math.min(chars / limit(), 1);
  bar.style.width = used * 100 + "%";
  bar.className = left < 0 ? "over" : used > 0.85 ? "warn" : "";
}

text.addEventListener("input", update);
document.querySelectorAll('input[name="limit"]').forEach((r) => r.addEventListener("change", update));
update();
