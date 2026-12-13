// Tiny sound effects made with the Web Audio API,
// so the games need no mp3 files at all.
// Usage: beep(440, 0.1)  ->  a 440 Hz tone for 0.1 seconds

let audioCtx = null;
let muted = localStorage.getItem("arcade-muted") === "true";

function beep(freq, seconds = 0.1, type = "square", volume = 0.06) {
  if (muted) return;
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.value = volume;
  // fade out so it doesn't click
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + seconds);
  osc.connect(gain).connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + seconds);
}

function toggleMute() {
  muted = !muted;
  localStorage.setItem("arcade-muted", muted);
  return muted;
}

function isMuted() {
  return muted;
}
