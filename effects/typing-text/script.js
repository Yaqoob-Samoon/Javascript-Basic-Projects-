// Typing text effect.
// Types a phrase letter by letter, waits, deletes it, then moves on.
// It also picks "a" or "an" correctly (the old one checked only for "I").

const phrases = [
  "MERN stack developer",
  "CS student at SMIU, Karachi",
  "builder of ShifaCare",
  "problem solver",
  "Java DSA learner",
];

const typed = document.getElementById("typed");
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function article(word) {
  // "an" before a vowel sound; most words starting with a, e, i, o, u
  return /^[aeiou]/i.test(word) ? "an" : "a";
}

function tick() {
  const phrase = phrases[phraseIndex];
  // "builder of…" doesn't need an article in front, the rest do
  const full = phrase.startsWith("builder") ? `the ${phrase}` : `${article(phrase)} ${phrase}`;

  charIndex += deleting ? -1 : 1;
  typed.textContent = full.slice(0, charIndex);

  let wait = deleting ? 35 : 80;
  if (!deleting && charIndex === full.length) {
    deleting = true;
    wait = 1500; // hold the full phrase
  } else if (deleting && charIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    wait = 400;
  }
  setTimeout(tick, wait);
}

tick();
