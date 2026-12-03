// render.js — every pixel of The Letter Anvil: a royal-purple hall with
// pale-gold trim and the battlements of an old walled town along the
// eaves. Three screens (title, play, over) drawn on one 1280x720 canvas;
// the play screen keeps the forged chain on the left and the striking
// floor — current word, target, letter strip, feedback — on the right.

import { CANVAS_H, CANVAS_W, COLORS, FONTS, GAME_SUBTITLE, GAME_TITLE, ROUND_SECONDS } from './config.js';
import { candidateWord, currentWord } from './forge.js';
import { letterValue } from './words.js';

// Click geometry, shared with input.js so mouse and drawing never drift.
export function layoutRegions() {
  const tiles = [];
  for (let i = 0; i < 5; i++) tiles.push({ x: 500 + i * 102, y: 126, w: 88, h: 96 });
  const letters = [];
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let i = 0; i < 26; i++) {
    const row = i < 13 ? 0 : 1;
    const col = i % 13;
    letters.push({ ch: alphabet[i], x: 500 + col * 57, y: 436 + row * 60, w: 52, h: 50 });
  }
  return { tiles, letters, forge: { x: 1030, y: 126, w: 196, h: 96 } };
}

function panel(ctx, x, y, w, h, fill = COLORS.bgPanel) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = COLORS.panelEdge;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
}

function battlements(ctx, y, flip) {
  ctx.fillStyle = '#24104a';
  const merlonW = 46;
  const gap = 30;
  for (let x = 8; x < CANVAS_W; x += merlonW + gap) {
    ctx.fillRect(x, flip ? y - 26 : y, merlonW, 26);
  }
  ctx.fillStyle = COLORS.goldDim;
  ctx.fillRect(0, flip ? y : y + 26, CANVAS_W, 3);
}

function backdrop(ctx) {
  const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
  grad.addColorStop(0, COLORS.bgRoyal);
  grad.addColorStop(0.55, '#2c1356');
  grad.addColorStop(1, COLORS.bgDeep);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  battlements(ctx, 64, false);
  battlements(ctx, CANVAS_H - 4, true);
}

function tile(ctx, x, y, w, h, ch, opts = {}) {
  const prevAlign = ctx.textAlign;
  ctx.fillStyle = opts.hot ? COLORS.tileHot : COLORS.tileFace;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = opts.selected ? COLORS.goldBright : COLORS.tileEdge;
  ctx.lineWidth = opts.selected ? 4 : 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.fillStyle = opts.hot ? '#3b1a6e' : COLORS.cream;
  ctx.font = opts.big ? FONTS.tileBig : FONTS.tileSmall;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(ch, x + w / 2, y + h / 2 - 4);
  ctx.font = FONTS.tileValue;
  ctx.fillStyle = opts.hot ? '#6b5320' : COLORS.gold;
  ctx.fillText(String(letterValue(ch)), x + w / 2, y + h - 13);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = prevAlign;
}

function wordRow(ctx, word, x, y, w, h, changedPos = -1) {
  for (let i = 0; i < word.length; i++) {
    tile(ctx, x + i * (w + 8), y, w, h, word[i], { hot: i === changedPos });
  }
}

function changedIndex(a, b) {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return i;
  return -1;
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = text.split(' ');
  let line = '';
  let lines = 0;
  for (const word of words) {
    const probe = line ? line + ' ' + word : word;
    if (ctx.measureText(probe).width > maxWidth && line) {
      ctx.fillText(line, x, y + lines * lineHeight);
      lines++;
      line = word;
      if (lines >= maxLines) return;
    } else {
      line = probe;
    }
  }
  if (line && lines < maxLines) ctx.fillText(line, x, y + lines * lineHeight);
}

function drawHud(ctx, game) {
  ctx.fillStyle = COLORS.shadow;
  ctx.fillRect(0, 0, CANVAS_W, 64);
  ctx.font = FONTS.hud;
  ctx.textAlign = 'left';
  ctx.fillStyle = COLORS.gold;
  ctx.fillText(`SCORE ${game.score}`, 28, 42);
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.cream;
  ctx.fillText(`FORGED ${game.forged}`, 470, 42);
  const lowTime = game.timeLeft <= 10;
  const barW = 330;
  const frac = Math.max(0, game.timeLeft / ROUND_SECONDS);
  ctx.fillStyle = '#170830';
  ctx.fillRect(760, 18, barW, 26);
  ctx.fillStyle = lowTime ? COLORS.timeLow : COLORS.gold;
  ctx.fillRect(760, 18, Math.round(barW * frac), 26);
  ctx.strokeStyle = COLORS.panelEdge;
  ctx.lineWidth = 1;
  ctx.strokeRect(760, 18, barW, 26);
  ctx.fillStyle = lowTime ? COLORS.timeLow : COLORS.cream;
  ctx.textAlign = 'left';
  ctx.fillText(`${Math.ceil(game.timeLeft)}s`, 1104, 42);
  ctx.textAlign = 'center';
  ctx.font = FONTS.bodySmall;
  ctx.fillStyle = COLORS.lavender;
  ctx.fillText('THE LETTER ANVIL · LONG FORGE', 640, 58 + 30);
}

