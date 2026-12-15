import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { X, Flame, PenLine, Lightbulb, Ban, Check, ChevronRight, ArrowRight, Zap, Target, Trophy } from 'lucide-react';
import { Sheet, Bar, Icon } from './ui.jsx';
import SketchBoard from './SketchBoard.jsx';
import { loadGame, freshBoard, newSeed } from '../lib/game.js';
import { today, yday, todayXP, level, BADGES, curStreak } from '../lib/store.js';
import { sfx } from '../lib/sound.js';

const DIFF = ['Easy', 'Medium', 'Hard'];
const PRAISE = ['Correct.', 'Nicely reasoned.', 'Exactly right.', 'Sharp.', 'That’s it.', 'Well done.'];
const rnd = (a) => a[Math.floor(Math.random() * a.length)];

function init(opts, P) {
  if (opts.mode === 'review') {
    const items = P.mist.slice(-10).reverse();
    const it = items[0], { G, Q } = loadGame(it.spec, it.diff, it.seed);
    return { phase: 'intro', items, ii: 0, G, Q: [Q[it.qi] || Q[0]], seed: it.seed, spec: it.spec, diff: it.diff, ...blank(G), res: [], gain: 0, run: 0, runBest: 0, base: 0, gameNo: 1 };
  }
  const seed = opts.seed ?? newSeed(), { G, Q } = loadGame(opts.kind, opts.diff, seed);
  return { phase: 'intro', G, Q, seed, spec: opts.kind, diff: opts.diff, ...blank(G), res: [], gain: 0, run: 0, runBest: 0, base: 0, gameNo: 1 };
}
const blank = (G) => ({ qi: 0, sel: -1, chk: false, sk: freshBoard(G), chip: -1, strike: [], elim: [], setupOpen: false });

