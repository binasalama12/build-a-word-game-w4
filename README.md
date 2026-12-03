[![make.fun entry](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Live rank](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/binasalama12/build-a-word-game-w4/rank.svg)](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/binasalama12/build-a-word-game-w4/reward.svg)](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# The Letter Anvil

A One-Letter Forge word game in royal purple and pale gold, set among the
castles and old-town streets of a walled city. Morph the START word into the
TARGET word by changing exactly **one letter per strike** — every word you
forge must come from the Anvil's own hand-curated hoard of English words, or
the strike spoils and costs you 3 seconds.

**Twist — LONG FORGE:** every puzzle is **five letters** from the very first
strike, and finishing a puzzle banks **+150** (not the usual +100) plus 5
points per second still on the clock.

## How to play

- One round lasts **75 seconds**. Puzzles are castle-and-old-town pairs —
  STONE→SWORD, GATES→WALLS, CROWN→DRIPS, BREAD→WHEAT and more — each with a
  par (the shortest possible ladder) shown beside the target.
- A strike scores the **new letter's value** (A=1 … Z=26) × (4 + step number).
  Finish under par for a **FORGED** rating, at par for **CLEAN**.
- Click a tile of your word (or use the arrow keys) to choose its place, type
  a letter or click the A–Z strip, then press **ENTER** or the **FORGE**
  button. **BACKSPACE** clears the letter, **SHIFT+P** pauses.

## Run it

Serve `game/` with any static server — `node serve.ts` works — and open
`index.html` in desktop Chrome. No build step, no network, no libraries:
plain ES modules on a 1280×720 canvas.

Hand the entry in with `MAKEFUN_OUTPUT_DIR=out node main.ts`.
