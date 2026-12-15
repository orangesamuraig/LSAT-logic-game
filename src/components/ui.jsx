import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, Sparkles, Trophy, Zap, Target, CalendarCheck, Infinity as Inf, RotateCcw, PenLine, Flame, Award, Medal, Circle } from 'lucide-react';

const L = { Star, Sparkles, Trophy, Zap, Target, CalendarCheck, Infinity: Inf, RotateCcw, PenLine, Flame, Award, Medal };

/* Barry, reduced to a simple mark */
export function Logo({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="#d97757" />
      <circle cx="12.5" cy="13" r="4.6" fill="#fbf3ef" />
      <circle cx="27.5" cy="13" r="4.6" fill="#fbf3ef" />
      <circle cx="20" cy="22" r="10" fill="#fbf3ef" />
      <ellipse cx="20" cy="25.6" rx="4.4" ry="3.3" fill="#eec8b7" />
      <circle cx="16.4" cy="20.6" r="1.35" fill="#2b2622" />
      <circle cx="23.6" cy="20.6" r="1.35" fill="#2b2622" />
      <ellipse cx="20" cy="24.6" rx="1.6" ry="1.15" fill="#2b2622" />
    </svg>
  );
}

export function Icon({ name, ...p }) { const C = L[name] || Circle; return <C {...p} />; }

