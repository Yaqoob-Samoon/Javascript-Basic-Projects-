// Calendar.
// My first "mini calendar" only showed today's date on a card.
// Now it draws the whole month, lets you move between months,
// and shows the Hijri date of any day using Intl (no library needed).

const today = new Date();
let shown = new Date(today.getFullYear(), today.getMonth(), 1); // month on screen
let selected = new Date(today.getFullYear(), today.getMonth(), today.getDate());

const sameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

function hijri(date, options) {
  return new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", options).format(date);
}

function drawMonth() {
  const year = shown.getFullYear();
  const month = shown.getMonth();
  document.getElementById("monthTitle").textContent =
    shown.toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  // Monday-first: getDay() gives 0 for Sunday, so shift by 6
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const start = new Date(year, month, 1 - offset);

  const days = document.getElementById("days");
  days.innerHTML = "";
  for (let i = 0; i < 42; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const btn = document.createElement("button");
    btn.className = "day";
    if (d.getMonth() !== month) btn.classList.add("other");
    if (sameDay(d, today)) btn.classList.add("today");
    if (sameDay(d, selected)) btn.classList.add("selected");
    btn.textContent = d.getDate();
    // small hijri day number in the corner
    const h = document.createElement("small");
    h.textContent = hijri(d, { day: "numeric" });
    btn.appendChild(h);
    btn.setAttribute("aria-label", d.toDateString());
    btn.addEventListener("click", () => {
      selected = d;
      if (d.getMonth() !== month) shown = new Date(d.getFullYear(), d.getMonth(), 1);
      drawMonth();
    });
    days.appendChild(btn);
  }
  showSelected();
}

function showSelected() {
  document.getElementById("pWeekday").textContent = selected.toLocaleDateString("en-GB", { weekday: "long" });
  document.getElementById("pDay").textContent = selected.getDate();
  document.getElementById("pMonthYear").textContent =
    selected.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  document.getElementById("pHijri").textContent =
    hijri(selected, { day: "numeric", month: "long", year: "numeric" });
}

document.getElementById("prevMonth").addEventListener("click", () => {
  shown = new Date(shown.getFullYear(), shown.getMonth() - 1, 1);
  drawMonth();
});
document.getElementById("nextMonth").addEventListener("click", () => {
  shown = new Date(shown.getFullYear(), shown.getMonth() + 1, 1);
  drawMonth();
});
document.getElementById("todayBtn").addEventListener("click", () => {
  selected = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  shown = new Date(today.getFullYear(), today.getMonth(), 1);
  drawMonth();
});

drawMonth();
