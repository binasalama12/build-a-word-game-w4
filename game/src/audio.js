// audio.js — tiny WebAudio clinks for the Anvil: a bright strike for a
// good forge, a dull thunk for a spoiled one, a small bell when a puzzle
// is finished. Silent until the first user gesture, and silent forever
// if the browser has no AudioContext.

let context = null;

function ensureContext() {
  if (context) return context;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  context = new Ctor();
  return context;
}

function tone(freq, seconds, type, gainValue, when = 0) {
  const ctx = ensureContext();
  if (!ctx) return;
  const t0 = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(gainValue, t0);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + seconds);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + seconds + 0.02);
}

export function unlockAudio() {
  const ctx = ensureContext();
  if (ctx && ctx.state === 'suspended') ctx.resume();
}

export function playStrike() {
  tone(880, 0.12, 'triangle', 0.16);
  tone(1318, 0.09, 'sine', 0.1, 0.03);
}

export function playSpoil() {
  tone(160, 0.16, 'square', 0.08);
}

export function playBell() {
  tone(1046, 0.3, 'sine', 0.14);
  tone(1568, 0.24, 'sine', 0.09, 0.07);
  tone(2093, 0.18, 'sine', 0.06, 0.14);
}