function drawTitle(ctx, game) {
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.gold;
  ctx.font = FONTS.title;
  ctx.fillText('THE LETTER ANVIL', CANVAS_W / 2, 176);
  ctx.fillStyle = COLORS.cream;
  ctx.font = FONTS.subtitle;
  ctx.fillText('One-Letter Forge — every puzzle five letters long', CANVAS_W / 2, 220);
  panel(ctx, 170, 242, 940, 388);
  ctx.fillStyle = COLORS.gold;
  ctx.font = FONTS.heading;
  ctx.fillText('HOW TO PLAY', CANVAS_W / 2, 282);
  ctx.fillStyle = COLORS.cream;
  ctx.font = FONTS.body;
  ctx.textAlign = 'left';
  const lines = [
    'Morph the START word into the TARGET word, changing exactly ONE',
    'letter per strike. Every word you forge must be a real word from',
    "the Anvil's own hoard, or the strike spoils and costs 3 seconds.",
    'Score: a strike pays the NEW letter value (A=1 … Z=26) times',
    '(4 + the step number). Reach the target to bank a bonus of',
    '+150 plus 5 per second left. Beat par for a FORGED star rating.',
    'TWIST — LONG FORGE: every puzzle is FIVE letters from the very',
    'first strike, and the completion bonus is +150, not +100.',
    'Controls: click a tile (or arrow keys) to choose its place, type',
    'a letter or click the A–Z strip, ENTER or FORGE to strike,',
    'BACKSPACE to clear, SHIFT+P to pause. One round: 75 seconds.',
  ];
  lines.forEach((line, i) => ctx.fillText(line, 214, 322 + i * 27));
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.goldBright;
  ctx.font = FONTS.heading;
  ctx.fillText('ENTER — START FORGING', CANVAS_W / 2, 676);
}

function drawChain(ctx, game) {
  ctx.font = FONTS.heading;
  ctx.fillStyle = COLORS.gold;
  ctx.textAlign = 'left';
  ctx.fillText('THE CHAIN', 44, 128);
  const maxRows = 9;
  const chain = game.chain.slice(-maxRows);
  const offset = game.chain.length - chain.length;
  chain.forEach((word, i) => {
    const y = 148 + i * 60;
    const prev = i > 0 ? chain[i - 1] : offset > 0 ? game.chain[offset - 1] : null;
    wordRow(ctx, word, 44, y, 62, 50, prev ? changedIndex(prev, word) : -1);
    if (i > 0 || offset > 0) {
      ctx.fillStyle = COLORS.goldDim;
      ctx.font = FONTS.bodySmall;
      ctx.fillText('↓', 24, y + 34);
      ctx.font = FONTS.heading;
      ctx.fillStyle = COLORS.gold;
    }
  });
  ctx.font = FONTS.bodySmall;
  ctx.fillStyle = COLORS.lavender;
  ctx.textAlign = 'left';
  ctx.fillText(`${game.chain.length - 1} strikes so far · chain ${game.chainScore} pts`, 44, 148 + chain.length * 60 + 8);
}

