import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { checkSketch, freshBoard, range } from '../lib/game.js';
import { cap } from '../lib/engine.js';

const Tile = ({ ch, on, dim, onClick, label }) => (
  <motion.button layout onClick={onClick} aria-label={label} whileTap={{ scale: 0.92 }}
    className={`grid h-11 min-w-[44px] place-items-center rounded-lg px-2 text-base font-semibold transition
      ${on ? 'bg-indigo-600 text-white shadow-lift' : 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'} ${dim ? 'opacity-25' : ''}`}>
    {ch}
  </motion.button>
);

export default function SketchBoard({ G, sk, chip, set, snd, onWin }) {
  const [msg, setMsg] = useState(null);
  const ini = (i) => G.E[i][0];
  const tap = () => snd('tap');

  const board = () => {
    if (G.kind === 'order') {
      return (
        <>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Tap a tile, then a slot. Tap a filled slot to clear it.</p>
          <div className="mt-4 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${G.n},minmax(0,1fr))` }}>
            {range(G.n).map((k) => {
              const e = sk[k];
              return (
                <div key={k} className="flex flex-col items-center gap-1">
                  <button aria-label={`Slot ${k + 1}`} onClick={() => {
                    if (chip >= 0) { const n = sk.map((v) => (v === chip ? -1 : v)); n[k] = chip; set({ sk: n, chip: -1 }); tap(); }
                    else if (e >= 0) { const n = [...sk]; n[k] = -1; set({ sk: n }); }
                  }} className={`grid aspect-square w-full place-items-center rounded-lg text-base font-semibold transition ${e >= 0 ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900' : 'border border-dashed border-zinc-300 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/50'}`}>
                    {e >= 0 && <motion.span initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{ini(e)}</motion.span>}
                  </button>
                  <span className="text-[11px] tabular-nums text-zinc-400">{k + 1}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {range(G.n).map((i) => <Tile key={i} ch={ini(i)} label={G.E[i]} on={chip === i} dim={sk.includes(i)} onClick={() => { tap(); set({ chip: chip === i ? -1 : i }); }} />)}
          </div>
        </>
      );
    }
    const zones = G.kind === 'group' ? [[0, 'Undecided'], [1, 'In'], [2, 'Out']] : [[0, 'Undecided'], ...G.gs.map((g, k) => [k + 1, cap(g)])];
    const mod = zones.length;
    return (
      <>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">Tap a tile to move it to the next column.</p>
        <div className="mt-4 grid gap-2" style={{ gridTemplateColumns: `repeat(${zones.length},minmax(0,1fr))` }}>
          {zones.map(([v, name]) => {
            const xs = range(G.n).filter((i) => sk[i] === v);
            const tint = G.kind === 'group' && v === 1 ? 'bg-emerald-50 ring-emerald-200 dark:bg-emerald-500/10 dark:ring-emerald-500/30' : G.kind === 'group' && v === 2 ? 'bg-rose-50 ring-rose-200 dark:bg-rose-500/10 dark:ring-rose-500/30' : 'bg-zinc-50 ring-zinc-200 dark:bg-zinc-800/50 dark:ring-zinc-700';
            return (
              <div key={v} className={`min-h-[120px] rounded-xl p-2 ring-1 ${tint}`}>
                <p className="mb-2 truncate text-[11px] font-semibold text-zinc-500">{name}{G.kind === 'group' && G.mode === 'ex' && v > 0 ? ` ${xs.length}/${v === 1 ? G.K : G.n - G.K}` : ''}</p>
                <div className="flex flex-wrap gap-1.5">
                  {xs.map((i) => <Tile key={i} ch={ini(i)} label={G.E[i]} onClick={() => { tap(); const n = [...sk]; n[i] = (n[i] + 1) % mod; set({ sk: n }); }} />)}
                </div>
              </div>
            );
          })}
        </div>
      </>
    );
  };

  return (
    <div>
      <h2 className="text-lg font-semibold tracking-tight">Sketch board</h2>
      <div className="mt-2">{board()}</div>
      <p className="mt-4 text-xs leading-relaxed text-zinc-400">{G.E.map((e) => `${e[0]} = ${e}`).join(' · ')}</p>
      <div className="mt-4 grid grid-cols-[1fr_1.5fr] gap-2">
        <button className="btn-ghost h-11" onClick={() => { set({ sk: freshBoard(G), chip: -1 }); setMsg(null); }}>Clear</button>
        <button className="btn-primary h-11" onClick={() => { const r = checkSketch(G, sk); setMsg(r); snd(r.tone === 'bad' ? 'bad' : r.win ? 'ok' : 'tap'); if (r.win) onWin(); }}>Check sketch</button>
      </div>
      {msg && (
        <motion.p key={msg.msg} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
          className={`mt-3 text-sm font-medium ${msg.tone === 'good' ? 'text-emerald-600 dark:text-emerald-400' : msg.tone === 'bad' ? 'text-rose-600 dark:text-rose-400' : 'text-zinc-500'}`}>{msg.msg}</motion.p>
      )}
    </div>
  );
}
