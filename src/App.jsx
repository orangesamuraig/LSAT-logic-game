import React, { useEffect, useRef, useState } from 'react';
import { Gamepad2, BarChart3, Flame } from 'lucide-react';
import Home from './components/Home.jsx';
import Progress from './components/Progress.jsx';
import Session from './components/Session.jsx';
import { Logo, Toast } from './components/ui.jsx';
import { loadProfile, saveProfile, curStreak, level } from './lib/store.js';
import { sfx } from './lib/sound.js';

function useTheme(theme) {
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && mq.matches);
      document.documentElement.classList.toggle('dark', dark);
      document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
      document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', dark ? '#161513' : '#f7f4ee'));
    };
    apply(); mq.addEventListener?.('change', apply);
    return () => mq.removeEventListener?.('change', apply);
  }, [theme]);
}

const NAV = [['home', 'Play', Gamepad2], ['progress', 'Progress', BarChart3]];

class Guard extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  render() {
    if (!this.state.err) return this.props.children;
    return (
      <div className="pt-safe mx-auto flex min-h-[100dvh] max-w-md flex-col justify-center px-6">
        <h1 className="font-serif text-[28px]">That game hit a snag</h1>
        <p className="mt-2 text-fg2">Your progress is saved</p>
        <button className="btn-primary mt-6" onClick={() => { this.setState({ err: null }); this.props.onReset(); }}>Back to home</button>
      </div>
    );
  }
}

export default function App() {
  const [P, setPState] = useState(loadProfile);
  const [tab, setTab] = useState('home');
  const [session, setSession] = useState(null);
  const [toastText, setToastText] = useState('');
  const timer = useRef();
  useTheme(P.theme || 'system');
  const setP = (p) => { setPState(p); saveProfile(p); };
  const toast = (t) => { setToastText(t); clearTimeout(timer.current); timer.current = setTimeout(() => setToastText(''), 2400); };
  const start = (opts) => { sfx('tap', P.sound); setSession({ ...opts, key: Date.now() }); };
  const exit = () => { setSession(null); setTab('home'); window.scrollTo({ top: 0 }); };

  const go = (id) => { sfx('tap', P.sound); setTab(id); window.scrollTo({ top: 0 }); };
  const st = curStreak(P), l = level(P.xp);
  return (
    <>
      {session ? (
        <div key={'s' + session.key}>
          <Guard onReset={exit}><Session opts={session} P={P} setP={setP} exit={exit} toast={toast} /></Guard>
        </div>
      ) : (
        <div className="min-h-[100dvh] md:grid md:grid-cols-[240px_minmax(0,1fr)]">
          {/* sidebar on tablets and computers */}
          <aside className="sticky top-0 hidden h-[100dvh] flex-col px-4 pb-6 pt-6 md:flex" style={{ borderRight: '1px solid rgb(var(--line) / 0.08)' }}>
            <div className="flex items-center gap-2 px-2"><Logo /><span className="text-[16px] font-semibold">Logic Arcade</span></div>
            <nav className="mt-8 space-y-1">
              {NAV.map(([id, label, I]) => (
                <button key={id} onClick={() => go(id)} aria-current={tab === id}
                  className={`press flex h-9 w-full items-center gap-2.5 rounded-lg px-2 text-[14px] ${tab === id ? 'bg-raised font-medium text-fg' : 'text-fg2 hover:bg-raised/60'}`}>
                  <I className="h-[18px] w-[18px]" strokeWidth={1.5} />{label}
                </button>
              ))}
            </nav>
            <div className="mt-auto space-y-1 px-2 text-[13px] text-fg2">
              <p className="flex items-center gap-1.5 tabular-nums"><Flame className={`h-4 w-4 ${st ? 'text-streak' : 'text-fg3'}`} strokeWidth={1.5} />{st ? `${st}-day streak` : 'No streak yet'}</p>
              <p className="tabular-nums">Level {l.L} · {P.xp} XP</p>
            </div>
          </aside>

          <div className="min-w-0">
            <header className="pt-safe bar-glass sticky top-0 z-20 md:hidden" style={{ borderBottom: '1px solid rgb(var(--line) / 0.08)' }}>
              <div className="mx-auto flex h-14 max-w-md items-center justify-between px-5">
                <div className="flex items-center gap-2"><Logo /><span className="text-[16px] font-semibold">Logic Arcade</span></div>
                <div className="flex items-center gap-4 text-[13px] text-fg2">
                  <span className="flex items-center gap-1 tabular-nums"><Flame className={`h-4 w-4 ${st ? 'text-streak' : 'text-fg3'}`} strokeWidth={1.75} />{st}</span>
                  <span className="tabular-nums">Level {l.L}</span>
                </div>
              </div>
            </header>

            <main className="mx-auto max-w-md px-5 md:max-w-4xl md:px-8 xl:max-w-5xl">
              <div key={tab}>
                {tab === 'home' ? <Home P={P} setP={setP} start={start} /> : <Progress P={P} setP={setP} toast={toast} />}
              </div>
            </main>
          </div>

          <nav className="pb-safe bar-glass fixed inset-x-0 bottom-0 z-20 md:hidden" style={{ borderTop: '1px solid rgb(var(--line) / 0.08)' }}>
            <div className="mx-auto grid h-14 max-w-md grid-cols-2">
              {NAV.map(([id, label, I]) => (
                <button key={id} onClick={() => go(id)} aria-current={tab === id}
                  className={`press flex flex-col items-center justify-center gap-1 text-[11px] ${tab === id ? 'font-medium text-fg' : 'text-fg3'}`}>
                  <I className="h-[18px] w-[18px]" strokeWidth={1.75} />{label}
                </button>
              ))}
            </div>
          </nav>
        </div>
      )}
      <Toast text={toastText} />
    </>
  );
}
