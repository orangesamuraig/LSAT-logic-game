import React, { useState } from 'react';
import { Bar, Icon, Segmented, Toggle, Sheet } from './ui.jsx';
import { level, curStreak, dayOff, ymd, CATS, BADGES, defaults } from '../lib/store.js';

const hair = { borderTop: '1px solid rgb(var(--line) / 0.08)' };

export default function Progress({ P, setP, toast }) {
  const [reset, setReset] = useState(false);
  const l = level(P.xp), acc = P.ans ? `${Math.round((100 * P.cor) / P.ans)}%` : '–';
  const days = Array.from({ length: 7 }, (_, i) => { const d = dayOff(i - 6); return { l: 'SMTWTFS'[d.getDay()], v: P.hist[ymd(d)] || 0, now: i === 6 }; });
  const week = days.reduce((a, d) => a + d.v, 0);
  const mx = Math.max(P.goal, ...days.map((d) => d.v));
  const cats = Object.entries(CATS).map(([k, n]) => { const [c, t] = P.cat[k] || [0, 0]; return { k, n, t, pc: t ? c / t : 0 }; });
  const earned = BADGES.filter((b) => P.ach[b[0]]).length;

  return (
    <div className="page pb-28 pt-6 md:pt-10">
      <h1 className="page-head rise !mb-5 font-serif text-[32px] leading-[1.15] md:!mb-6 md:text-[40px]">Progress</h1>

      <section className="rise card p-5" style={{ animationDelay: '50ms' }}>
        <div className="flex items-baseline justify-between">
          <div>
            <p className="label">Level</p>
            <p className="mt-1 text-[32px] font-medium leading-none tabular-nums">{l.L}</p>
          </div>
          <div className="text-right">
            <p className="text-[15px]">{l.rank}</p>
            <p className="mt-1 font-mono text-[12px] tabular-nums text-fg3">{l.into} / {l.need} XP</p>
          </div>
        </div>
        <Bar value={l.into / l.need} h="h-1.5 mt-4" />
      </section>

      <section className="rise card grid grid-cols-2" style={{ animationDelay: '100ms' }}>
        {[[curStreak(P), 'Day streak'], [P.xp, 'Total XP'], [P.games, 'Games played'], [acc, 'Accuracy']].map(([v, t], i) => (
          <div key={t} className="px-5 py-4" style={{ ...(i % 2 ? { borderLeft: '1px solid rgb(var(--line) / 0.08)' } : {}), ...(i > 1 ? hair : {}) }}>
            <div className="text-[28px] font-medium leading-none tabular-nums">{v}</div>
            <div className="label mt-1.5">{t}</div>
          </div>
        ))}
      </section>

      {/* main chart: XP per day, today in the accent */}
      <section className="rise card p-5" style={{ animationDelay: '150ms' }}>
        <div className="flex items-baseline justify-between">
          <h2 className="text-[15px] font-medium">This week</h2>
          <span className="font-mono text-[12px] tabular-nums text-fg3">{week} XP</span>
        </div>
        <div className="relative mt-5 h-40">
          {[0, 0.5, 1].map((g) => <div key={g} className="absolute inset-x-0 border-t border-dashed border-fg/10" style={{ bottom: `${g * 100}%` }} />)}
          <div className="absolute inset-x-0 border-t border-fg/25" style={{ bottom: `${(P.goal / mx) * 100}%` }}>
            <span className="absolute -top-4 right-0 font-mono text-[11px] text-fg3">goal {P.goal}</span>
          </div>
          <div className="relative grid h-full grid-cols-7 items-end gap-3">
            {days.map((d, i) => (
              <div key={i} className="flex h-full flex-col justify-end">
                <div className={`w-full rounded-t-[4px] ${d.now ? 'bg-accent' : 'bg-fg/20'}`} style={{ height: `${Math.max(2, (100 * d.v) / mx)}%`, transformOrigin: 'bottom', animation: `grow 400ms ${i * 40}ms cubic-bezier(0.22,1,0.36,1) both` }} />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-2 grid grid-cols-7 gap-3 text-center font-mono text-[11px] text-fg3">
          {days.map((d, i) => <span key={i} className={d.now ? 'text-fg' : ''}>{d.l}</span>)}
        </div>
      </section>

      {/* ranked list with thin bars */}
      <section className="rise card p-5" style={{ animationDelay: '200ms' }}>
        <h2 className="text-[15px] font-medium">Accuracy by question type</h2>
        <div className="mt-4 space-y-3">
          {cats.map((c) => (
            <div key={c.k}>
              <div className="mb-1.5 flex justify-between text-[13px]"><span className="text-fg2">{c.n}</span><span className="font-mono text-[12px] tabular-nums text-fg3">{c.t ? `${Math.round(c.pc * 100)}% of ${c.t}` : '–'}</span></div>
              <Bar value={c.pc} className="bg-fg/45" h="h-1" />
            </div>
          ))}
        </div>
      </section>

      <section className="rise card p-5" style={{ animationDelay: '250ms' }}>
        <div className="flex items-baseline justify-between"><h2 className="text-[15px] font-medium">Badges</h2><span className="font-mono text-[12px] tabular-nums text-fg3">{earned} of {BADGES.length}</span></div>
        <div className="mt-4 grid grid-cols-3 gap-x-3 gap-y-5">
          {BADGES.map(([id, n, d, ic]) => {
            const on = !!P.ach[id];
            return (
              <div key={id}>
                <span className={on ? 'tile h-10 w-10' : 'grid h-10 w-10 place-items-center rounded-md border border-dashed border-fg/20 text-fg3'}>
                  <Icon name={ic} className={`h-[18px] w-[18px] ${on ? 'text-accent-ink' : ''}`} strokeWidth={1.5} />
                </span>
                <p className={`mt-2 text-[13px] leading-4 ${on ? 'text-fg' : 'text-fg3'}`}>{n}</p>
                <p className="mt-0.5 text-[12px] leading-4 text-fg3">{d}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rise card px-5" style={{ animationDelay: '300ms' }}>
        <div className="flex h-14 items-center justify-between gap-4"><span className="text-[15px]">Theme</span><Segmented className="w-48" options={[['light', 'Light'], ['dark', 'Dark'], ['system', 'Auto']]} value={P.theme || 'system'} onChange={(v) => setP({ ...P, theme: v })} /></div>
        <div className="flex h-14 items-center justify-between" style={hair}><span className="text-[15px]">Sound effects</span><Toggle on={P.sound} onChange={(v) => setP({ ...P, sound: v })} label="Sound effects" /></div>
        <div className="flex h-14 items-center justify-between gap-4" style={hair}><span className="text-[15px]">Daily XP goal</span><Segmented className="w-40" options={[[20, '20'], [30, '30'], [50, '50']]} value={P.goal} onChange={(v) => setP({ ...P, goal: v })} /></div>
        <div className="flex h-14 items-center" style={hair}><button className="text-[15px] text-bad" onClick={() => setReset(true)}>Reset all progress</button></div>
      </section>

      <Sheet open={reset} onClose={() => setReset(false)} label="Reset progress">
        <h2 className="text-[20px] font-medium">Reset all progress?</h2>
        <p className="mt-1.5 text-[15px] text-fg2">XP, streaks, badges, stats and your mistake list go back to zero. This can’t be undone.</p>
        <div className="mt-6 grid gap-2">
          <button className="btn-primary" onClick={() => setReset(false)}>Keep my progress</button>
          <button className="btn-secondary !text-bad" onClick={() => { setP({ ...defaults(), sound: P.sound, theme: P.theme }); setReset(false); toast('Progress reset'); }}>Reset everything</button>
        </div>
      </Sheet>
    </div>
  );
}
