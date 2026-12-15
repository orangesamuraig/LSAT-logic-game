import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Zap, Gamepad2, Target } from 'lucide-react';
import { Ring, Bar, Icon, Segmented, Toggle, Sheet, Ticker, PixelBand } from './ui.jsx';
import { level, curStreak, dayOff, ymd, CATS, BADGES, defaults } from '../lib/store.js';

export default function Progress({ P, setP, toast }) {
  const [reset, setReset] = useState(false);
  const l = level(P.xp), acc = P.ans ? Math.round((100 * P.cor) / P.ans) : 0;
  const days = Array.from({ length: 7 }, (_, i) => { const d = dayOff(i - 6); return { l: 'SMTWTFS'[d.getDay()], v: P.hist[ymd(d)] || 0, now: i === 6 }; });
  const mx = Math.max(P.goal, ...days.map((d) => d.v));

  return (
    <div className="space-y-4 pb-28 pt-2">
      <h1 className="pt-1 text-[34px] font-bold tracking-tight"><span className="text-grad">Progress</span></h1>

      <section className="card relative overflow-hidden p-5">
        <div className="tex-contour pointer-events-none absolute inset-0 opacity-90" />
        <div className="relative flex items-center gap-5">
        <Ring value={l.into / l.need} size={92} stroke={9}><div className="text-center leading-none"><div className="text-3xl font-bold tabular-nums">{l.L}</div><div className="mt-0.5 text-[10px] text-zinc-500">level</div></div></Ring>
        <div className="min-w-0 flex-1">
          <p className="label">Rank</p>
          <p className="text-xl font-bold tracking-tight">{l.rank}</p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{l.need - l.into} XP to level {l.L + 1}</p>
        </div>
        </div>
        <PixelBand className="relative mt-5" />
      </section>

      <div className="grid grid-cols-2 gap-3">
        {[[Flame, curStreak(P), 'Day streak', 'from-amber-400 to-orange-500', ''], [Zap, P.xp, 'Total XP', 'from-indigo-500 to-violet-600', ''], [Gamepad2, P.games, 'Games played', 'from-sky-400 to-cyan-500', ''], [Target, acc, 'Accuracy', 'from-emerald-500 to-teal-400', '%']].map(([I, v, t, g, suf], i) => (
          <motion.div key={t} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }} className="card flex items-center gap-3 p-4"><span className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${g} text-white shadow-lg`}><I className="h-[18px] w-[18px]" /></span><div><div className="text-xl font-bold tracking-tight">{t === 'Accuracy' && !P.ans ? '—' : <Ticker value={v} suffix={suf} />}</div><div className="label">{t}</div></div></motion.div>
        ))}
      </div>

      <section className="card p-5">
        <div className="flex items-baseline justify-between"><h2 className="text-[15px] font-semibold">This week</h2><span className="label">XP per day</span></div>
        <div className="mt-4 grid h-36 grid-cols-7 items-end gap-2">
          {days.map((d, i) => (
            <div key={i} className="flex h-full flex-col items-center justify-end gap-1.5">
              <span className="text-[10px] font-medium tabular-nums text-zinc-400">{d.v || ''}</span>
              <motion.div className={`w-full max-w-[28px] rounded-md ${d.now ? 'bg-gradient-to-t from-indigo-600 to-fuchsia-400 shadow-[0_0_16px_rgba(168,85,247,.6)]' : 'bg-gradient-to-t from-indigo-500/40 to-violet-400/40'}`}
                initial={{ height: 0 }} animate={{ height: `${Math.max(4, (100 * d.v) / mx)}%` }} transition={{ duration: 0.6, delay: i * 0.03, ease: [0.2, 0.8, 0.2, 1] }} />
              <span className={`text-[11px] font-medium ${d.now ? 'text-zinc-900 dark:text-white' : 'text-zinc-400'}`}>{d.l}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="card p-5">
        <h2 className="text-[15px] font-semibold">Accuracy by question type</h2>
        <div className="mt-4 space-y-3">
          {Object.entries(CATS).map(([k, n]) => {
            const [c, t] = P.cat[k] || [0, 0], pc = t ? c / t : 0;
            return (
              <div key={k}>
                <div className="mb-1.5 flex justify-between text-[13px]"><span>{n}</span><span className="tabular-nums text-zinc-500">{t ? `${Math.round(pc * 100)}% · ${t}` : '—'}</span></div>
                <Bar value={pc} className="bg-gradient-to-r from-emerald-500 to-teal-300" />
              </div>
            );
          })}
        </div>
      </section>

      <section className="card p-5">
        <div className="flex items-baseline justify-between"><h2 className="text-[15px] font-semibold">Badges</h2><span className="label tabular-nums">{BADGES.filter((b) => P.ach[b[0]]).length} of {BADGES.length}</span></div>
        <div className="mt-4 grid grid-cols-3 gap-x-2 gap-y-5">
          {BADGES.map(([id, n, d, ic]) => {
            const on = !!P.ach[id];
            return (
              <div key={id} className="text-center">
                <span className={`mx-auto grid h-12 w-12 place-items-center rounded-full ${on ? 'bg-gradient-to-br from-amber-300 to-orange-500 text-white shadow-[0_0_18px_rgba(245,158,11,.55)]' : 'bg-zinc-900/5 text-zinc-300 dark:bg-white/[0.06] dark:text-zinc-600'}`}><Icon name={ic} className="h-5 w-5" /></span>
                <p className={`mt-2 text-[12px] font-semibold leading-tight ${on ? '' : 'text-zinc-400'}`}>{n}</p>
                <p className="mt-0.5 text-[11px] leading-tight text-zinc-400">{d}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="card divide-y divide-zinc-900/5 px-5 dark:divide-white/10">
        <div className="flex items-center justify-between gap-4 py-4"><span className="text-[15px]">Theme</span><Segmented className="w-52" options={[['dark', 'Dark'], ['light', 'Light'], ['system', 'Auto']]} value={P.theme || 'dark'} onChange={(v) => setP({ ...P, theme: v })} /></div>
        <div className="flex items-center justify-between py-4"><span className="text-[15px]">Sound effects</span><Toggle on={P.sound} onChange={(v) => setP({ ...P, sound: v })} label="Sound effects" /></div>
        <div className="flex items-center justify-between gap-4 py-4"><span className="text-[15px]">Daily XP goal</span><Segmented className="w-44" options={[[20, '20'], [30, '30'], [50, '50']]} value={P.goal} onChange={(v) => setP({ ...P, goal: v })} /></div>
        <div className="py-3"><button className="h-10 text-[15px] font-medium text-rose-600 dark:text-rose-400" onClick={() => setReset(true)}>Reset all progress</button></div>
      </section>

      <Sheet open={reset} onClose={() => setReset(false)} label="Reset progress">
        <h2 className="text-xl font-semibold tracking-tight">Reset all progress?</h2>
        <p className="mt-1.5 text-[15px] text-zinc-500 dark:text-zinc-400">XP, streaks, badges, stats and your mistake list go back to zero. This can’t be undone.</p>
        <div className="mt-6 grid gap-2.5">
          <button className="btn-primary" onClick={() => setReset(false)}>Keep my progress</button>
          <button className="btn-bad" onClick={() => { setP({ ...defaults(), sound: P.sound, theme: P.theme }); setReset(false); toast('Progress reset'); }}>Reset everything</button>
        </div>
      </Sheet>
    </div>
  );
}
