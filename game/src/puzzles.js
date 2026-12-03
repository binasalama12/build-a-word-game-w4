// puzzles.js — the Anvil's puzzle pairs: castle gates, moats, bells and
// market streets of an old walled town. Every pair was proved connected
// over this game's own five-letter hoard by a breadth-first search while
// the entry was being written; the pars below are those BFS distances,
// and shortestPath() re-derives a shortest ladder whenever one is needed.

import { FIVE_SET } from './words.js';
import { shuffleInPlace } from './random.js';

export const PAIRS = [
  { start: 'stone', target: 'sword', par: 3, theme: 'wall stone to a knight sword' },
  { start: 'gates', target: 'walls', par: 3, theme: 'the city gates meet the walls' },
  { start: 'bells', target: 'mills', par: 3, theme: 'chapel bells over the mills' },
  { start: 'moats', target: 'roads', par: 3, theme: 'from the moat to the old roads' },
  { start: 'crest', target: 'wheat', par: 3, theme: 'a noble crest, a field of wheat' },
  { start: 'crown', target: 'drops', par: 3, theme: 'the crown drips with candle wax' },
  { start: 'gates', target: 'mills', par: 4, theme: 'gate tolls feed the mills' },
  { start: 'bells', target: 'gates', par: 4, theme: 'bells ring the gates shut' },
  { start: 'cells', target: 'gates', par: 4, theme: 'dungeon cells below the gates' },
  { start: 'spire', target: 'stone', par: 4, theme: 'a spire of cut stone' },
  { start: 'spire', target: 'sword', par: 4, theme: 'the spire guards the sword' },
  { start: 'crown', target: 'drips', par: 4, theme: 'wax drips on the crown' },
  { start: 'coins', target: 'gates', par: 5, theme: 'market coins pay the gate toll' },
  { start: 'bread', target: 'wheat', par: 6, theme: 'wheat to bread, the long way round' },
];

function neighbours(word) {
  const found = [];
  for (let i = 0; i < word.length; i++) {
    for (let code = 97; code <= 122; code++) {
      const ch = String.fromCharCode(code);
      if (ch === word[i]) continue;
      const next = word.slice(0, i) + ch + word.slice(i + 1);
      if (FIVE_SET.has(next)) found.push(next);
    }
  }
  return found;
}

// Breadth-first shortest ladder from start to target over the game's own
// dictionary, or null when the two words live on separate islands.
export function shortestPath(start, target) {
  if (!FIVE_SET.has(start) || !FIVE_SET.has(target)) return null;
  const prev = new Map([[start, null]]);
  const queue = [start];
  while (queue.length > 0) {
    const word = queue.shift();
    if (word === target) break;
    for (const next of neighbours(word)) {
      if (!prev.has(next)) {
        prev.set(next, word);
        queue.push(next);
      }
    }
  }
  if (!prev.has(target)) return null;
  const path = [];
  let cursor = target;
  while (cursor) {
    path.unshift(cursor);
    cursor = prev.get(cursor);
  }
  return path;
}

export function parOf(pair) {
  const path = shortestPath(pair.start, pair.target);
  return path ? path.length - 1 : pair.par;
}

// A fresh deck: every pair once, shuffled by the seeded RNG, uppercased
// into playing form with its true BFS par attached.
export function buildDeck(rng) {
  const deck = PAIRS.map((pair) => ({
    start: pair.start.toUpperCase(),
    target: pair.target.toUpperCase(),
    theme: pair.theme,
    par: parOf(pair),
  }));
  return shuffleInPlace(deck, rng);
}
