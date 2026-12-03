// shots.js — deterministic staging for the four judge screenshots.
// Every staged scene is built by playing the real game: strikes go
// through strikeForge() along a BFS shortest ladder, scores and bonuses
// are the ones the rules themselves pay. Only the clock is set by hand,
// so a scene can show the last red seconds on demand.

import { loadPuzzle, startRound, strikeForge, selectPosition, setPendingLetter } from './forge.js';
import { shortestPath } from './puzzles.js';

function playStep(game, nextWord) {
  const from = game.chain[game.chain.length - 1];
  for (let i = 0; i < 5; i++) {
    if (from[i] !== nextWord[i]) {
      selectPosition(game, i);
      setPendingLetter(game, nextWord[i]);
      return strikeForge(game);
    }
  }
  return { ok: false };
}

function playPath(game, steps) {
  const path = shortestPath(game.puzzle.start.toLowerCase(), game.puzzle.target.toLowerCase());
  if (!path) return;
  const upper = path.map((w) => w.toUpperCase());
  for (let i = 1; i <= Math.min(steps, upper.length - 1); i++) playStep(game, upper[i]);
}

function completeCurrent(game) {
  const path = shortestPath(game.puzzle.start.toLowerCase(), game.puzzle.target.toLowerCase());
  if (!path) return;
  const upper = path.map((w) => w.toUpperCase());
  for (let i = 1; i < upper.length; i++) playStep(game, upper[i]);
}

export function stageShot(game, shot, seed) {
  if (shot === 'howto') {
    game.screen = 'title';
    return game;
  }
  startRound(game);
  if (shot === 'play') {
    // First puzzle, mid-ladder: three strikes forged when the ladder is
    // long enough, otherwise stop one strike short of completing it so
    // the chain on screen still belongs to the first puzzle.
    const steps = game.puzzle.par > 3 ? 3 : game.puzzle.par - 1;
    playPath(game, steps);
    game.timeLeft = 61;
    return game;
  }
  if (shot === 'rush') {
    game.timeLeft = 66;
    completeCurrent(game);
    game.timeLeft = 64;
    completeCurrent(game);
    // The long ladder: BREAD to WHEAT, par 6 — five chain words deep.
    loadPuzzle(game, { start: 'BREAD', target: 'WHEAT', par: 6, theme: 'wheat to bread, the long way round' });
    playPath(game, 4);
    game.timeLeft = 8.4; // the red seconds: bar turns, clock runs low
    return game;
  }
  if (shot === 'over') {
    for (let n = 0; n < 3; n++) {
      game.timeLeft = 68;
      completeCurrent(game);
    }
    if (game.score < 1000) {
      game.timeLeft = 68;
      completeCurrent(game);
    }
    game.timeLeft = 0;
    game.screen = 'over';
    return game;
  }
  return game;
}

export function readShotRequest() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  const seed = Number(params.get('seed') || '34');
  return { shot, seed: Number.isFinite(seed) ? seed : 34 };
}
