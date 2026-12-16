import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, Sparkles, Trophy, Zap, Target, CalendarCheck, Infinity as Inf, RotateCcw, PenLine, Flame, Award, Medal, Circle } from 'lucide-react';

const L = { Star, Sparkles, Trophy, Zap, Target, CalendarCheck, Infinity: Inf, RotateCcw, PenLine, Flame, Award, Medal };
const EASE = [0.22, 1, 0.36, 1];

/* Flat mark: a letter tile with an L, the product's own object */
export { useWide };

export function Logo({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
      <rect x="1" y="2" width="26" height="25" rx="6" fill="rgb(var(--fg))" opacity=".12" />
      <rect x="1" y="1" width="26" height="25" rx="6" fill="rgb(var(--accent))" />
      <path d="M10 7.5v11h8" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Icon({ name, ...p }) { const C = L[name] || Circle; return <C {...p} />; }

export function Tile({ ch, className = 'h-8 w-8 text-[15px]' }) {
  return <span className={`tile ${className}`}>{ch}</span>;
}

function useWide() {
  const q = '(min-width: 768px)';
  const [w, setW] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  React.useEffect(() => { const m = window.matchMedia(q), f = () => setW(m.matches); m.addEventListener?.('change', f); return () => m.removeEventListener?.('change', f); }, []);
  return w;
}

/* Bottom sheet on phones, centered dialog on tablets and computers */
export function Sheet({ open, onClose, children, label }) {
  const wide = useWide();
  return (
    <AnimatePresence>
      {open && <motion.div key="scrim" className="fixed inset-0 z-40 bg-black/30" onClick={onClose}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18, ease: EASE }} />}
      {open && (
        <div key="wrap" className="pointer-events-none fixed inset-x-0 bottom-0 z-50 md:inset-0 md:grid md:place-items-center md:p-8">
          <motion.div role="dialog" aria-label={label}
            className="pb-safe pointer-events-auto max-h-[88vh] overflow-y-auto rounded-t-[20px] bg-card md:w-full md:max-w-xl md:rounded-[20px] md:pb-0 md:shadow-float"
            style={{ border: '1px solid rgb(var(--line) / 0.08)' }}
            initial={wide ? { opacity: 0, y: 12 } : { y: '100%' }} animate={wide ? { opacity: 1, y: 0 } : { y: 0 }} exit={wide ? { opacity: 0, y: 8 } : { y: '100%' }} transition={{ duration: wide ? 0.22 : 0.36, ease: EASE }}>
            <div className="mx-auto max-w-md px-5 pb-6 pt-3 md:max-w-none md:px-6 md:pt-6">
              <div className="mx-auto mb-4 h-1 w-9 rounded-full bg-fg/15 md:hidden" />
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function Segmented({ options, value, onChange, className = '' }) {
  return (
    <div className={`grid gap-1 rounded-[10px] bg-raised p-1 ${className}`} style={{ gridTemplateColumns: `repeat(${options.length},minmax(0,1fr))` }}>
      {options.map(([v, label]) => (
        <button key={v} onClick={() => onChange(v)} aria-pressed={value === v}
          className={`press h-8 rounded-[6px] text-[13px] ${value === v ? 'bg-card font-medium text-fg shadow-sm1' : 'text-fg2'}`}>
          {label}
        </button>
      ))}
    </div>
  );
}

export function Toggle({ on, onChange, label }) {
  return (
    <button onClick={() => onChange(!on)} aria-pressed={on} aria-label={label}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-150 ${on ? 'bg-good' : 'bg-fg/15'}`}>
      <span className="absolute left-0.5 top-0.5 h-6 w-6 rounded-full bg-white shadow-sm1 transition-transform duration-150 ease-out" style={{ transform: `translateX(${on ? 20 : 0}px)` }} />
    </button>
  );
}

export function Bar({ value, className = 'bg-accent', h = 'h-1.5' }) {
  return (
    <div className={`${h} w-full overflow-hidden rounded-full bg-fg/[0.08]`}>
      <div className={`h-full rounded-full ${className}`} style={{ width: `${Math.min(100, value * 100)}%`, transition: 'width 400ms cubic-bezier(0.22,1,0.36,1)' }} />
    </div>
  );
}

export function Toast({ text }) {
  return (
    <AnimatePresence>
      {text && (
        <motion.div key={text} className="pointer-events-none fixed inset-x-0 top-[calc(env(safe-area-inset-top,0px)+64px)] z-[60] flex justify-center px-5"
          initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18, ease: EASE }}>
          <div className="max-w-sm rounded-[10px] bg-fg px-4 py-2.5 text-center text-[13px] text-bg shadow-float">{text}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* A changed number tweens */
export function Ticker({ value, className = '', suffix = '' }) {
  const [v, setV] = React.useState(Number(value) || 0);
  const from = React.useRef(Number(value) || 0);
  React.useEffect(() => {
    const start = from.current, end = Number(value) || 0, t0 = performance.now(), dur = 500;
    if (start === end || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(end); from.current = end; return; }
    let raf;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - (1 - k) ** 3; setV(Math.round(start + (end - start) * e)); if (k < 1) raf = requestAnimationFrame(step); else from.current = end; };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <span className={`tabular-nums ${className}`}>{v}{suffix}</span>;
}
