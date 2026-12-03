// config.js — every constant The Letter Anvil is tuned by, in one place.
// Royal purple and pale gold: the colours of a palace forge at dusk.

export const GAME_TITLE = 'The Letter Anvil';
export const GAME_SUBTITLE = 'One-Letter Forge — the LONG FORGE';
export const CANVAS_W = 1280;
export const CANVAS_H = 720;

export const ROUND_SECONDS = 75;
export const WORD_LEN = 5; // LONG FORGE: five letters from the first strike
export const COMPLETE_BONUS = 150; // LONG FORGE bonus (the usual forge pays 100)
export const TIME_BONUS_PER_SECOND = 5;
export const FAIL_PENALTY_SECONDS = 3;
export const STEP_BASE = 4; // step score = new letter value x (STEP_BASE + step index)

export const COLORS = {
  bgDeep: '#1d0b38',
  bgRoyal: '#3b1a6e',
  bgPanel: '#2a1250',
  panelEdge: '#e8cf8f',
  gold: '#e8cf8f',
  goldBright: '#f7e3ae',
  goldDim: '#9a7f45',
  cream: '#f5ecd7',
  lavender: '#c9b8ec',
  violet: '#7a5fc0',
  tileFace: '#472a85',
  tileEdge: '#8a6fd0',
  tileHot: '#e8cf8f',
  good: '#9fe8a9',
  bad: '#ff9d9d',
  timeLow: '#ff6b6b',
  shadow: 'rgba(10, 4, 24, 0.55)',
};

export const FONTS = {
  title: '700 84px Georgia, "Times New Roman", serif',
  subtitle: '600 27px Georgia, "Times New Roman", serif',
  heading: '700 25px Georgia, "Times New Roman", serif',
  body: '20px Verdana, Geneva, sans-serif',
  bodySmall: '17px Verdana, Geneva, sans-serif',
  hud: '700 24px Verdana, Geneva, sans-serif',
  tileBig: '700 54px Georgia, "Times New Roman", serif',
  tileSmall: '700 30px Georgia, "Times New Roman", serif',
  tileValue: '700 13px Verdana, Geneva, sans-serif',
};
