import React, { useEffect, useState } from 'react';
import { ChevronRight, RotateCcw } from 'lucide-react';
import { Segmented, Bar, Tile } from './ui.jsx';
import { curStreak, todayXP, today, dayOff, ymd, hash, TIPS } from '../lib/store.js';
import { loadGame } from '../lib/game.js';

const DIFF = ['Easy', 'Medium', 'Hard'];
let dailyCache = null;
function useDaily() {
  const key = today();
  const [d, setD] = useState(dailyCache?.key === key ? dailyCache : null);
  useEffect(() => {
    if (d) return;
    const t = setTimeout(() => { const { G } = loadGame('mix', 1, hash('daily-' + key)); dailyCache = { key, G }; setD(dailyCache); }, 60);
    return () => clearTimeout(t);
  }, [key]);
  return d?.G;
}
const delay = (i) => ({ style: { animationDelay: `${i * 50}ms` } });

export default function Home({ P, setP, start }) {
  const now = new Date();
  const tx = todayXP(P), done = P.daily === today(), st = curStreak(P);
  const tip = TIPS[(hash(today()) >>> 3) % TIPS.length];
  const week = Array.from({ length: 7 }, (_, i) => { const d = dayOff(i - 6); return { l: 'SMTWTFS'[d.getDay()], on: !!P.hist[ymd(d)], now: i === 6 }; });
  const acc = P.ans ? `${Math.round((100 * P.cor) / P.ans)}%` : '–';
  const G = useDaily();

  return (
    <div className="page pb-28 pt-6 md:pt-10">
      <div className="page-head rise !mb-5 md:!mb-6" {...delay(0)}>
        <h1 className="font-serif text-[32px] leading-[1.15] md:text-[40px]">{now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</h1>
        <p className="mt-1 text-[15px] text-fg2">{tx >= P.goal ? `Daily goal met, ${tx} XP today` : `${tx} of ${P.goal} XP today`}</p>
      </div>

      {/* moment: today's game on graph paper */}
      <section className="rise card overflow-hidden" {...delay(1)}>
        <div className="flex items-baseline justify-between px-5 pt-5">
          <h2 className="text-[17px] font-medium">Daily puzzle</h2>
          <span className="text-[13px] text-fg3">{done ? 'Solved today' : '2× XP'}</span>
        </div>
        <p className="px-5 pt-1 text-[13px] text-fg2">{G ? `${DIFF[1]} · ${G.label.toLowerCase().replace(' game', '')} · ${G.E.length} items, ${G.R.length} rules` : 'Medium'}</p>
        <div className="graph mx-5 mt-4 rounded-xl px-4 py-5" style={{ border: '1px solid rgb(var(--line) / 0.08)' }}>
          <div className="flex min-h-[40px] flex-wrap gap-2">
            {G ? G.E.map((e, i) => <Tile key={i} ch={e[0]} className="h-10 w-10 text-[17px]" />) : Array.from({ length: 6 }, (_, i) => <span key={i} className="h-10 w-10 rounded-md bg-fg/[0.06]" />)}
          </div>
          <p className="mt-4 min-h-[20px] text-[14px] leading-5 text-fg2">{G ? G.R[0].s : ''}</p>
        </div>
        <div className="p-5">
          <button className="btn-primary" onClick={() => start({ mode: 'daily', kind: 'mix', diff: 1, seed: hash('daily-' + today()) })}>{done ? 'Replay' : 'Start'}</button>
        </div>
      </section>

      <section className="rise card p-5" {...delay(2)}>
        <div className="flex items-baseline justify-between">
          <h2 className="text-[15px] font-medium">Daily goal</h2>
          <span className="font-mono text-[12px] tabular-nums text-fg3">{tx} / {P.goal} XP</span>
        </div>
        <Bar value={tx / P.goal} className={tx >= P.goal ? 'bg-good' : 'bg-accent'} h="h-1.5 mt-3" />
        <div className="mt-4 flex items-end justify-between">
          <div className="flex gap-1.5">
            {week.map((d, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <span className={`h-5 w-5 rounded-[5px] ${d.on ? 'bg-fg' : 'bg-fg/[0.07]'}`} style={d.now && !d.on ? { boxShadow: 'inset 0 0 0 1.5px rgb(var(--fg) / 0.35)' } : undefined} />
                <span className={`text-[11px] ${d.now ? 'text-fg' : 'text-fg3'}`}>{d.l}</span>
              </div>
            ))}
          </div>
          <span className="text-[13px] text-fg2">{st ? `${st}-day streak` : 'No streak yet'}</span>
        </div>
      </section>

      <section className="rise card p-5" {...delay(3)}>
        <h2 className="text-[17px] font-medium">Endless</h2>
        <p className="mt-1 text-[14px] text-fg2">Ordering, grouping and assignment games, one after another</p>
        <Segmented className="mt-4" options={[[0, 'Easy'], [1, 'Medium'], [2, 'Hard']]} value={P.ediff} onChange={(v) => setP({ ...P, ediff: v })} />
        <button className="btn-secondary mt-3" onClick={() => start({ mode: 'endless', kind: 'mix', diff: P.ediff })}>Start endless</button>
      </section>

      {P.mist.length > 0 && (
        <button className="rise card press flex w-full items-center gap-3 px-5 py-4 text-left" {...delay(4)} onClick={() => start({ mode: 'review' })}>
          <RotateCcw className="h-[18px] w-[18px] text-fg3" strokeWidth={1.5} />
          <span className="flex-1 text-[15px]">Review mistakes</span>
          <span className="font-mono text-[12px] tabular-nums text-fg3">{P.mist.length}</span>
          <ChevronRight className="h-4 w-4 text-fg3" strokeWidth={1.5} />
        </button>
      )}

      <section className="rise card p-5" {...delay(5)}>
        <p className="label">Strategy note</p>
        <p className="mt-1.5 text-[15px] leading-[22px] text-fg">{tip}</p>
      </section>

      <section className="rise card grid grid-cols-3" {...delay(6)}>
        {[[P.games, 'Games'], [acc, 'Accuracy'], [P.best, 'Best run']].map(([v, l], i) => (
          <div key={l} className="px-4 py-4" style={i ? { borderLeft: '1px solid rgb(var(--line) / 0.08)' } : undefined}>
            <div className="text-[22px] font-medium tabular-nums leading-none">{v}</div>
            <div className="label mt-1.5">{l}</div>
          </div>
        ))}
      </section>
    </div>
  );
}
