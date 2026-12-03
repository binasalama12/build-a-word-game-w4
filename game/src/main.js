// main.js — boots The Letter Anvil: one canvas, one game state, a
// fixed-step 60 Hz clock so the 75-second round runs the same on every
// machine, and the screenshot staging hook the judge pictures use.

import { createGame, tickSecond } from './forge.js';
import { drawScene } from './render.js';
import { attachInput } from './input.js';
import { readShotRequest, stageShot } from './shots.js';

const canvas = document.getElementById('anvil-canvas');
const ctx = canvas.getContext('2d');

const { shot, seed } = readShotRequest();
const game = createGame(seed);
if (shot) stageShot(game, shot, seed);

attachInput(canvas, game);

const STEP = 1 / 60;
let accumulator = 0;
let lastTime = performance.now();

function frame(now) {
  const elapsed = Math.min(0.25, (now - lastTime) / 1000);
  lastTime = now;
  accumulator += elapsed;
  while (accumulator >= STEP) {
    tickSecond(game, STEP);
    accumulator -= STEP;
  }
  drawScene(ctx, game);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
