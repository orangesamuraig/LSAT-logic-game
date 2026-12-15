import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Home as HomeIcon, BarChart3, Flame, Zap } from 'lucide-react';
import Home from './components/Home.jsx';
import Progress from './components/Progress.jsx';
import Session from './components/Session.jsx';
import { Logo, Toast, Aurora, Ticker } from './components/ui.jsx';
import { loadProfile, saveProfile, curStreak, level } from './lib/store.js';
import { sfx } from './lib/sound.js';

function useTheme(theme) {
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && mq.matches);
      document.documentElement.classList.toggle('dark', dark);
      document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
      document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', dark ? '#07070c' : '#fafaf9'));
    };
    apply(); mq.addEventListener?.('change', apply);
    return () => mq.removeEventListener?.('change', apply);
  }, [theme]);
}

export default function App() {
  const [P, setPState] = useState(loadProfile);
  const [tab, setTab] = useState('home');
  const [session, setSession] = useState(null);
  const [toastText, setToastText] = useState('');
  const timer = useRef();
  useTheme(P.theme || 'dark');
  const setP = (p) => { setPState(p); saveProfile(p); };
  const toast = (t) => { setToastText(t); clearTimeout(timer.current); timer.current = setTimeout(() => setToastText(''), 2400); };
  const start = (opts) => { sfx('tap', P.sound); setSession({ ...opts, key: Date.now() }); };
  const exit = () => { setSession(null); setTab('home'); window.scrollTo({ top: 0 }); };

  const st = curStreak(P), l = level(P.xp);
  return (
    <>
      <Aurora />
      <div className="grain" aria-hidden="true" />
      <AnimatePresence mode="wait">
        {session ? (
          <motion.div key={'s' + session.key} initial={{ opacity: 0, scale: 0.97, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
            <Session opts={session} P={P} setP={setP} exit={exit} toast={toast} />
          </motion.div>
        ) : (
          <motion.div key="main" className="min-h-[100dvh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.2 }}>
            <header className="pt-safe sticky top-0 z-20 px-3">
              <div className="glass mx-auto mt-2 flex h-14 max-w-md items-center justify-between rounded-full pl-3 pr-2">
                <div className="flex items-center gap-2.5">
                  <motion.div whileTap={{ rotate: -12, scale: 0.9 }} className="drop-shadow-[0_4px_12px_rgba(99,102,241,.55)]"><Logo className="h-8 w-8" /></motion.div>
                  <span className="text-[15px] font-bold tracking-tight">Logic Arcade</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="chip"><Flame className={`h-3.5 w-3.5 ${st ? 'text-amber-500 drop-shadow-[0_0_4px_rgba(245,158,11,.8)]' : 'text-zinc-400'}`} />{st}</span>
                  <span className="chip"><Zap className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" /><Ticker value={P.xp} /></span>
                  <span className="chip bg-indigo-500 text-white ring-0">Lv {l.L}</span>
                </div>
              </div>
            </header>

            <main className="mx-auto max-w-md px-5">
              <motion.div key={tab} initial={{ opacity: 0, x: tab === 'home' ? -24 : 24 }} animate={{ opacity: 1, x: 0 }} transition={{ type: 'spring', stiffness: 320, damping: 30 }}>
                {tab === 'home' ? <Home P={P} setP={setP} start={start} /> : <Progress P={P} setP={setP} toast={toast} />}
              </motion.div>
            </main>

            <nav className="pb-safe fixed inset-x-0 bottom-0 z-20 px-5">
              <div className="glass mx-auto mb-3 grid h-[62px] max-w-[17rem] grid-cols-2 rounded-full p-1.5">
                {[['home', 'Play', HomeIcon], ['progress', 'Progress', BarChart3]].map(([id, label, I]) => (
                  <button key={id} onClick={() => { sfx('tap', P.sound); setTab(id); window.scrollTo({ top: 0 }); }} aria-current={tab === id}
                    className={`liquid relative flex flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-semibold transition-colors ${tab === id ? 'text-indigo-600 dark:text-white' : 'text-zinc-500 dark:text-zinc-400'}`}>
                    {tab === id && <motion.span layoutId="tabpill" className="absolute inset-0 rounded-full bg-zinc-900/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,.6)] dark:bg-white/15 dark:shadow-[inset_0_1px_0_rgba(255,255,255,.25)]" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                    <I className="relative h-5 w-5" strokeWidth={2.2} /><span className="relative">{label}</span>
                  </button>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      <Toast text={toastText} />
    </>
  );
}