function drawPlay(ctx, game) {
  drawHud(ctx, game);
  drawChain(ctx, game);
  const regions = layoutRegions();
  const now = currentWord(game);
  const candidate = candidateWord(game);
  ctx.font = FONTS.heading;
  ctx.fillStyle = COLORS.gold;
  ctx.textAlign = 'left';
  ctx.fillText('YOUR WORD — pick a tile, name its new letter', 500, 116);
  regions.tiles.forEach((r, i) => {
    const shown = candidate && i === game.selectedPos ? candidate[i] : now[i];
    tile(ctx, r.x, r.y, r.w, r.h, shown, { big: true, selected: i === game.selectedPos, hot: !!candidate && i === game.selectedPos });
  });
  // FORGE button
  const f = regions.forge;
  ctx.fillStyle = COLORS.gold;
  ctx.fillRect(f.x, f.y, f.w, f.h);
  ctx.fillStyle = '#3b1a6e';
  ctx.font = FONTS.heading;
  ctx.textAlign = 'center';
  ctx.fillText('FORGE', f.x + f.w / 2, f.y + 44);
  ctx.font = FONTS.bodySmall;
  ctx.fillText('ENTER ⏎', f.x + f.w / 2, f.y + 72);
  // Target
  ctx.fillStyle = COLORS.gold;
  ctx.font = FONTS.heading;
  ctx.textAlign = 'left';
  ctx.fillText(`▼ TARGET — par ${game.puzzle.par} steps`, 500, 262);
  wordRow(ctx, game.puzzle.target, 500, 278, 62, 56);
  ctx.font = FONTS.body;
  ctx.fillStyle = COLORS.lavender;
  ctx.textAlign = 'left';
  wrapText(ctx, `Theme: ${game.puzzle.theme}. Finish under par for FORGED, at par for CLEAN.`, 884, 306, 336, 24, 3);
  // Alphabet strip
  ctx.fillStyle = COLORS.gold;
  ctx.font = FONTS.heading;
  ctx.fillText('LETTER STRIP A–Z', 500, 424);
  for (const r of regions.letters) {
    ctx.fillStyle = game.pendingLetter === r.ch ? COLORS.gold : COLORS.tileFace;
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = COLORS.tileEdge;
    ctx.lineWidth = 1;
    ctx.strokeRect(r.x, r.y, r.w, r.h);
    ctx.fillStyle = game.pendingLetter === r.ch ? '#3b1a6e' : COLORS.cream;
    ctx.font = FONTS.body;
    ctx.textAlign = 'center';
    ctx.fillText(r.ch, r.x + r.w / 2, r.y + 32);
    ctx.textAlign = 'left';
  }
  // Feedback
  panel(ctx, 476, 566, 768, 108);
  ctx.fillStyle = game.feedback.kind === 'good' ? COLORS.good : game.feedback.kind === 'bad' ? COLORS.bad : COLORS.cream;
  ctx.font = FONTS.body;
  wrapText(ctx, game.feedback.text, 500, 600, 720, 26, 3);
  if (game.paused) {
    ctx.fillStyle = COLORS.shadow;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.fillStyle = COLORS.goldBright;
    ctx.font = FONTS.title;
    ctx.textAlign = 'center';
    ctx.fillText('PAUSED', CANVAS_W / 2, 350);
    ctx.font = FONTS.body;
    ctx.fillStyle = COLORS.cream;
    ctx.fillText('SHIFT+P to swing the hammer again', CANVAS_W / 2, 392);
  }
}

function drawOver(ctx, game) {
  drawHud(ctx, game);
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.gold;
  ctx.font = FONTS.title;
  ctx.fillText('TIME! THE FORGE COOLS', CANVAS_W / 2, 168);
  ctx.fillStyle = COLORS.cream;
  ctx.font = FONTS.subtitle;
  ctx.fillText(`Final score ${game.score} · puzzles forged ${game.forged}`, CANVAS_W / 2, 224);
  ctx.fillStyle = COLORS.gold;
  ctx.font = FONTS.heading;
  ctx.fillText('BEST CHAIN', CANVAS_W / 2, 300);
  const chain = game.bestChain.length ? game.bestChain : game.chain;
  if (chain.length) {
    ctx.font = FONTS.body;
    ctx.fillStyle = COLORS.cream;
    ctx.textAlign = 'center';
    ctx.fillText(chain.join('  →  '), CANVAS_W / 2, 348);
    // Tile rows: three words per row, each row centred, arrows between.
    const perRow = 3;
    const wordW = 5 * 62 + 4 * 8;
    const rowGap = 44;
    const rowW = perRow * wordW + (perRow - 1) * rowGap;
    for (let i = 0; i < chain.length; i++) {
      const row = Math.floor(i / perRow);
      const col = i % perRow;
      const inRow = Math.min(perRow, chain.length - row * perRow);
      const thisRowW = inRow * wordW + (inRow - 1) * rowGap;
      const startX = (CANVAS_W - thisRowW) / 2;
      const x = startX + col * (wordW + rowGap);
      const y = 376 + row * 78;
      const prev = i > 0 ? chain[i - 1] : null;
      wordRow(ctx, chain[i], x, y, 62, 56, prev ? changedIndex(prev, chain[i]) : -1);
      if (col < inRow - 1) {
        ctx.fillStyle = COLORS.gold;
        ctx.font = FONTS.heading;
        ctx.fillText('→', x + wordW + rowGap / 2, y + 36);
        ctx.fillStyle = COLORS.cream;
        ctx.font = FONTS.body;
      }
    }
    ctx.fillStyle = COLORS.lavender;
    ctx.font = FONTS.bodySmall;
    ctx.textAlign = 'center';
    ctx.fillText(`Best chain worth ${game.bestChainScore} pts across ${chain.length - 1} strikes.`, CANVAS_W / 2, 376 + Math.ceil(chain.length / perRow) * 78 + 6);
  }
  ctx.fillStyle = COLORS.goldBright;
  ctx.font = FONTS.heading;
  ctx.fillText('ENTER — PLAY AGAIN', CANVAS_W / 2, 648);
}

export function drawScene(ctx, game) {
  backdrop(ctx);
  if (game.screen === 'title') drawTitle(ctx, game);
  else if (game.screen === 'over') drawOver(ctx, game);
  else drawPlay(ctx, game);
}
