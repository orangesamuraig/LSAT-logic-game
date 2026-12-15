import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Flame, Lightbulb, RotateCcw, Infinity as Inf, Check } from 'lucide-react';
import { Ring, Segmented } from './ui.jsx';
import { curStreak, todayXP, today, dayOff, ymd, hash, TIPS } from '../lib/store.js';

const rise = (i) => ({ initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.3, delay: i * 0.04, ease: [0.2, 0.8, 0.2, 1] } });

export default function Home({ P, setP, start }) {
  const now = new Date(), h = now.getHours();
  const greet = h < 5 ? 'Still up' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  const tx = todayXP(P), pct = tx / P.goal, done = P.daily === today(), st = curStreak(P);
  const tip = TIPS[(hash(today()) >>> 3) % TIPS.length];
  const week = Array.from({ length: 7 }, (_, i) => { const d = dayOff(i - 6); return { l: 'SMTWTFS'[d.getDay()], on: !!P.hist[ymd(d)], now: i === 6 }; });
  const acc = P.ans ? Math.round((100 * P.cor) / P.ans) + '%' : '—';

  return (
    <div className="space-y-4 pb-28">
      <motion.div {...rise(0)} className="pt-2">
        <p className="label">{now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</p>
        <h1 className="mt-1 text-[28px] font-semibold tracking-tight">{greet}.</h1>
      </motion.div>

      <motion.section {...rise(1)} className="card flex items-center gap-4 p-4">
        <Ring value={pct} size={68} stroke={7} className={pct >= 1 ? 'text-emerald-500' : 'text-indigo-600'}>
          <div className="text-center leading-none"><div className="text-[15px] font-semibold tabular-nums">{tx}</div><div className="mt-0.5 text-[10px] text-zinc-500">/{P.goal} XP</div></div>
        </Ring>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-semibold">{pct >= 1 ? 'Daily goal met' : 'Daily goal'}</h2>
            <span className="flex items-center gap-1 text-[13px] font-semibold text-amber-600 dark:text-amber-400"><Flame className="h-4 w-4" />{st} day{st === 1 ? '' : 's'}</span>
          </div>
          <div className="mt-3 grid grid-cols-7 gap-1">
            {week.map((d, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <span className={`grid h-6 w-6 place-items-center rounded-full ${d.on ? 'bg-amber-400 text-white dark:bg-amber-500' : 'bg-zinc-100 dark:bg-zinc-800'} ${d.now ? 'ring-2 ring-zinc-900/80 ring-offset-2 ring-offset-white dark:ring-white/80 dark:ring-offset-zinc-900' : ''}`}>
                  {d.on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                </span>
                <span className="text-[10px] font-medium text-zinc-400">{d.l}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.button {...rise(2)} onClick={() => start({ mode: 'daily', kind: 'mix', diff: 1, seed: hash('daily-' + today()) })}
        className="relative block w-full overflow-hidden rounded-2xl bg-zinc-900 p-5 text-left text-white shadow-lift transition active:scale-[.99] dark:bg-zinc-800">
        <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-indigo-500/30 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-20 left-10 h-40 w-40 rounded-full bg-amber-400/20 blur-2xl" />
        <div className="relative flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-zinc-400">Daily puzzle · {now.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight">{done ? 'Solved today' : "Today's game"}</h3>
            <p className="mt-1 text-sm text-zinc-400">{done ? 'Replay any time, without the bonus.' : 'Medium · same game for everyone today · 2× XP'}</p>
          </div>
          <div className="text-right">
            <div className="text-5xl font-semibold leading-none tracking-tighter tabular-nums">{now.getDate()}</div>
          </div>
        </div>
        <div className="relative mt-5 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-zinc-900">
          {done ? 'Replay' : 'Start'} <ArrowRight className="h-4 w-4" />
        </div>
      </motion.button>

      <motion.section {...rise(3)} className="card p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2"><Inf className="h-5 w-5 text-indigo-600 dark:text-indigo-400" /><h3 className="text-lg font-semibold tracking-tight">Endless</h3></div>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Fresh ordering, grouping and assignment games until you stop.</p>
          </div>
        </div>
        <Segmented className="mt-4" options={[[0, 'Easy'], [1, 'Medium'], [2, 'Hard']]} value={P.ediff} onChange={(v) => setP({ ...P, ediff: v })} />
        <button className="btn-accent mt-3" onClick={() => start({ mode: 'endless', kind: 'mix', diff: P.ediff })}>Start endless <ArrowRight className="h-4 w-4" /></button>
      </motion.section>

      {P.mist.length > 0 && (
        <motion.button {...rise(4)} onClick={() => start({ mode: 'review' })} className="card flex w-full items-center gap-4 p-4 text-left transition active:scale-[.99]">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400"><RotateCcw className="h-5 w-5" /></span>
          <div className="flex-1"><div className="text-[15px] font-semibold">Review mistakes</div><div className="text-sm text-zinc-500 dark:text-zinc-400">Replay questions you missed</div></div>
          <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-white">{P.mist.length}</span>
        </motion.button>
      )}

      <motion.section {...rise(5)} className="card p-4">
        <div className="flex gap-3">
          <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
          <div><p className="label">Strategy note</p><p className="mt-1 text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">{tip}</p></div>
        </div>
      </motion.section>

      <motion.div {...rise(6)} className="grid grid-cols-3 gap-3">
        {[[P.games, 'Games'], [acc, 'Accuracy'], [P.best, 'Best run']].map(([v, l]) => (
          <div key={l} className="card p-3 text-center"><div className="text-xl font-semibold tabular-nums tracking-tight">{v}</div><div className="label mt-0.5">{l}</div></div>
        ))}
      </motion.div>
    </div>
  );
}
