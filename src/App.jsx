import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Home as HomeIcon, BarChart3, Flame } from 'lucide-react';
import Home from './components/Home.jsx';
import Progress from './components/Progress.jsx';
import Session from './components/Session.jsx';
import { Logo, Toast } from './components/ui.jsx';
import { loadProfile, saveProfile, curStreak, level } from './lib/store.js';
import { sfx } from './lib/sound.js';

export default function App() {
  const [P, setPState] = useState(loadProfile);
  const [tab, setTab] = useState('home');
  const [session, setSession] = useState(null);
  const [toastText, setToastText] = useState('');
  const timer = useRef();
  const setP = (p) => { setPState(p); saveProfile(p); };
  const toast = (t) => { setToastText(t); clearTimeout(timer.current); timer.current = setTimeout(() => setToastText(''), 2400); };
  const start = (opts) => { sfx('tap', P.sound); setSession({ ...opts, key: Date.now() }); };
  const exit = () => { setSession(null); setTab('home'); window.scrollTo({ top: 0 }); };
  useEffect(() => { document.documentElement.style.colorScheme = 'light dark'; }, []);

  if (session) return (<><Session key={session.key} opts={session} P={P} setP={setP} exit={exit} toast={toast} /><Toast text={toastText} /></>);

  const st = curStreak(P), l = level(P.xp);
  return (
    <div className="min-h-[100dvh]">
      <header className="pt-safe sticky top-0 z-20 bg-stone-50/80 backdrop-blur-xl dark:bg-zinc-950/80">
        <div className="mx-auto flex h-14 max-w-md items-center justify-between px-5">
          <div className="flex items-center gap-2.5"><Logo className="h-8 w-8" /><span className="text-[15px] font-semibold tracking-tight">Logic Arcade</span></div>
          <div className="flex items-center gap-2">
            <span className="chip"><Flame className={`h-3.5 w-3.5 ${st ? 'text-amber-500' : 'text-zinc-300'}`} />{st}</span>
            <span className="chip"><span className="text-indigo-600 dark:text-indigo-400">Lv</span>{l.L}</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-md px-5">
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
            {tab === 'home' ? <Home P={P} setP={setP} start={start} /> : <Progress P={P} setP={setP} toast={toast} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <nav className="pb-safe fixed inset-x-0 bottom-0 z-20 border-t border-zinc-200/70 bg-white/85 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/85">
        <div className="mx-auto grid h-16 max-w-md grid-cols-2">
          {[['home', 'Play', HomeIcon], ['progress', 'Progress', BarChart3]].map(([id, label, I]) => (
            <button key={id} onClick={() => { sfx('tap', P.sound); setTab(id); window.scrollTo({ top: 0 }); }} aria-current={tab === id}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition ${tab === id ? 'text-zinc-900 dark:text-white' : 'text-zinc-400'}`}>
              <I className="h-[22px] w-[22px]" strokeWidth={tab === id ? 2.4 : 2} />{label}
            </button>
          ))}
        </div>
      </nav>
      <Toast text={toastText} />
    </div>
  );
}
