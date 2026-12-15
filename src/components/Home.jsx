import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Flame, Lightbulb, RotateCcw, Infinity as Inf, Check, Sparkles, Target, Trophy, Gamepad2 } from 'lucide-react';
import { Ring, Segmented, Tilt, FloatTiles, Ticker } from './ui.jsx';
import { curStreak, todayXP, today, dayOff, ymd, hash, TIPS } from '../lib/store.js';

const rise = (i) => ({ initial: { opacity: 0, y: 16, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { type: 'spring', stiffness: 260, damping: 24, delay: i * 0.06 } });

export default function Home({ P, setP, start }) {
  const now = new Date(), h = now.getHours();
  const greet = h < 5 ? 'Still up' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  const tx = todayXP(P), pct = tx / P.goal, done = P.daily === today(), st = curStreak(P);
  const tip = TIPS[(hash(today()) >>> 3) % TIPS.length];
  const week = Array.from({ length: 7 }, (_, i) => { const d = dayOff(i - 6); return { l: 'SMTWTFS'[d.getDay()], on: !!P.hist[ymd(d)], now: i === 6 }; });
  const acc = P.ans ? Math.round((100 * P.cor) / P.ans) : 0;

  return (
    <div className="space-y-4 pb-32">
      <motion.div {...rise(0)} className="pt-3">
        <p className="label">{now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</p>
        <h1 className="mt-1 text-[34px] font-bold leading-tight tracking-tight"><span className="text-grad">{greet}.</span></h1>
        <p className="mt-1 text-[15px] text-zinc-500 dark:text-zinc-400">{pct >= 1 ? 'Goal met. Everything else is a bonus.' : `${Math.max(0, P.goal - tx)} XP to today's goal.`}</p>
      </motion.div>

      <motion.section {...rise(1)} className="card flex items-center gap-4 p-4">
        <Ring value={pct} size={74} stroke={8} colors={pct >= 1 ? ['#10b981', '#34d399', '#a7f3d0'] : ['#6366f1', '#a855f7', '#22d3ee']}>
          <div className="text-center leading-none"><Ticker value={tx} className="text-[17px] font-bold" /><div className="mt-0.5 text-[10px] text-zinc-500">/{P.goal} XP</div></div>
        </Ring>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-semibold">{pct >= 1 ? 'Daily goal met' : 'Daily goal'}</h2>
            <motion.span animate={st ? { scale: [1, 1.12, 1] } : {}} transition={{ duration: 1.6, repeat: Infinity }} className="flex items-center gap-1 text-[13px] font-semibold text-amber-500"><Flame className="h-4 w-4 drop-shadow-[0_0_6px_rgba(245,158,11,.8)]" />{st} day{st === 1 ? '' : 's'}</motion.span>
          </div>
          <div className="mt-3 grid grid-cols-7 gap-1">
            {week.map((d, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.04 }} className="flex flex-col items-center gap-1">
                <span className={`grid h-6 w-6 place-items-center rounded-full ${d.on ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-[0_0_10px_rgba(245,158,11,.6)]' : 'bg-zinc-900/5 dark:bg-white/10'} ${d.now ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-white dark:ring-offset-[#0d0d14]' : ''}`}>
                  {d.on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                </span>
                <span className="text-[10px] font-medium text-zinc-400">{d.l}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.div {...rise(2)}>
        <Tilt className="glow-border relative rounded-3xl">
          <button onClick={() => start({ mode: 'daily', kind: 'mix', diff: 1, seed: hash('daily-' + today()) })}
            className="relative block w-full overflow-hidden rounded-3xl bg-[#0c0c16] p-5 text-left text-white">
            <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,.55),transparent_65%)]" />
            <div className="pointer-events-none absolute -bottom-24 -left-10 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,.35),transparent_65%)]" />
            <div className="pointer-events-none absolute inset-0 tex-fluted opacity-80" />
            <div className="relative flex items-start justify-between">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-medium text-indigo-200"><Sparkles className="h-3.5 w-3.5" />Daily puzzle · {now.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</p>
                <h3 className="mt-1.5 text-2xl font-bold tracking-tight">{done ? 'Solved today' : "Today's game"}</h3>
                <p className="mt-1 max-w-[16rem] text-sm text-zinc-400">{done ? 'Replay any time, without the bonus.' : 'Medium · the same game for everyone today · 2× XP'}</p>
              </div>
              <div className="bg-gradient-to-b from-white to-white/30 bg-clip-text text-6xl font-bold leading-none tracking-tighter text-transparent tabular-nums">{now.getDate()}</div>
            </div>
            <div className="relative mt-6 flex items-center justify-between">
              <span className="shine relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-zinc-900 shadow-[0_8px_24px_-6px_rgba(255,255,255,.5)]">{done ? 'Replay' : 'Start'} <ArrowRight className="h-4 w-4" /></span>
              {done && <span className="flex items-center gap-1 rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/30"><Check className="h-3.5 w-3.5" />Solved</span>}
            </div>
          </button>
        </Tilt>
      </motion.div>

      <motion.section {...rise(3)} className="card relative overflow-hidden p-5">
        <div className="pointer-events-none absolute -right-20 -top-24 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,.25),transparent_65%)]" />
        <div className="tex-dither pointer-events-none absolute right-0 top-0 h-32 w-48 text-violet-500/35" />
        <FloatTiles letters="KLMN" className="absolute right-4 top-4 scale-[.85] opacity-90" />
        <div className="relative">
          <div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-[0_6px_16px_-4px_rgba(99,102,241,.7)]"><Inf className="h-[18px] w-[18px]" /></span><h3 className="text-lg font-bold tracking-tight">Endless</h3></div>
          <p className="mt-2 max-w-[13rem] text-sm text-zinc-500 dark:text-zinc-400">Ordering, grouping and assignment games, back to back.</p>
          <Segmented className="mt-4" options={[[0, 'Easy'], [1, 'Medium'], [2, 'Hard']]} value={P.ediff} onChange={(v) => setP({ ...P, ediff: v })} />
          <button className="btn-accent mt-3" onClick={() => start({ mode: 'endless', kind: 'mix', diff: P.ediff })}>Start endless <ArrowRight className="h-4 w-4" /></button>
        </div>
      </motion.section>

      {P.mist.length > 0 && (
        <motion.button {...rise(4)} whileTap={{ scale: 0.98 }} onClick={() => start({ mode: 'review' })} className="card relative flex w-full items-center gap-4 overflow-hidden p-4 text-left">
          <span className="tex-halftone pointer-events-none absolute inset-y-0 right-0 w-44 text-rose-500/35" />
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 text-white shadow-[0_8px_20px_-6px_rgba(244,63,94,.7)]"><RotateCcw className="h-5 w-5" /></span>
          <div className="flex-1"><div className="text-[15px] font-semibold">Review mistakes</div><div className="text-sm text-zinc-500 dark:text-zinc-400">Replay questions you missed</div></div>
          <motion.span animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.8, repeat: Infinity }} className="rounded-full bg-rose-500 px-2.5 py-0.5 text-xs font-bold tabular-nums text-white shadow-[0_0_12px_rgba(244,63,94,.7)]">{P.mist.length}</motion.span>
        </motion.button>
      )}

      <motion.section {...rise(5)} className="card relative overflow-hidden p-4">
        <div className="tex-stipple pointer-events-none absolute inset-0 text-amber-500/25" />
        <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-amber-400 to-orange-500" />
        <div className="relative flex gap-3 pl-1">
          <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,.7)]" />
          <div><p className="label">Strategy note</p><p className="mt-1 text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">{tip}</p></div>
        </div>
      </motion.section>

      <motion.div {...rise(6)} className="grid grid-cols-3 gap-3">
        {[[Gamepad2, P.games, '', 'Games', 'from-indigo-500 to-violet-500'], [Target, acc, P.ans ? '%' : '', 'Accuracy', 'from-emerald-500 to-teal-400'], [Trophy, P.best, '', 'Best run', 'from-amber-400 to-orange-500']].map(([I, v, suf, l, g]) => (
          <div key={l} className="card p-3 text-center">
            <span className={`mx-auto grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br ${g} text-white`}><I className="h-4 w-4" /></span>
            <div className="mt-2 text-xl font-bold tracking-tight">{l === 'Accuracy' && !P.ans ? '—' : <Ticker value={v} suffix={suf} />}</div>
            <div className="label mt-0.5">{l}</div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
