import React, { useState } from 'react';
import { checkSketch, freshBoard, range } from '../lib/game.js';
import { cap } from '../lib/engine.js';

/* The one rich surface in a session: graph paper with letter tiles */
const Piece = ({ ch, on, dim, onClick, label }) => (
  <button onClick={onClick} aria-label={label}
    className={`tile press h-10 w-10 text-[17px] ${dim ? 'opacity-30' : ''}`}
    style={on ? { boxShadow: '0 0 0 2px rgb(var(--accent)), 0 4px 10px rgba(31,27,22,0.12)', transform: 'translateY(-3px)' } : undefined}>
    {ch}
  </button>
);

export default function SketchBoard({ G, sk, chip, set, snd, onWin }) {
  const [msg, setMsg] = useState(null);
  const ini = (i) => G.E[i][0];
  const tap = () => snd('tap');

  const board = () => {
    if (G.kind === 'order') {
      return (
        <>
          <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${G.n},minmax(0,1fr))` }}>
            {range(G.n).map((k) => {
              const e = sk[k];
              return (
                <div key={k} className="flex flex-col items-center gap-1.5">
                  <button aria-label={`Slot ${k + 1}`} onClick={() => {
                    if (chip >= 0) { const n = sk.map((v) => (v === chip ? -1 : v)); n[k] = chip; set({ sk: n, chip: -1 }); tap(); }
                    else if (e >= 0) { const n = [...sk]; n[k] = -1; set({ sk: n }); }
                  }} className={`press grid aspect-square w-full place-items-center rounded-md text-[17px] font-medium ${e >= 0 ? 'tile' : ''}`}
                    style={e >= 0 ? undefined : { border: '1.5px dashed rgb(var(--fg) / 0.25)' }}>
                    {e >= 0 && <span className="rise" style={{ animationDuration: '200ms' }}>{ini(e)}</span>}
                  </button>
                  <span className="font-mono text-[11px] tabular-nums text-fg3">{k + 1}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {range(G.n).map((i) => <Piece key={i} ch={ini(i)} label={G.E[i]} on={chip === i} dim={sk.includes(i)} onClick={() => { tap(); set({ chip: chip === i ? -1 : i }); }} />)}
          </div>
        </>
      );
    }
    const zones = G.kind === 'group' ? [[0, 'Undecided'], [1, 'In'], [2, 'Out']] : [[0, 'Undecided'], ...G.gs.map((g, k) => [k + 1, cap(g)])];
    const mod = zones.length;
    return (
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${zones.length},minmax(0,1fr))` }}>
        {zones.map(([v, name]) => {
          const xs = range(G.n).filter((i) => sk[i] === v);
          return (
            <div key={v} className="min-h-[136px] rounded-lg p-2" style={{ border: v ? '1.5px solid rgb(var(--fg) / 0.18)' : '1.5px dashed rgb(var(--fg) / 0.2)', background: v ? 'rgb(var(--card) / 0.6)' : 'transparent' }}>
              <p className="mb-2 flex justify-between text-[12px] text-fg2"><span className="truncate">{name}</span>{G.kind === 'group' && G.mode === 'ex' && v > 0 && <span className="font-mono text-fg3">{xs.length}/{v === 1 ? G.K : G.n - G.K}</span>}</p>
              <div className="flex flex-wrap gap-1.5">
                {xs.map((i) => <Piece key={i} ch={ini(i)} label={G.E[i]} onClick={() => { tap(); const n = [...sk]; n[i] = (n[i] + 1) % mod; set({ sk: n }); }} />)}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <h2 className="text-[17px] font-medium">Sketch</h2>
        <span className="text-[12px] text-fg3">{G.kind === 'order' ? 'Tap a tile, then a slot' : 'Tap a tile to move it along'}</span>
      </div>
      <div className="graph mt-3 rounded-xl p-4" style={{ border: '1px solid rgb(var(--line) / 0.08)' }}>{board()}</div>
      <p className="mt-3 text-[12px] leading-4 text-fg3">{G.E.map((e) => `${e[0]} ${e}`).join(' · ')}</p>
      <div className="mt-4 grid grid-cols-[1fr_1.5fr] gap-2">
        <button className="btn-secondary !h-11" onClick={() => { set({ sk: freshBoard(G), chip: -1 }); setMsg(null); }}>Clear</button>
        <button className="btn-primary !h-11" onClick={() => { const r = checkSketch(G, sk); setMsg(r); snd(r.tone === 'bad' ? 'bad' : r.win ? 'ok' : 'tap'); if (r.win) onWin(); }}>Check sketch</button>
      </div>
      {msg && <p key={msg.msg} className={`rise mt-3 text-[14px] ${msg.tone === 'good' ? 'text-good' : msg.tone === 'bad' ? 'text-bad' : 'text-fg2'}`} style={{ animationDuration: '200ms' }}>{msg.msg.replace(/\.$/, '')}</p>}
    </div>
  );
}
