// Project cards slider: my real projects instead of the tutorial's
// sample people. The cards are made from this list.

const GH = "https://github.com/Yaqoob-Samoon/";
const projects = [
  { name: "ShifaCare", mark: "شفا", colour: "#00897b", stack: "MERN", repo: "hospital-management-system",
    text: "Hospital booking with time slots that can't be double-booked and a doctor portal." },
  { name: "AuthApp", mark: "JWT", colour: "#3fa7d6", stack: "MERN · JWT", repo: "auth-app-mern",
    text: "Login system with JWT in HTTP-only cookies and separate student and teacher access.", live: "https://auth-app-mern-green.vercel.app" },
  { name: "CodeSense AI", mark: "</>", colour: "#16213e", stack: "JavaScript · Gemini API", repo: "codesense-ai",
    text: "AI code reviewer: finds bugs, runs security checks and draws architecture diagrams." },
  { name: "DreamHomes", mark: "DH", colour: "#e0245e", stack: "React · FastAPI · PostgreSQL", repo: "dreamhomes-rental-platform",
    text: "Rental platform with live chat, KNN recommendations and Roman Urdu search." },
  { name: "Traffic Monitor", mark: "TM", colour: "#f4b400", stack: "YOLOv8 · OpenCV · React", repo: "traffic-monitor-v2",
    text: "Detects and counts vehicles in images and video, and flags possible accidents." },
  { name: "Java DSA", mark: "{ }", colour: "#5b3fa0", stack: "Java", repo: "Java-DSA",
    text: "74 data-structure and algorithm programs, sorted into 14 topics." },
];

const track = document.getElementById("track");
const dots = document.getElementById("dots");

projects.forEach((p, i) => {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <div class="band" style="background:${p.colour}">${p.mark}</div>
    <div class="body">
      <h3>${p.name}</h3>
      <span class="stack">${p.stack}</span>
      <p>${p.text}</p>
      <div class="links">
        <a href="${GH + p.repo}" target="_blank" rel="noopener">Code</a>
        ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live demo</a>` : ""}
      </div>
    </div>`;
  track.appendChild(card);

  const dot = document.createElement("button");
  dot.setAttribute("aria-label", `Go to ${p.name}`);
  dot.addEventListener("click", () => goTo(i));
  dots.appendChild(dot);
});

const cards = [...track.children];

function goTo(i) {
  const card = cards[Math.max(0, Math.min(i, cards.length - 1))];
  track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2, behavior: "smooth" });
}

// which card is closest to the middle of the track?
function current() {
  const middle = track.scrollLeft + track.clientWidth / 2;
  let best = 0;
  cards.forEach((c, i) => {
    const d = Math.abs(c.offsetLeft + c.clientWidth / 2 - middle);
    if (d < Math.abs(cards[best].offsetLeft + cards[best].clientWidth / 2 - middle)) best = i;
  });
  return best;
}

function updateDots() {
  const c = current();
  [...dots.children].forEach((d, i) => d.classList.toggle("on", i === c));
}

track.addEventListener("scroll", () => requestAnimationFrame(updateDots));
document.getElementById("prev").addEventListener("click", () => goTo(current() - 1));
document.getElementById("next").addEventListener("click", () => goTo(current() + 1));
updateDots();
