import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { X, Flame, PenLine, Lightbulb, Ban, Check, ChevronRight } from 'lucide-react';
import { Sheet, Bar, Icon, Tile, useWide } from './ui.jsx';
import SketchBoard from './SketchBoard.jsx';
import { loadGame, freshBoard, newSeed } from '../lib/game.js';
import { today, yday, todayXP, level, BADGES, curStreak } from '../lib/store.js';
import { sfx } from '../lib/sound.js';

const DIFF = ['Easy', 'Medium', 'Hard'];
const PRAISE = ['Correct', 'Right', 'That’s it', 'Well reasoned'];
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
  const [S, setS] = useState({ phase: 'loading' });
  const nextRef = useRef(null);
  // Build the game after the first paint so the tap responds instantly.
  useEffect(() => { const t = setTimeout(() => setS(init(opts, P)), 30); return () => clearTimeout(t); }, []);
  const [sketch, setSketch] = useState(false);
  const [quit, setQuit] = useState(false);
  const wide = useWide();
  const up = (patch) => setS((s) => ({ ...s, ...patch }));
  const snd = (t) => sfx(t, P.sound);
  const mode = opts.mode;
  // Endless: quietly build the next game while you play this one.
  useEffect(() => {
    if (mode !== 'endless' || S.phase !== 'q' || nextRef.current) return;
    const t = setTimeout(() => { const seed = newSeed(); nextRef.current = { seed, ...loadGame('mix', opts.diff, seed) }; }, 600);
    return () => clearTimeout(t);
  }, [S.phase, S.gameNo]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [S.qi, S.ii, S.gameNo, S.phase]);
  if (S.phase === 'loading') return (
    <div className="pt-safe grid min-h-[100dvh] place-items-center px-6 text-center">
      <div><div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-fg/15 border-t-fg/60" /><p className="mt-3 text-[13px] text-fg3">Building your game</p></div>
    </div>
  );
  const { G, Q } = S, q = Q[S.qi], diff = S.diff;
  const last = mode === 'review' ? S.ii >= S.items.length - 1 : S.qi >= Q.length - 1;
  const progress = mode === 'review' ? S.res.length / S.items.length : (S.res.length - S.base) / Q.length;


  function check() {
    const ok = !!q.ch[S.sel].ok, mult = [1, 1.5, 2][diff];
    const p = { ...P, ans: P.ans + 1, cat: { ...P.cat } };
    const c = [...(p.cat[q.cat] || [0, 0])]; c[1]++;
    let run = S.run, gain = S.gain, runBest = S.runBest;
    const myQi = mode === 'review' ? S.items[S.ii].qi : S.qi;
    if (ok) {
      c[0]++; p.cor++; p.combo++; p.best = Math.max(p.best, p.combo); run++; runBest = Math.max(runBest, run);
      const x = Math.max(3, Math.round(10 * mult) + Math.min(2 * (run - 1), 8) - 3 * S.elim.length); gain += x;
      snd('ok');
      if (mode === 'review') { const it = S.items[S.ii]; p.mist = p.mist.filter((m) => !(m.seed === it.seed && m.qi === it.qi)); p.ach = { ...p.ach, review: 1 }; }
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
      const nx = nextRef.current || (() => { const seed = newSeed(); return { seed, ...loadGame('mix', diff, seed) }; })();
      nextRef.current = null;
      const { G, Q, seed } = nx;
      up({ G, Q, seed, spec: 'mix', ...blank(G), base: S.res.length, gameNo: S.gameNo + 1 });
      toast(`Game ${S.gameNo + 1} · ${G.label.toLowerCase()}`);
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
    confetti({ particleCount: sc === tot ? 90 : 50, spread: 70, startVelocity: 34, origin: { y: 0.35 }, ticks: 160, gravity: 0.9, scalar: 0.9, colors: ['#d97757', '#e9b48f', '#f7f4ee', '#5e554a'], disableForReducedMotion: true });
  }

  function hint() {
    const c = q.ch.map((_, i) => i).filter((i) => !q.ch[i].ok && !S.elim.includes(i));
    if (!c.length || S.elim.length >= 2) return;
    const i = rnd(c); snd('tap'); toast(`(${'ABCDE'[i]}) ruled out · ${q.ch[i].why.replace(/\.$/, '')}`);
    up({ elim: [...S.elim, i], sel: S.sel === i ? -1 : S.sel });
  }

  const title = { daily: 'Daily puzzle', endless: 'Endless', review: 'Review mistakes' }[mode];

  /* ---------- intro ---------- */
  if (S.phase === 'intro') {
    const meta = mode === 'review' ? `${S.items.length} question${S.items.length > 1 ? 's' : ''} you missed · original rules` : `${G.label} · ${DIFF[diff]} · ${mode === 'endless' ? 'until you stop' : '5 questions'} · no timer`;
    return (
      <div className="pt-safe mx-auto flex min-h-[100dvh] max-w-md flex-col px-5 pb-8 md:max-w-xl md:pb-12">
        <div className="flex h-14 items-center"><button onClick={exit} className="press -ml-2 grid h-10 w-10 place-items-center rounded-[10px] text-fg3" aria-label="Close"><X className="h-5 w-5" strokeWidth={1.5} /></button></div>
        <div className="rise flex flex-1 flex-col pt-4">
          <h1 className="font-serif text-[32px] leading-[1.15]">{title}</h1>
          <p className="mt-2 text-[14px] text-fg2">{meta}</p>
          {mode !== 'review' && (
            <div className="card mt-6 overflow-hidden">
              <div className="graph px-4 py-4" style={{ borderBottom: '1px solid rgb(var(--line) / 0.08)' }}>
                <div className="flex flex-wrap gap-2">{G.E.map((e, i) => <Tile key={i} ch={e[0]} className="h-10 w-10 text-[17px]" />)}</div>
              </div>
              <div className="p-5">
                <p className="label">Setup</p>
                <p className="mt-1.5 text-[15px] leading-[22px] text-fg2">{G.intro}</p>
                <p className="label mt-5">Rules</p>
                <Rules G={G} className="mt-2" />
              </div>
            </div>
          )}
          {mode === 'review' && <p className="mt-6 text-[15px] leading-[22px] text-fg2">Each question comes back with its own game and rules. Get one right and it leaves the list.</p>}
          <div className="flex-1" />
          <button className="btn-primary mt-8" onClick={() => { snd('tap'); up({ phase: 'q', setupOpen: mode === 'review' }); }}>Begin</button>
        </div>
      </div>
    );
  }

  /* ---------- results ---------- */
  if (S.phase === 'done') {
    const R = S.summary, acc = Math.round((100 * R.sc) / R.tot);
    const head = mode === 'endless' ? 'Session complete' : mode === 'review' ? 'Review complete' : R.sc === R.tot ? 'Solved without a miss' : 'Daily puzzle complete';
    const sub = mode === 'endless' ? `${R.tot} questions across ${S.gameNo} game${S.gameNo > 1 ? 's' : ''}` : mode === 'review' ? `${R.sc} of ${R.tot} fixed` : `${R.sc} of ${R.tot} correct`;
    return (
      <div className="pt-safe mx-auto flex min-h-[100dvh] max-w-md flex-col px-5 pb-8 md:max-w-xl md:pb-12">
        <div className="rise flex-1 pt-20">
          <div className="flex gap-1.5">{S.res.slice(-12).map((r, i) => <span key={i} className={`h-3 w-3 rounded-[3px] ${r ? 'bg-fg' : 'bg-fg/15'}`} />)}</div>
          <h1 className="mt-6 font-serif text-[32px] leading-[1.15]">{head}</h1>
          <p className="mt-2 text-[15px] text-fg2">{sub}</p>
          <div className="card mt-8 grid grid-cols-3">
            {[['XP earned', `+${R.x}`], ['Accuracy', `${acc}%`], ['Best run', S.runBest]].map(([l, v], i) => (
              <div key={l} className="px-4 py-4" style={i ? { borderLeft: '1px solid rgb(var(--line) / 0.08)' } : undefined}>
                <div className={`text-[28px] font-medium leading-none tabular-nums ${i === 0 ? 'text-accent-ink' : ''}`}>{v}</div>
                <div className="label mt-1.5">{l}</div>
              </div>
            ))}
          </div>
          {(R.lvUp || R.goal > 0) && (
            <div className="card mt-3 divide-y divide-fg/[0.08] px-5">
              {R.lvUp && <p className="flex h-12 items-center justify-between text-[15px]"><span>Level {R.lvUp.L}</span><span className="text-fg2">{R.lvUp.rank}</span></p>}
              {R.goal > 0 && <p className="flex h-12 items-center justify-between text-[15px]"><span>Daily goal met</span><span className="font-mono text-[12px] text-fg3">{R.goal} XP</span></p>}
            </div>
          )}
          {R.fresh.length > 0 && (
            <div className="card mt-3 p-5">
              <p className="label">New badge{R.fresh.length > 1 ? 's' : ''}</p>
              <div className="mt-3 space-y-3">
                {R.fresh.map(([id, n, d, ic]) => (
                  <div key={id} className="flex items-center gap-3"><span className="tile h-10 w-10"><Icon name={ic} className="h-[18px] w-[18px] text-accent-ink" strokeWidth={1.5} /></span><div><p className="text-[15px]">{n}</p><p className="text-[13px] text-fg3">{d}</p></div></div>
                ))}
              </div>
            </div>
          )}
        </div>
        <button className="btn-primary mt-8" onClick={exit}>Continue</button>
      </div>
    );
  }

  /* ---------- question ---------- */
  const ok = S.chk && !!q.ch[S.sel].ok, ri = q.ch.findIndex((c) => c.ok);
  const tag = mode === 'endless' ? `Game ${S.gameNo} · ${DIFF[diff]}` : mode === 'review' ? `Review ${S.ii + 1} of ${S.items.length}` : `Daily · ${G.label}`;
  const qNo = mode === 'review' ? `${S.ii + 1}/${S.items.length}` : `${S.qi + 1}/${Q.length}`;
  return (
    <div className="min-h-[100dvh]">
      <div className="pt-safe bar-glass sticky top-0 z-30" style={{ borderBottom: '1px solid rgb(var(--line) / 0.08)' }}>
        <div className="mx-auto flex h-14 max-w-md items-center gap-4 px-5 md:max-w-2xl lg:max-w-6xl lg:px-8">
          <button onClick={() => setQuit(true)} className="press -ml-2 grid h-10 w-10 shrink-0 place-items-center rounded-[10px] text-fg3" aria-label="Quit"><X className="h-5 w-5" strokeWidth={1.5} /></button>
          <Bar value={progress} h="h-1" />
          <span className="flex shrink-0 items-center gap-1 font-mono text-[12px] tabular-nums text-fg3">
            {S.run >= 2 && <><Flame className="h-3.5 w-3.5 text-streak" strokeWidth={1.75} />{S.run}<span className="mx-1 text-fg/20">·</span></>}{qNo}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-md px-5 pb-64 pt-4 md:max-w-2xl lg:grid lg:max-w-6xl lg:grid-cols-2 lg:items-start lg:gap-8 lg:px-8 lg:pb-16 lg:pt-8">
        <div className="space-y-4 lg:sticky lg:top-[72px]">
        <section className="card p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="label">{tag}</p>
            <button onClick={() => { snd('tap'); setSketch(true); }} className="btn-secondary !h-8 !w-auto !rounded-lg !px-3 !text-[13px] lg:!hidden"><PenLine className="h-4 w-4 text-fg3" strokeWidth={1.5} />Sketch</button>
          </div>
          <button onClick={() => up({ setupOpen: !S.setupOpen })} className="mt-2 flex items-center gap-1 text-[13px] text-fg2">
            <ChevronRight className={`h-4 w-4 text-fg3 transition-transform duration-150 ${S.setupOpen ? 'rotate-90' : ''}`} strokeWidth={1.5} />Setup
          </button>
          {S.setupOpen && <p className="rise mt-1 text-[14px] leading-5 text-fg2" style={{ animationDuration: '200ms' }}>{G.intro}</p>}
          <Rules G={G} className="mt-3" />
        </section>
        {/* on computers the sketch board sits beside the question */}
        {wide && (
          <section className="card hidden p-5 lg:block">
            <SketchBoard G={G} sk={S.sk} chip={S.chip} set={(patch) => up(patch)} snd={snd}
              onWin={() => { if (!P.ach.sketch) { setP({ ...P, ach: { ...P.ach, sketch: 1 } }); toast('New badge · Diagrammer'); } }} />
          </section>
        )}
        </div>

        <div>
        <div key={`${S.gameNo}-${S.ii}-${S.qi}`} className="rise">
          <p className="mt-6 text-[17px] font-medium leading-6 lg:mt-0 lg:text-[19px] lg:leading-7">{q.stem}</p>
          {!S.chk && (
            <div className="mt-3 flex h-8 items-center justify-between">
              <span className="text-[12px] text-fg3">Tap <Ban className="inline h-3.5 w-3.5 align-[-2px]" strokeWidth={1.5} /> to cross out a choice</span>
              <button onClick={hint} disabled={S.elim.length >= 2} className="press flex h-8 items-center gap-1.5 rounded-lg px-2 text-[13px] text-fg2 disabled:opacity-40">
                <Lightbulb className="h-4 w-4 text-fg3" strokeWidth={1.5} />Hint<span className="font-mono text-[12px] text-fg3">{2 - S.elim.length}</span>
              </button>
            </div>
          )}
          <div className="mt-3 space-y-2">
            {q.ch.map((c, i) => {
              const elim = S.elim.includes(i), struck = S.strike.includes(i) && !elim, sel = S.sel === i;
              let edge = 'rgb(var(--line) / 0.08)', bg = 'bg-card', key = 'bg-raised text-fg2';
              if (S.chk) {
                if (c.ok) { edge = 'rgb(var(--good))'; bg = 'bg-good/[0.06]'; key = 'bg-good text-white'; }
                else if (sel) { edge = 'rgb(var(--bad))'; bg = 'bg-bad/[0.05]'; key = 'bg-bad text-white'; }
              } else if (sel) { edge = 'rgb(var(--accent))'; bg = 'bg-raised'; key = 'bg-accent text-white'; }
              const dim = (S.chk && !c.ok && !sel) || elim;
              return (
                <div key={i} className={`rise flex gap-1 ${S.chk && sel && !c.ok ? 'nudge' : ''}`} style={{ animationDelay: `${40 + i * 40}ms` }}>
                  <button data-choice={i} disabled={S.chk || elim} onClick={() => { snd('tap'); up({ sel: i, strike: S.strike.filter((v) => v !== i) }); }}
                    className={`press flex min-h-[48px] flex-1 items-start gap-3 rounded-xl px-3 py-3 text-left ${bg} ${dim ? 'opacity-45' : ''}`}
                    style={{ boxShadow: `inset 0 0 0 ${sel || (S.chk && c.ok) ? 1.5 : 1}px ${edge}` }}>
                    <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-[6px] font-mono text-[12px] ${key}`}>{S.chk && c.ok ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} /> : 'ABCDE'[i]}</span>
                    <span className={`pt-0.5 text-[15px] leading-5 ${struck || elim ? 'text-fg3 line-through' : ''}`}>{c.s}</span>
                  </button>
                  {!S.chk && (
                    <button disabled={elim} aria-label={`Cross out ${'ABCDE'[i]}`} onClick={() => { snd('tap'); up({ strike: S.strike.includes(i) ? S.strike.filter((v) => v !== i) : [...S.strike, i], sel: S.sel === i ? -1 : S.sel }); }}
                      className={`press grid w-10 shrink-0 place-items-center rounded-xl ${struck ? 'text-bad' : 'text-fg3/60'}`}><Ban className="h-4 w-4" strokeWidth={1.5} /></button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      <div className="pb-safe bar-glass fixed inset-x-0 bottom-0 z-30 border-t border-fg/[0.08] lg:static lg:mt-6 lg:border-0 lg:bg-transparent lg:pb-0 lg:backdrop-blur-none">
          <div className="mx-auto max-w-md px-5 pb-4 pt-4 md:max-w-2xl lg:max-w-none lg:p-0">
            {S.chk && (
              <div className="rise mb-4 max-h-[36vh] overflow-y-auto" style={{ animationDuration: '220ms' }}>
                <p className={`flex items-center gap-2 text-[17px] font-medium ${ok ? 'text-good' : 'text-bad'}`}>
                  {ok ? <Check className="h-5 w-5" strokeWidth={2} /> : <X className="h-5 w-5" strokeWidth={2} />}
                  {ok ? S.praise : `The answer is (${'ABCDE'[ri]})`}
                </p>
                <div className="mt-2 space-y-1.5 text-[14px] leading-5 text-fg2">
                  {!ok && <p><span className="text-fg">Your choice ·</span> {q.ch[S.sel].why}</p>}
                  <p>{!ok && <span className="text-fg">Why ({'ABCDE'[ri]}) · </span>}{q.ch[ri].why}</p>
                </div>
              </div>
            )}
            {S.chk
              ? <button className="btn-primary" onClick={next}>{last ? (mode === 'endless' ? 'Next game' : 'Finish') : 'Continue'}</button>
              : <button className="btn-primary" disabled={S.sel < 0} onClick={check}>Check</button>}
          </div>
        </div>
        </div>
      </div>

      <Sheet open={sketch} onClose={() => setSketch(false)} label="Sketch board">
        <SketchBoard G={G} sk={S.sk} chip={S.chip} set={(patch) => up(patch)} snd={snd}
          onWin={() => { if (!P.ach.sketch) { setP({ ...P, ach: { ...P.ach, sketch: 1 } }); toast('New badge · Diagrammer'); } }} />
        <div className="mt-6 pt-5" style={{ borderTop: '1px solid rgb(var(--line) / 0.08)' }}><p className="label">Rules</p><Rules G={G} className="mt-2" /></div>
        <button className="btn-secondary mt-5" onClick={() => setSketch(false)}>Done</button>
      </Sheet>

      <Sheet open={quit} onClose={() => setQuit(false)} label="Leave session">
        {(() => { const keep = mode !== 'daily' && S.res.length > 0; return (<>
          <h2 className="text-[20px] font-medium">{keep ? 'End this session?' : 'Leave this game?'}</h2>
          <p className="mt-1.5 text-[15px] text-fg2">{keep ? `You've answered ${S.res.length} question${S.res.length > 1 ? 's' : ''}. Your XP is saved when you end.` : 'Progress on this game won’t be saved.'}</p>
          <div className="mt-6 grid gap-2">
            <button className="btn-primary" onClick={() => setQuit(false)}>Keep going</button>
            <button className="btn-secondary" onClick={() => { setQuit(false); keep ? finish() : exit(); }}>{keep ? 'End and save' : 'Leave'}</button>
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
        <li key={i} className="flex gap-3 text-[15px] leading-5">
          <span className="keycap mt-px">{i + 1}</span>
          <span>{r.s}</span>
        </li>
      ))}
    </ol>
  );
}
