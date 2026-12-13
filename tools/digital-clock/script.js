// Digital clock.
// The old version showed 12 noon as "12 AM" and midnight as "00".
// Now Intl.DateTimeFormat does the time zones and AM/PM for me,
// and you can add other cities.

const KARACHI = "Asia/Karachi";
let use24 = localStorage.getItem("clock-24") === "true";
let cities = JSON.parse(localStorage.getItem("clock-cities")) || ["Asia/Dubai", "Europe/London"];

function parts(date, timeZone) {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: !use24,
  });
  const p = {};
  fmt.formatToParts(date).forEach(({ type, value }) => (p[type] = value));
  return p; // { hour, minute, second, dayPeriod }
}

// how many hours ahead/behind Karachi a city is
function difference(timeZone, now) {
  const hoursIn = (tz) => {
    const d = new Date(now.toLocaleString("en-US", { timeZone: tz }));
    return d.getTime() / 36e5;
  };
  const diff = Math.round((hoursIn(timeZone) - hoursIn(KARACHI)) * 2) / 2;
  if (diff === 0) return "same as Karachi";
  return `${Math.abs(diff)} h ${diff > 0 ? "ahead" : "behind"}`;
}

function tick() {
  const now = new Date();
  const k = parts(now, KARACHI);
  document.getElementById("mainTime").firstChild.textContent = `${k.hour}:${k.minute}`;
  document.getElementById("mainSec").textContent = `:${k.second}`;
  document.getElementById("mainAmpm").textContent = use24 ? "" : (k.dayPeriod || "").toUpperCase();
  document.getElementById("mainDate").textContent = now.toLocaleDateString("en-GB", {
    timeZone: KARACHI, weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  document.querySelectorAll("#cities li").forEach((li) => {
    const p = parts(now, li.dataset.tz);
    li.querySelector("b").textContent = `${p.hour}:${p.minute}${use24 ? "" : " " + (p.dayPeriod || "").toUpperCase()}`;
    li.querySelector("small").textContent = difference(li.dataset.tz, now);
  });
}

function drawCities() {
  const list = document.getElementById("cities");
  list.innerHTML = "";
  cities.forEach((tz) => {
    const name = document.querySelector(`#cityPick option[value="${tz}"]`).textContent;
    const li = document.createElement("li");
    li.dataset.tz = tz;
    li.innerHTML = `${name}<b></b><small></small><button aria-label="Remove ${name}">×</button>`;
    li.querySelector("button").addEventListener("click", () => {
      cities = cities.filter((c) => c !== tz);
      save();
    });
    list.appendChild(li);
  });
  tick();
}

function save() {
  localStorage.setItem("clock-cities", JSON.stringify(cities));
  drawCities();
}

document.getElementById("cityPick").addEventListener("change", (e) => {
  const tz = e.target.value;
  if (tz && !cities.includes(tz)) { cities.push(tz); save(); }
  e.target.value = "";
});

const formatBtn = document.getElementById("formatBtn");
function showFormat() { formatBtn.textContent = use24 ? "Switch to 12-hour" : "Switch to 24-hour"; }
formatBtn.addEventListener("click", () => {
  use24 = !use24;
  localStorage.setItem("clock-24", use24);
  showFormat();
  tick();
});

showFormat();
drawCities();
setInterval(tick, 1000);