export default function Session({ opts, P, setP, exit, toast }) {
  const [S, setS] = useState(() => init(opts, P));
  const [sketch, setSketch] = useState(false);
  const [quit, setQuit] = useState(false);
  const [float, setFloat] = useState(null);
  const [streakPop, setStreakPop] = useState(null);
  const up = (patch) => setS((s) => ({ ...s, ...patch }));
  const snd = (t) => sfx(t, P.sound);
  const { G, Q } = S, q = Q[S.qi], mode = opts.mode, diff = S.diff;
  const last = mode === 'review' ? S.ii >= S.items.length - 1 : S.qi >= Q.length - 1;
  const progress = mode === 'review' ? S.res.length / S.items.length : (S.res.length - S.base) / Q.length;

  useEffect(() => { window.scrollTo({ top: 0 }); }, [S.qi, S.ii, S.gameNo, S.phase]);

  function check() {
    const ok = !!q.ch[S.sel].ok, mult = [1, 1.5, 2][diff];
    const p = { ...P, ans: P.ans + 1, cat: { ...P.cat } };
    const c = [...(p.cat[q.cat] || [0, 0])]; c[1]++;
    let run = S.run, gain = S.gain, runBest = S.runBest;
    const myQi = mode === 'review' ? S.items[S.ii].qi : S.qi;
    if (ok) {
      c[0]++; p.cor++; p.combo++; p.best = Math.max(p.best, p.combo); run++; runBest = Math.max(runBest, run);
      const x = Math.max(3, Math.round(10 * mult) + Math.min(2 * (run - 1), 8) - 3 * S.elim.length); gain += x;
      setFloat({ x, k: Date.now() }); snd('ok');
      if (mode === 'review') { const it = S.items[S.ii]; p.mist = p.mist.filter((m) => !(m.seed === it.seed && m.qi === it.qi)); p.ach = { ...p.ach, review: 1 }; }
      if (run >= 3) setTimeout(() => { setStreakPop({ n: run, k: Date.now() }); snd('combo'); }, 120);
    } else {
      p.combo = 0; run = 0; snd('bad');
      if (mode !== 'review' && !p.mist.some((m) => m.seed === S.seed && m.qi === myQi)) p.mist = [...p.mist, { v: 2, seed: S.seed, spec: S.spec, diff, qi: myQi }].slice(-40);
    }
    p.cat[q.cat] = c; setP(p);
    up({ chk: true, praise: rnd(PRAISE), res: [...S.res, ok], gain, run, runBest });
  }

  function next() {
    snd('tap');
    if (mode === 'review') {
      if (S.ii < S.items.length - 1) {
        const ii = S.ii + 1, it = S.items[ii], { G, Q } = loadGame(it.spec, it.diff, it.seed);
        up({ ii, G, Q: [Q[it.qi] || Q[0]], seed: it.seed, spec: it.spec, diff: it.diff, ...blank(G), setupOpen: true });
      } else finish();
      return;
    }
    if (!last) return up({ qi: S.qi + 1, sel: -1, chk: false, strike: [], elim: [] });
    if (mode === 'endless') {
      const seed = newSeed(), { G, Q } = loadGame('mix', diff, seed);
      up({ G, Q, seed, spec: 'mix', ...blank(G), base: S.res.length, gameNo: S.gameNo + 1 });
      toast(`Game ${S.gameNo + 1}: ${G.label.toLowerCase()}`);
      return;
    }
    finish();
  }

  function finish() {
    const sc = S.res.filter(Boolean).length, tot = S.res.length, mult = [1, 1.5, 2][diff];
    if (!tot) return exit();
    let x = S.gain + 5; if (sc === tot && tot >= 5) x += Math.round(20 * mult);
    const p = { ...P, ach: { ...P.ach }, hist: { ...P.hist } };
    if (mode === 'daily' && p.daily !== today()) { x *= 2; p.daily = today(); }
    const before = level(p.xp); p.xp += x; p.games++;
    const wasGoal = todayXP(p) >= p.goal; p.hist[today()] = todayXP(p) + x;
    const ks = Object.keys(p.hist).sort(); while (ks.length > 60) delete p.hist[ks.shift()];
    if (p.last !== today()) { p.streak = p.last === yday() ? p.streak + 1 : 1; p.last = today(); }
    const had = { ...P.ach }, earn = (id, c) => { if (c) p.ach[id] = 1; };
    earn('first', 1); earn('perfect', sc === tot && tot >= 5); earn('hard', sc === tot && tot >= 5 && diff === 2);
    earn('combo10', p.best >= 10); earn('daily', mode === 'daily'); earn('goal', todayXP(p) >= p.goal);
    earn('endless20', mode === 'endless' && tot >= 20); earn('streak3', p.streak >= 3); earn('streak7', p.streak >= 7); earn('games25', p.games >= 25);
    setP(p);
    const after = level(p.xp);
    up({ phase: 'done', summary: { sc, tot, x, lvUp: after.L > before.L ? after : null, goal: !wasGoal && todayXP(p) >= p.goal ? p.goal : 0, fresh: BADGES.filter((b) => p.ach[b[0]] && !had[b[0]]), streak: curStreak(p) } });
    snd('win'); toast('');
    confetti({ particleCount: sc === tot ? 160 : 90, spread: 80, startVelocity: 42, origin: { y: 0.3 }, ticks: 140, colors: ['#4f46e5', '#fbbf24', '#10b981', '#f43f5e', '#a5b4fc'], disableForReducedMotion: true });
  }

  function hint() {
    const c = q.ch.map((_, i) => i).filter((i) => !q.ch[i].ok && !S.elim.includes(i));
    if (!c.length || S.elim.length >= 2) return;
    const i = rnd(c); snd('tap'); toast(`(${'ABCDE'[i]}) eliminated. ${q.ch[i].why}`);
    up({ elim: [...S.elim, i], sel: S.sel === i ? -1 : S.sel });
  }

  const title = { daily: 'Daily puzzle', endless: 'Endless', review: 'Review mistakes' }[mode];

  /* ---------- intro ---------- */
  if (S.phase === 'intro') {
    return (
      <div className="pt-safe mx-auto flex min-h-[100dvh] max-w-md flex-col px-5 pb-8">
        <div className="flex h-14 items-center"><button onClick={exit} className="-ml-2 grid h-10 w-10 place-items-center rounded-full text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800" aria-label="Close"><X className="h-5 w-5" /></button></div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="flex flex-1 flex-col">
          <p className="label">{mode === 'review' ? `${S.items.length} question${S.items.length > 1 ? 's' : ''} to revisit` : `${G.label} · ${DIFF[diff]}`}</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">{title}</h1>
          <div className="mt-3 flex flex-wrap gap-2">
            {(mode === 'review' ? ['Original rules', 'Correct answers leave the list'] : ['No timer', mode === 'endless' ? 'Keeps going until you stop' : '5 questions', mode === 'daily' ? '2× XP' : 'Hints available']).map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
          {mode !== 'review' && (
            <div className="card mt-6 p-5">
              <p className="label">Setup</p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">{G.intro}</p>
              <Rules G={G} className="mt-4" />
            </div>
          )}
          <div className="flex-1" />
          <button className="btn-primary mt-8" onClick={() => { snd('tap'); up({ phase: 'q', setupOpen: mode === 'review' }); }}>Begin <ArrowRight className="h-4 w-4" /></button>
        </motion.div>
      </div>
    );
  }

  /* ---------- results ---------- */
  if (S.phase === 'done') {
    const R = S.summary, acc = Math.round((100 * R.sc) / R.tot);
    const head = mode === 'endless' ? 'Session complete' : mode === 'review' ? 'Review complete' : R.sc === R.tot ? 'Perfect solve' : 'Daily puzzle complete';
    const sub = mode === 'endless' ? `${R.tot} questions across ${S.gameNo} game${S.gameNo > 1 ? 's' : ''}` : mode === 'review' ? `${R.sc} of ${R.tot} fixed` : `${R.sc} of ${R.tot} correct`;
    return (
      <div className="pt-safe mx-auto flex min-h-[100dvh] max-w-md flex-col px-5 pb-8">
        <div className="flex-1 pt-14">
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', damping: 14, stiffness: 260 }}
            className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-indigo-600 text-white shadow-lift"><Trophy className="h-9 w-9" /></motion.div>
          <h1 className="mt-6 text-center text-3xl font-semibold tracking-tight">{head}</h1>
          <p className="mt-1 text-center text-zinc-500 dark:text-zinc-400">{sub}</p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[[Zap, 'XP earned', `+${R.x}`, 'text-amber-500'], [Target, 'Accuracy', `${acc}%`, 'text-emerald-500'], [Flame, 'Best run', S.runBest, 'text-rose-500']].map(([I, l, v, c], i) => (
              <motion.div key={l} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06 }} className="card p-3 text-center">
                <I className={`mx-auto h-5 w-5 ${c}`} /><div className="mt-2 text-2xl font-semibold tabular-nums tracking-tight">{v}</div><div className="label">{l}</div>
              </motion.div>
            ))}
          </div>
          {(R.lvUp || R.goal) && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card mt-3 space-y-1 p-4 text-sm">
              {R.lvUp && <p><span className="font-semibold">Level {R.lvUp.L}</span> · {R.lvUp.rank}</p>}
              {R.goal > 0 && <p><span className="font-semibold">Daily goal met</span> · {R.goal} XP</p>}
            </motion.div>
          )}
          {R.fresh.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.36 }} className="card mt-3 p-4">
              <p className="label">New badge{R.fresh.length > 1 ? 's' : ''}</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {R.fresh.map(([id, n, , ic]) => (
                  <div key={id} className="flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400"><Icon name={ic} className="h-[18px] w-[18px]" /></span><span className="text-sm font-semibold">{n}</span></div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
        <button className="btn-primary mt-8" onClick={exit}>Continue</button>
      </div>
    );
  }

  /* ---------- question ---------- */
  const ok = S.chk && !!q.ch[S.sel].ok, ri = q.ch.findIndex((c) => c.ok);
  const tag = mode === 'endless' ? `Game ${S.gameNo} · ${DIFF[diff]}` : mode === 'review' ? `Review ${S.ii + 1} of ${S.items.length}` : `Daily · ${G.label}`;
  return (
    <div className="min-h-[100dvh]">
      <div className="pt-safe sticky top-0 z-30 bg-stone-50/85 backdrop-blur-xl dark:bg-zinc-950/85">
        <div className="mx-auto flex h-14 max-w-md items-center gap-3 px-5">
          <button onClick={() => setQuit(true)} className="-ml-2 grid h-10 w-10 shrink-0 place-items-center rounded-full text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800" aria-label="Quit"><X className="h-5 w-5" /></button>
          <Bar value={progress} className="bg-emerald-500" h="h-2" />
          <span className={`flex w-10 shrink-0 items-center justify-end gap-0.5 text-sm font-semibold tabular-nums ${S.run >= 2 ? 'text-amber-500' : 'text-zinc-300 dark:text-zinc-700'}`}><Flame className="h-4 w-4" />{S.run}</span>
        </div>
      </div>

      <div className="mx-auto max-w-md px-5 pb-64 pt-2">
        <section className="card p-4">
          <div className="flex items-start justify-between gap-3">
            <div><p className="label">{tag}</p><h2 className="mt-0.5 text-[15px] font-semibold">Rules</h2></div>
            <button onClick={() => { snd('tap'); setSketch(true); }} className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-100 px-3 text-[13px] font-semibold hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700"><PenLine className="h-4 w-4" />Sketch</button>
          </div>
          <button onClick={() => up({ setupOpen: !S.setupOpen })} className="mt-2 flex items-center gap-1 text-[13px] font-medium text-indigo-600 dark:text-indigo-400">
            <ChevronRight className={`h-4 w-4 transition ${S.setupOpen ? 'rotate-90' : ''}`} />Setup
          </button>
          <AnimatePresence initial={false}>
            {S.setupOpen && (
              <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                <span className="block pt-1.5">{G.intro}</span>
              </motion.p>
            )}
          </AnimatePresence>
          <Rules G={G} className="mt-3" />
        </section>

        <motion.div key={`${S.gameNo}-${S.ii}-${S.qi}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          <p className="mt-6 text-[17px] font-semibold leading-snug tracking-tight">{q.stem}</p>
          {!S.chk && (
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-zinc-500 dark:text-zinc-400">Tap <Ban className="inline h-3.5 w-3.5 align-[-2px]" /> to cross out</span>
              <button onClick={hint} disabled={S.elim.length >= 2} className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-semibold text-amber-600 hover:bg-amber-50 disabled:opacity-40 dark:text-amber-400 dark:hover:bg-amber-500/10">
                <Lightbulb className="h-4 w-4" />Hint{S.elim.length ? ` · ${2 - S.elim.length} left` : ''}
              </button>
            </div>
          )}
          <div className="mt-3 space-y-2.5">
            {q.ch.map((c, i) => {
              const elim = S.elim.includes(i), struck = S.strike.includes(i) && !elim, sel = S.sel === i;
              let tone = 'ring-zinc-200 bg-white dark:bg-zinc-900 dark:ring-zinc-800';
              if (S.chk) tone = c.ok ? 'ring-emerald-500 bg-emerald-50 dark:bg-emerald-500/10' : sel ? 'ring-rose-500 bg-rose-50 dark:bg-rose-500/10' : 'ring-zinc-200 bg-white opacity-50 dark:bg-zinc-900 dark:ring-zinc-800';
              else if (sel) tone = 'ring-indigo-600 bg-indigo-50/60 dark:bg-indigo-500/10 dark:ring-indigo-400';
              const badge = S.chk ? (c.ok ? 'bg-emerald-600 text-white' : sel ? 'bg-rose-600 text-white' : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800') : sel ? 'bg-indigo-600 text-white' : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400';
              return (
                <motion.div key={i} layout className="flex gap-2" animate={S.chk && sel && !c.ok ? { x: [0, -6, 6, -4, 4, 0] } : S.chk && c.ok ? { scale: [1, 1.02, 1] } : {}} transition={{ duration: 0.35 }}>
                  <button data-choice={i} disabled={S.chk || elim} onClick={() => { snd('tap'); up({ sel: i, strike: S.strike.filter((v) => v !== i) }); }}
                    className={`flex min-h-[52px] flex-1 items-start gap-3 rounded-xl p-3.5 text-left ring-1 transition ${sel && !S.chk ? 'ring-2' : ''} ${S.chk && (c.ok || sel) ? 'ring-2' : ''} ${tone} ${elim ? 'opacity-35' : ''}`}>
                    <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-md text-xs font-semibold ${badge}`}>{S.chk && c.ok ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : 'ABCDE'[i]}</span>
                    <span className={`pt-px text-[15px] leading-snug ${struck || elim ? 'text-zinc-400 line-through decoration-2' : ''}`}>{c.s}</span>
                  </button>
                  {!S.chk && (
                    <button disabled={elim} aria-label={`Cross out ${'ABCDE'[i]}`} onClick={() => { snd('tap'); up({ strike: S.strike.includes(i) ? S.strike.filter((v) => v !== i) : [...S.strike, i], sel: S.sel === i ? -1 : S.sel }); }}
                      className={`grid w-11 shrink-0 place-items-center rounded-xl transition ${struck ? 'text-rose-500' : 'text-zinc-300 hover:text-zinc-500 dark:text-zinc-600'}`}><Ban className="h-[18px] w-[18px]" /></button>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* footer */}
      <div className={`pb-safe fixed inset-x-0 bottom-0 z-30 border-t transition-colors ${S.chk ? (ok ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-500/20 dark:bg-emerald-950' : 'border-rose-200 bg-rose-50 dark:border-rose-500/20 dark:bg-rose-950') : 'border-zinc-200 bg-white/90 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/90'}`}>
        <div className="mx-auto max-w-md px-5 pb-4 pt-4">
          <AnimatePresence mode="wait">
            {S.chk && (
              <motion.div key="fb" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="mb-4 max-h-[36vh] overflow-y-auto">
                <div className={`flex items-center gap-2 text-lg font-semibold ${ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
                  <span className={`grid h-7 w-7 place-items-center rounded-full ${ok ? 'bg-emerald-600' : 'bg-rose-600'} text-white`}>{ok ? <Check className="h-4 w-4" strokeWidth={3} /> : <X className="h-4 w-4" strokeWidth={3} />}</span>
                  {ok ? S.praise : `The answer is (${'ABCDE'[ri]}).`}
                </div>
                <div className="mt-2 space-y-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {!ok && <p><span className="font-semibold">Your choice:</span> {q.ch[S.sel].why}</p>}
                  <p>{!ok && <span className="font-semibold">Why ({'ABCDE'[ri]}): </span>}{q.ch[ri].why}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {S.chk
            ? <button className={ok ? 'btn-ok' : 'btn-bad'} onClick={next}>{last ? (mode === 'endless' ? 'Next game' : 'Finish') : 'Continue'}</button>
            : <button className="btn-primary" disabled={S.sel < 0} onClick={check}>Check</button>}
        </div>
        <AnimatePresence>
          {float && (
            <motion.div key={float.k} className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 text-base font-semibold text-amber-500"
              initial={{ opacity: 1, y: 0 }} animate={{ opacity: 0, y: -40 }} transition={{ duration: 0.7 }} onAnimationComplete={() => setFloat(null)}>+{float.x} XP</motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {streakPop && (
          <motion.div key={streakPop.k} className="pointer-events-none fixed inset-0 z-50 grid place-items-center"
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: [0, 1, 1, 0], scale: [0.8, 1.05, 1, 0.96] }} transition={{ duration: 0.9, times: [0, 0.2, 0.75, 1] }} onAnimationComplete={() => setStreakPop(null)}>
            <div className="flex items-center gap-2 rounded-2xl bg-zinc-900 px-5 py-3 text-lg font-semibold text-white shadow-lift dark:bg-white dark:text-zinc-900"><Flame className="h-5 w-5 text-amber-400" />{streakPop.n} in a row</div>
          </motion.div>
        )}
      </AnimatePresence>

      <Sheet open={sketch} onClose={() => setSketch(false)} label="Sketch board">
        <SketchBoard G={G} sk={S.sk} chip={S.chip} set={(patch) => up(patch)} snd={snd}
          onWin={() => { if (!P.ach.sketch) { setP({ ...P, ach: { ...P.ach, sketch: 1 } }); toast('New badge: Diagrammer'); } }} />
        <div className="mt-6 border-t border-zinc-100 pt-5 dark:border-zinc-800"><p className="label">Rules</p><Rules G={G} className="mt-2" /></div>
        <button className="btn-ghost mt-5" onClick={() => setSketch(false)}>Done</button>
      </Sheet>

      <Sheet open={quit} onClose={() => setQuit(false)} label="Leave session">
        {(() => { const keep = mode !== 'daily' && S.res.length > 0; return (<>
          <h2 className="text-xl font-semibold tracking-tight">{keep ? 'End this session?' : 'Leave this game?'}</h2>
          <p className="mt-1.5 text-[15px] text-zinc-500 dark:text-zinc-400">{keep ? `You've answered ${S.res.length} question${S.res.length > 1 ? 's' : ''}. Your XP is saved when you end.` : 'Progress on this game won’t be saved.'}</p>
          <div className="mt-6 grid gap-2.5">
            <button className="btn-primary" onClick={() => setQuit(false)}>Keep going</button>
            <button className="btn-ghost" onClick={() => { setQuit(false); keep ? finish() : exit(); }}>{keep ? 'End and save' : 'Leave'}</button>
          </div>
        </>); })()}
      </Sheet>
    </div>
  );
}

function Rules({ G, className = '' }) {
  return (
    <ol className={`space-y-2 ${className}`}>
      {G.R.map((r, i) => (
        <li key={i} className="flex gap-3 text-[15px] leading-snug">
          <span className="mt-px grid h-5 w-5 shrink-0 place-items-center rounded-md bg-indigo-50 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">{i + 1}</span>
          <span>{r.s}</span>
        </li>
      ))}
    </ol>
  );
}
