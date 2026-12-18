// Procedural WebAudio: ship bell for deploys, splash for scuttles, low
// hull thud for lane strikes. No audio files, no network.
let audioCtx = null;
let muted = false;
export function toggleMute() { muted = !muted; return muted; }
function tone(freq, dur, type = 'sine', gain = 0.08, slideTo = null) {
  if (muted || typeof window === 'undefined') return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const amp = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, audioCtx.currentTime + dur);
    amp.gain.setValueAtTime(gain, audioCtx.currentTime);
    amp.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    osc.connect(amp).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch { /* sound is decoration; never break the game for it */ }
}
export function playDeployBell() { tone(880, 0.22, 'sine', 0.07); tone(1320, 0.3, 'sine', 0.04); }
export function playScuttleSplash() { tone(420, 0.32, 'triangle', 0.09, 110); }
export function playHullThud() { tone(92, 0.28, 'sine', 0.13, 55); }
export function playDraftChime() { tone(660, 0.18, 'sine', 0.06); setTimeout(() => tone(990, 0.24, 'sine', 0.06), 110); }
