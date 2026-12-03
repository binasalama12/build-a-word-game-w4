// input.js — hands and keys for the Anvil: click a tile of the current
// word to choose its place, type a letter or click the A–Z strip to name
// the new letter, ENTER (or the FORGE button) to strike. SHIFT+P pauses.

import { clearPending, selectPosition, setPendingLetter, startRound, strikeForge } from './forge.js';
import { playBell, playSpoil, playStrike, unlockAudio } from './audio.js';
import { layoutRegions } from './render.js';

function afterStrike(game, report) {
  if (report.ok) {
    if (game.feedback.kind === 'good' && game.feedback.text.includes('Bonus')) playBell();
    else playStrike();
  } else if (report.reason && report.reason !== 'idle') {
    playSpoil();
  }
}

export function attachInput(canvas, game) {
  window.addEventListener('keydown', (event) => {
    unlockAudio();
    const key = event.key;
    if (key === 'Enter') {
      if (game.screen === 'title' || game.screen === 'over') startRound(game);
      else afterStrike(game, strikeForge(game));
      event.preventDefault();
      return;
    }
    if (game.screen !== 'play') return;
    if (key === 'P' && event.shiftKey) {
      game.paused = !game.paused;
      event.preventDefault();
      return;
    }
    if (game.paused) return;
    if (key === 'Backspace') {
      clearPending(game);
      event.preventDefault();
    } else if (key === 'ArrowLeft') {
      selectPosition(game, (game.selectedPos + 4) % 5);
      event.preventDefault();
    } else if (key === 'ArrowRight') {
      selectPosition(game, (game.selectedPos + 1) % 5);
      event.preventDefault();
    } else if (/^[a-zA-Z]$/.test(key)) {
      setPendingLetter(game, key);
    }
  });

  canvas.addEventListener('pointerdown', (event) => {
    unlockAudio();
    if (game.screen !== 'play' || game.paused) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((event.clientY - rect.top) / rect.height) * canvas.height;
    const regions = layoutRegions();
    regions.tiles.forEach((r, i) => {
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) selectPosition(game, i);
    });
    for (const r of regions.letters) {
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) setPendingLetter(game, r.ch);
    }
    const f = regions.forge;
    if (x >= f.x && x <= f.x + f.w && y >= f.y && y <= f.y + f.h) {
      afterStrike(game, strikeForge(game));
    }
  });
}
