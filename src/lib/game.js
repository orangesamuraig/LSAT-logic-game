import { seedR, pick, range, andList, I, buildOrder, buildGroup, buildDist, makeQs } from './engine.js';

/* Build one game from a seed. The same seed always rebuilds the same game. */
export function loadGame(spec, diff, seed) {
  // Same seed, same game. If a seed ever yields too few questions, step to the next seed.
  for (let t = 0; t < 6; t++) {
    try {
      seedR((seed + t * 7919) >>> 0);
      const kind = spec === 'mix' ? pick(['order', 'group', 'dist']) : spec;
      const G = (kind === 'order' ? buildOrder : kind === 'group' ? buildGroup : buildDist)(diff);
      const Q = makeQs(G).filter((q) => q && q.ch && q.ch.length === 5 && q.ch.filter((c) => c.ok).length === 1);
      if (Q.length >= 3) { seedR(Date.now() >>> 0); return { G, Q }; }
    } catch (e) { /* try the next seed */ }
  }
  seedR(Date.now() >>> 0);
  return loadGame(spec, Math.max(0, diff - 1), newSeed());
}

export const freshBoard = (G) => Array(G.n).fill(G.kind === 'order' ? -1 : 0);
export const newSeed = () => (Math.random() * 4294967296) >>> 0;

/* Does a partial sketch fit a world? */
function fitter(G, sk) {
  if (G.kind === 'order') return (w) => sk.every((e, k) => e < 0 || w.o[k] === e);
  if (G.kind === 'dist') return (w) => sk.every((v, x) => !v || w[x] === v - 1);
  return (w) => sk.every((v, x) => !v || I(w, x) === (v === 1 ? 1 : 0));
}

export function checkSketch(G, sk) {
  const ins = sk.filter((v) => v === 1).length, outs = sk.filter((v) => v === 2).length;
  if (G.kind === 'group' && G.mode === 'ex' && (ins > G.K || outs > G.n - G.K))
    return { tone: 'bad', msg: `Too many ${ins > G.K ? 'in' : 'out'}. Exactly ${G.K} are ${G.v}.` };
  const fits = fitter(G, sk);
  const placed = G.kind === 'order' ? sk.some((e) => e >= 0) : sk.some((v) => v);
  if (!placed) return { tone: '', msg: 'Place a few tiles first, then check.' };
  const S = G.S.filter((i) => fits(G.W[i]));
  const complete = G.kind === 'order' ? sk.every((e) => e >= 0) : G.kind === 'dist' ? sk.every((v) => v) : sk.every((v) => v);
  if (S.length) {
    if (complete) return { tone: 'good', msg: 'That works. Every rule is satisfied.', win: true };
    return { tone: 'good', msg: `Still consistent. ${S.length} valid ${S.length > 1 ? G.wds : G.wd} fit your sketch.` };
  }
  const bad = [];
  for (let j = 0; j < G.R.length; j++) { const b = 1 << j; if (G.W.some((w, i) => (G.M[i] | b) === G.full && fits(w))) bad.push(j + 1); }
  return { tone: 'bad', msg: bad.length ? `Dead end. This breaks rule ${andList(bad)}.` : `Dead end. No valid ${G.wd} fits this sketch.` };
}

export { range };