export function Sheet({ open, onClose, children, label }) {
  return (
    <AnimatePresence>
      {open && <motion.div key="scrim" className="fixed inset-0 z-40 bg-stone-950/45" onClick={onClose}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} />}
      {open && (
          <motion.div key="panel" role="dialog" aria-label={label}
            className="pb-safe fixed inset-x-0 bottom-0 z-50 max-h-[88vh] overflow-y-auto glass glass-blur rounded-t-[32px]"
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 32, stiffness: 380 }}>
            <div className="mx-auto max-w-md px-5 pb-6 pt-3">
              <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-stone-200 dark:bg-white/15" />
              {children}
            </div>
          </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Segmented({ options, value, onChange, className = '' }) {
  return (
    <div className={`grid gap-1 rounded-full bg-stone-900/[0.06] p-1 dark:bg-white/[0.07] ${className}`} style={{ gridTemplateColumns: `repeat(${options.length},minmax(0,1fr))` }}>
      {options.map(([v, label]) => (
        <button key={v} onClick={() => onChange(v)} aria-pressed={value === v}
          className={`liquid relative h-9 rounded-full text-[13px] font-semibold ${value === v ? 'text-stone-900 dark:text-white' : 'text-stone-500 dark:text-stone-400'}`}>
          {value === v && <motion.span layoutId={`seg-${options.map((o) => o[0]).join()}`} className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,.12),inset_0_1px_0_#fff] dark:bg-white/20 dark:shadow-[inset_0_1px_0_rgba(255,255,255,.3)]" transition={{ type: 'spring', damping: 30, stiffness: 400 }} />}
          <span className="relative">{label}</span>
        </button>
      ))}
    </div>
  );
}

export function Toggle({ on, onChange, label }) {
  return (
    <button onClick={() => onChange(!on)} aria-pressed={on} aria-label={label}
      className={`relative h-7 w-12 shrink-0 rounded-full transition ${on ? 'bg-emerald-500' : 'bg-stone-300 dark:bg-stone-700'}`}>
      <motion.span className="absolute left-0.5 top-0.5 h-6 w-6 rounded-full bg-white shadow" animate={{ x: on ? 20 : 0 }} transition={{ type: 'spring', damping: 26, stiffness: 500 }} />
    </button>
  );
}

export function Ring({ value, size = 64, stroke = 7, colors = ['#d97757', '#d97757'], track = 'text-stone-900/5 dark:text-white/10', children }) {
  const r = (size - stroke) / 2, C = 2 * Math.PI * r, id = React.useId().replace(/:/g, '');
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90 overflow-visible">
        <defs>
          <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">{colors.map((c, i) => <stop key={i} offset={i / (colors.length - 1)} stopColor={c} />)}</linearGradient>
          <filter id={`f${id}`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3" /></filter>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} stroke="currentColor" className={track} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} stroke={`url(#g${id})`} strokeLinecap="round" strokeDasharray={C} style={{ strokeDashoffset: C * (1 - Math.min(1, value)), transition: 'stroke-dashoffset .9s cubic-bezier(.2,.8,.2,1)' }} />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
}

export function Bar({ value, className = 'bg-clay-500', h = 'h-1.5', glow = false }) {
  return (
    <div className={`${h} w-full overflow-hidden rounded-full bg-stone-900/5 dark:bg-white/10`}>
      <div className={`relative h-full rounded-full ${className} ${glow ? 'shadow-[0_0_12px_rgba(52,211,153,.8)]' : ''}`} style={{ width: `${Math.min(100, value * 100)}%`, transition: 'width .5s cubic-bezier(.2,.8,.2,1)' }} />
    </div>
  );
}

export function Toast({ text }) {
  return (
    <AnimatePresence>
      {text && (
        <motion.div key={text} className="pointer-events-none fixed inset-x-0 top-[calc(env(safe-area-inset-top,0px)+64px)] z-[60] flex justify-center px-5"
          initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
          <div className="max-w-sm rounded-xl bg-stone-900 px-4 py-2.5 text-center text-sm font-medium text-white shadow-lift dark:bg-white dark:text-stone-900">{text}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- effects ---------- */
export function Aurora() {
  return <div className="aurora" aria-hidden="true"><i /><i /><i /><i /></div>;
}

/* Counts up to a number whenever it changes */
export function Ticker({ value, className = '', suffix = '' }) {
  const [v, setV] = React.useState(0);
  const from = React.useRef(0);
  React.useEffect(() => {
    const start = from.current, end = Number(value) || 0, t0 = performance.now(), dur = 700;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(end); from.current = end; return; }
    let raf;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - (1 - k) ** 3; setV(Math.round(start + (end - start) * e)); if (k < 1) raf = requestAnimationFrame(step); else from.current = end; };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <span className={`tabular-nums ${className}`}>{v}{suffix}</span>;
}

/* Letter tiles bobbing in place */
export function FloatTiles({ letters = 'FGHJK', className = '' }) {
  return (
    <div className={`pointer-events-none flex gap-2 ${className}`} aria-hidden="true">
      {letters.split('').map((c, i) => (
        <span key={i} className="floaty grid h-9 w-9 place-items-center rounded-lg bg-white/90 text-sm font-semibold text-stone-900 shadow-lg ring-1 ring-black/5 dark:bg-white/10 dark:text-white dark:ring-white/15"
          style={{ animationDelay: `${i * 0.35}s`, '--r': `${(i % 2 ? 1 : -1) * (3 + i)}deg` }}>{c}</span>
      ))}
    </div>
  );
}

/* ASCII field: characters shaded by distance from a point */
export function AsciiField({ cols = 46, rows = 12, className = '' }) {
  const text = React.useMemo(() => {
    const ramp = ' .·:-=+*#%@';
    let out = '';
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const dx = (x - cols * 0.78) / cols, dy = (y - rows * 0.15) / rows * 0.55;
        const d = Math.sqrt(dx * dx + dy * dy), w = Math.sin(x * 0.45 + y * 0.9) * 0.08;
        const v = Math.max(0, Math.min(1, 1 - d * 1.9 + w));
        out += ramp[Math.floor(v * (ramp.length - 1))];
      }
      out += '\n';
    }
    return out;
  }, [cols, rows]);
  return <pre aria-hidden="true" className={`pointer-events-none select-none font-mono text-[10px] leading-[11px] ${className}`}>{text}</pre>;
}

/* Pixel mosaic band */
export function PixelBand({ cols = 28, rows = 4, className = '' }) {
  const cells = React.useMemo(() => {
    const pal = ['#d97757'];
    let s = 7; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    return Array.from({ length: cols * rows }, (_, i) => ({ c: pal[Math.floor(r() * pal.length)], o: (0.15 + r() * 0.85) * (1 - (i % cols) / cols * 0.8) }));
  }, [cols, rows]);
  return (
    <div aria-hidden="true" className={`grid gap-[2px] ${className}`} style={{ gridTemplateColumns: `repeat(${cols},minmax(0,1fr))` }}>
      {cells.map((x, i) => <span key={i} className="aspect-square rounded-[2px]" style={{ background: x.c, opacity: x.o }} />)}
    </div>
  );
}
