// forge.js — the state of one round at the Letter Anvil and the rules
// that move it: pick a tile, name a new letter, strike FORGE. A legal
// strike changes exactly one letter into a word from the game's own
// hoard; reaching the target banks the LONG FORGE bonus of +150 plus
// five points per second still on the clock.

import {
  COMPLETE_BONUS,
  FAIL_PENALTY_SECONDS,
  ROUND_SECONDS,
  STEP_BASE,
  TIME_BONUS_PER_SECOND,
} from './config.js';
import { FIVE_SET, countDiff, letterValue } from './words.js';
import { buildDeck } from './puzzles.js';
import { mulberry32 } from './random.js';

export function createGame(seed) {
  return {
    screen: 'title', // title | play | over
    paused: false,
    seed,
    rng: mulberry32(seed),
    deck: [],
    deckIndex: 0,
    puzzle: null,
    chain: [],
    chainScore: 0,
    selectedPos: 0,
    pendingLetter: null,
    score: 0,
    forged: 0,
    timeLeft: ROUND_SECONDS,
    feedback: { text: 'Choose a tile, name a letter, strike FORGE.', kind: 'info' },
    lastRating: null,
    bestChain: [],
    bestChainScore: -1,
    strikes: 0,
  };
}

export function startRound(game) {
  game.deck = buildDeck(game.rng);
  game.deckIndex = 0;
  game.score = 0;
  game.forged = 0;
  game.timeLeft = ROUND_SECONDS;
  game.bestChain = [];
  game.bestChainScore = -1;
  game.lastRating = null;
  game.paused = false;
  game.screen = 'play';
  loadPuzzle(game, game.deck[0]);
}

export function loadPuzzle(game, puzzle) {
  game.puzzle = puzzle;
  game.chain = [puzzle.start];
  game.chainScore = 0;
  game.selectedPos = 0;
  game.pendingLetter = null;
  game.feedback = {
    text: `New iron on the anvil: ${puzzle.start} — forge it into ${puzzle.target}.`,
    kind: 'info',
  };
}

export function currentWord(game) {
  return game.chain[game.chain.length - 1];
}

export function candidateWord(game) {
  if (!game.pendingLetter) return null;
  const word = currentWord(game);
  return word.slice(0, game.selectedPos) + game.pendingLetter + word.slice(game.selectedPos + 1);
}

export function selectPosition(game, pos) {
  if (pos < 0 || pos > 4) return;
  game.selectedPos = pos;
}

export function setPendingLetter(game, letter) {
  const upper = String(letter).toUpperCase();
  if (/^[A-Z]$/.test(upper)) game.pendingLetter = upper;
}

export function clearPending(game) {
  game.pendingLetter = null;
}

function failStrike(game, reason) {
  game.timeLeft = Math.max(0, game.timeLeft - FAIL_PENALTY_SECONDS);
  game.feedback = { text: `${reason} — the clock loses ${FAIL_PENALTY_SECONDS} seconds.`, kind: 'bad' };
  return { ok: false, reason };
}

// One strike of the hammer. Returns a small report the audio and render
// layers read; the game state itself carries everything else.
export function strikeForge(game) {
  if (game.screen !== 'play' || game.paused) return { ok: false, reason: 'idle' };
  const from = currentWord(game);
  const candidate = candidateWord(game);
  if (!candidate) {
    game.feedback = { text: 'Name a new letter first — click a tile in the A–Z strip or type one.', kind: 'bad' };
    return { ok: false, reason: 'no-letter' };
  }
  if (candidate === from) {
    game.feedback = { text: 'That letter is already there — change exactly ONE letter.', kind: 'bad' };
    return { ok: false, reason: 'same' };
  }
  if (countDiff(from, candidate) !== 1) {
    game.feedback = { text: 'One strike, one letter — change exactly ONE letter.', kind: 'bad' };
    return { ok: false, reason: 'multi' };
  }
  if (!FIVE_SET.has(candidate.toLowerCase())) {
    return failStrike(game, `${candidate} is not a word here`);
  }
  const stepIndex = game.chain.length - 1;
  const newLetter = candidate[game.selectedPos];
  const oldLetter = from[game.selectedPos];
  const gained = letterValue(newLetter) * (STEP_BASE + stepIndex);
  game.score += gained;
  game.chainScore += gained;
  game.chain.push(candidate);
  game.strikes += 1;
  game.pendingLetter = null;
  game.feedback = {
    text: `+${gained} · ${oldLetter}→${newLetter} — ${from} becomes ${candidate}`,
    kind: 'good',
  };
  if (candidate === game.puzzle.target) completePuzzle(game);
  return { ok: true, gained };
}

function completePuzzle(game) {
  const steps = game.chain.length - 1;
  const par = game.puzzle.par;
  const timeBonus = Math.floor(game.timeLeft) * TIME_BONUS_PER_SECOND;
  const bonus = COMPLETE_BONUS + timeBonus;
  game.score += bonus;
  game.chainScore += bonus;
  game.forged += 1;
  game.lastRating = steps < par ? 'FORGED' : steps === par ? 'CLEAN' : 'WROUGHT';
  game.feedback = {
    text: `${game.puzzle.target} reached in ${steps} strikes (par ${par}) — ${game.lastRating}! Bonus +${bonus} (LONG FORGE +${COMPLETE_BONUS} and +${timeBonus} time).`,
    kind: 'good',
  };
  if (game.chainScore > game.bestChainScore) {
    game.bestChainScore = game.chainScore;
    game.bestChain = [...game.chain];
  }
  game.deckIndex = (game.deckIndex + 1) % game.deck.length;
  const next = game.deck[game.deckIndex];
  const keepFeedback = game.feedback;
  loadPuzzle(game, next);
  game.feedback = keepFeedback;
}

// Fixed-step clock: dt is always 1/60, called by the loop in main.js.
export function tickSecond(game, dt) {
  if (game.screen !== 'play' || game.paused) return;
  game.timeLeft = Math.max(0, game.timeLeft - dt);
  if (game.timeLeft <= 0) {
    game.screen = 'over';
    if (game.chainScore > game.bestChainScore && game.chain.length > 1) {
      game.bestChainScore = game.chainScore;
      game.bestChain = [...game.chain];
    }
  }
}
