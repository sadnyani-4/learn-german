import { useEffect, useMemo, useState } from 'react';
import { HashRouter, NavLink, Route, Routes, Link, useLocation } from 'react-router-dom';
import { AppContext, AppContextValue } from './hooks/useAppState';
import { AppState, DEFAULT_STATE } from './types';
import { loadState, saveState, todayISO } from './utils/storage';
import { nextAction } from './utils/scheduler';
import Dashboard from './pages/Dashboard';
import Lesen from './pages/Lesen';
import Hoeren from './pages/Hoeren';
import Schreiben from './pages/Schreiben';
import Sprechen from './pages/Sprechen';
import Grammatik from './pages/Grammatik';
import Einstellungen from './pages/Einstellungen';
import Wiederholen from './pages/Wiederholen';
import { SRS_CARDS } from './data/srsCards';
import { getUnlockedDueCards } from './utils/srs';
import { isSoundMuted, toggleSoundMuted, playClick } from './utils/sounds';
import { trackPage } from './utils/analytics';

function applyTheme(theme: 'light' | 'dark') {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.classList.toggle('dark', theme === 'dark');
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AnalyticsTracker() {
  const { pathname } = useLocation();
  useEffect(() => {
    trackPage(pathname);
  }, [pathname]);
  return null;
}

function Shell({ children, onToggleTheme, theme, nextRoute, dueCount, muted, onToggleSound }: { children: React.ReactNode; onToggleTheme: () => void; theme: 'light' | 'dark'; nextRoute: string; dueCount: number; muted: boolean; onToggleSound: () => void }) {
  const nav = [
    { to: '/', label: 'Dashboard', end: true },
    { to: '/wiederholen', label: `Wiederholen${dueCount > 0 ? ` (${dueCount})` : ''}` },
    { to: '/lesen', label: 'Lesen' },
    { to: '/hoeren', label: 'Hören' },
    { to: '/schreiben', label: 'Schreiben' },
    { to: '/sprechen', label: 'Sprechen' },
    { to: '/grammatik', label: 'Grammatik' },
  ];
  return (
    <div className="app">
      <header className="topbar">
        <Link to="/" className="brand" aria-label="Goethe B2 home">
          <div className="brand-mark">B2</div>
          <div className="brand-name">goethe b2</div>
        </Link>
        <nav className="topnav" aria-label="Main navigation">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => isActive ? 'topnav-link active' : 'topnav-link'}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="topbar-actions">
          <button className="theme-toggle" onClick={onToggleSound} title={muted ? 'Enable sound' : 'Mute sound'} aria-label="Toggle sound" aria-pressed={!muted}>
            {muted ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
            )}
          </button>
          <button className="theme-toggle" onClick={onToggleTheme} title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'} aria-label="Toggle dark mode" aria-pressed={theme === 'dark'}>
            {theme === 'light' ? '☾' : '☀'}
          </button>
          <Link to={nextRoute} className="pill-btn pill-btn-solid" onClick={() => playClick()}>Start Today</Link>
        </div>
      </header>
      <main className="main">
        {children}
      </main>
    </div>
  );
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [muted, setMuted] = useState<boolean>(() => isSoundMuted());

  useEffect(() => { saveState(state); }, [state]);
  useEffect(() => { applyTheme(state.theme); }, [state.theme]);

  const api = useMemo<AppContextValue>(() => ({
    state,
    setState,
    update: (patch) => {
      setState((prev) => {
        const p = typeof patch === 'function' ? patch(prev) : patch;
        return { ...prev, ...p };
      });
    },
    recordStudy: (module, correct, total, exerciseId, answers) => {
      setState((prev) => {
        const today = todayISO();
        const prevScore = prev.scores[module];
        const scores = {
          ...prev.scores,
          [module]: {
            correct: prevScore.correct + correct,
            total: prevScore.total + total,
            lastPracticed: today,
          },
        };
        const completedExercises = { ...prev.completedExercises };
        if (exerciseId) {
          completedExercises[exerciseId] = { score: correct, total, at: new Date().toISOString(), answers };
        }
        let { current, best, lastStudyDate } = prev.streak;
        if (lastStudyDate !== today) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yIso = (() => { const off = yesterday.getTimezoneOffset(); return new Date(yesterday.getTime() - off * 60000).toISOString().slice(0, 10); })();
          current = lastStudyDate === yIso ? current + 1 : 1;
          best = Math.max(best, current);
          lastStudyDate = today;
        }
        const dayLog = { ...prev.dayLog };
        if (!dayLog[today]) dayLog[today] = { date: today, tasks: [], minutes: 0 };
        return { ...prev, scores, completedExercises, streak: { current, best, lastStudyDate }, dayLog };
      });
    },
    toggleTheme: () => setState((p) => ({ ...p, theme: p.theme === 'light' ? 'dark' : 'light' })),
    resetAll: () => {
      if (confirm('Wirklich alle lokalen Daten löschen? Ein Export als Backup wird empfohlen.')) {
        setState(structuredClone(DEFAULT_STATE));
      }
    },
  }), [state]);

  const nextRoute = nextAction(state).route;
  const completedLessonIds = new Set(Object.entries(state.lessonProgress || {}).filter(([, p]) => p?.completedAt || (p?.completedSteps?.length || 0) >= 4).map(([id]) => id));
  const hasWriting = (state.schreibenDrafts?.length || 0) > 0 || (state.scores?.schreiben?.total || 0) > 0;
  const hasSpeaking = (state.seenSprechenCards?.length || 0) > 0 || (state.scores?.sprechen?.total || 0) > 0;
  if (hasWriting || hasSpeaking) completedLessonIds.add('b2-redemittel');
  const customIds = new Set((state.customSrsCards || []).map((c) => c.id));
  const dueCount = getUnlockedDueCards([...SRS_CARDS, ...(state.customSrsCards || [])], state.srsStates || {}, completedLessonIds, customIds).length;
  const onToggleSound = () => {
    const next = toggleSoundMuted();
    setMuted(next);
    if (!next) playClick();
  };

  return (
    <AppContext.Provider value={api}>
      <HashRouter>
        <ScrollToTop />
        <AnalyticsTracker />
        <Shell onToggleTheme={api.toggleTheme} theme={state.theme} nextRoute={nextRoute} dueCount={dueCount} muted={muted} onToggleSound={onToggleSound}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/wiederholen" element={<Wiederholen />} />
            <Route path="/lesen" element={<Lesen />} />
            <Route path="/hoeren" element={<Hoeren />} />
            <Route path="/schreiben" element={<Schreiben />} />
            <Route path="/sprechen" element={<Sprechen />} />
            <Route path="/grammatik" element={<Grammatik />} />
            <Route path="/einstellungen" element={<Einstellungen />} />
          </Routes>
        </Shell>
      </HashRouter>
    </AppContext.Provider>
  );
}
