/* Progress saved on the device. The key matches the earlier version so progress carries over. */
const KEY = 'logicArcade.v1';

export const defaults = () => ({
  xp: 0, games: 0, ans: 0, cor: 0, cat: {}, streak: 0, last: '', combo: 0, best: 0,
  daily: '', ach: {}, sound: true, goal: 30, ediff: 1, hist: {}, mist: [],
});

export function loadProfile() {
  let p = defaults();
  try { p = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* private mode */ }
  if (p.gday && p.gxp && !p.hist[p.gday]) p.hist[p.gday] = p.gxp;
  p.mist = (p.mist || []).filter((m) => m.v === 2);
  return p;
}
export function saveProfile(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* ignore */ } }

export const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const dayOff = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
export const today = () => ymd(new Date());
export const yday = () => ymd(dayOff(-1));
export const curStreak = (p) => (p.last === today() || p.last === yday() ? p.streak : 0);
export const todayXP = (p) => p.hist[today()] || 0;
export const hash = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

export const RANKS = ['Rookie', 'Sketcher', 'Sequencer', 'Inference Hunter', 'Contrapositive Ace', 'Game Breaker', '170 Club', '180 Legend'];
export function level(xp) {
  let L = 1, need = 100;
  while (xp >= need) { xp -= need; L++; need = 100 + 40 * (L - 1); }
  return { L, into: xp, need, rank: RANKS[Math.min(RANKS.length - 1, Math.floor((L - 1) / 2))] };
}

export const CATS = {
  list: 'Acceptable arrangement', must: 'Must be true', could: 'Could be true',
  except: 'Cannot be true', cond: 'Conditional ("if")', complete: 'Lists, counts and limits',
};

export const BADGES = [
  ['first', 'First game', 'Finish any game', 'Star'],
  ['perfect', 'Flawless', 'Five for five', 'Sparkles'],
  ['hard', 'Hard, no misses', 'Perfect on Hard', 'Trophy'],
  ['combo10', 'Ten in a row', 'Answer streak of 10', 'Zap'],
  ['goal', 'Goal met', 'Hit your daily XP goal', 'Target'],
  ['daily', 'Daily solver', 'Finish a daily puzzle', 'CalendarCheck'],
  ['endless20', 'Marathon', '20 answers in one session', 'Infinity'],
  ['review', 'Second look', 'Fix a missed question', 'RotateCcw'],
  ['sketch', 'Diagrammer', 'Sketch a valid answer', 'PenLine'],
  ['streak3', 'On a roll', '3-day streak', 'Flame'],
  ['streak7', 'Week strong', '7-day streak', 'Award'],
  ['games25', 'Regular', '25 games played', 'Medal'],
];

export const TIPS = [
  'Write the contrapositive of every conditional. "If A, then B" also means "if not B, then not A."',
  'On must-be-true questions, try to build one valid setup where a choice fails. If you can, eliminate it.',
  'Blocks like "immediately before" are the strongest rules. Place them first.',
  'On could-be-true questions, four answers are impossible. Find the rule each one breaks.',
  'For acceptable-arrangement questions, test one rule at a time against all five choices.',
  '"Exactly one between" fixes a two-spot gap. Map every place the pair can sit.',
  'In grouping games, count the seats. Every "in" you place shrinks what is left.',
  'A conditional question adds a rule for that question only. Re-sketch before reading the choices.',
  'Use the sketch board to test a hypothesis. Check sketch tells you if it still works.',
  'Look for elements with no rules attached. These "floaters" can usually go almost anywhere.',
  'When two rules share an element, combine them into one chain before you start.',
];
