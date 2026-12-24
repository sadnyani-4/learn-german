import { Link } from 'react-router-dom';
import { useApp } from '../hooks/useAppState';
import { MODULE_LABELS, readinessPercent, daysUntilExam, generatePlan, nextAction, examPhase, weakestModule } from '../utils/scheduler';
import { todayISO } from '../utils/storage';
import { ModuleKey } from '../types';
import { SRS_CARDS } from '../data/srsCards';
import { getUnlockedDueCards } from '../utils/srs';
import NotionNotesHub from '../components/NotionNotesHub';

const MODULES: { key: ModuleKey; code: string; label: string; time: string; route: string; alt?: boolean }[] = [
  { key: 'lesen', code: 'LE', label: 'Lesen', time: '65 MIN', route: '/lesen' },
  { key: 'hoeren', code: 'HÖ', label: 'Hören', time: '40 MIN', route: '/hoeren', alt: true },
  { key: 'schreiben', code: 'SC', label: 'Schreiben', time: '75 MIN', route: '/schreiben' },
  { key: 'sprechen', code: 'SP', label: 'Sprechen', time: '15 MIN', route: '/sprechen', alt: true },
  { key: 'grammatik', code: 'GR', label: 'Grammatik', time: 'NOTES', route: '/grammatik' },
];

function buildCalendarCells(state: ReturnType<typeof useApp>['state']) {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  // Monday-start offset
  const startOffset = (first.getDay() + 6) % 7;
  const cells: { key: string; label: string; status: 'empty' | 'done' | 'today' | 'missed' | 'future' }[] = [];
  for (let i = 0; i < startOffset; i++) cells.push({ key: `e-${i}`, label: '', status: 'empty' });
  const todayIso = todayISO();
  for (let d = 1; d <= last.getDate(); d++) {
    const date = new Date(year, month, d);
    const off = date.getTimezoneOffset();
    const iso = new Date(date.getTime() - off * 60000).toISOString().slice(0, 10);
    const log = state.dayLog[iso];
    const didStudy = !!(log && (log.tasks.length > 0 || log.minutes > 0)) || state.streak.lastStudyDate === iso && d === today.getDate();
    const isToday = iso === todayIso;
    const isFuture = iso > todayIso;
    let status: 'done' | 'today' | 'missed' | 'future' = 'future';
    if (isToday) status = 'today';
    else if (isFuture) status = 'future';
    else if (didStudy || (log && (log.tasks.length > 0 || log.minutes > 0))) status = 'done';
    else status = 'missed';
    cells.push({ key: iso, label: String(d), status });
  }
  return cells;
}

export default function Dashboard() {
  const { state, update } = useApp();
  const today = todayISO();
  const plan = generatePlan(state);
  const next = nextAction(state);
  const daysLeft = daysUntilExam(state);
  const phase = examPhase(daysLeft);
  const weak = weakestModule(state);
  const dayLog = state.dayLog[today] || { date: today, tasks: [], minutes: 0 };
  const doneTasks = new Set(dayLog.tasks);
  const completedCount = plan.filter((t) => doneTasks.has(t.id)).length;
  const calendarCells = buildCalendarCells(state);
  const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const completedLessonIds = new Set(Object.entries(state.lessonProgress || {}).filter(([, p]) => p?.completedAt || (p?.completedSteps?.length || 0) >= 4).map(([id]) => id));
  const hasWriting = (state.schreibenDrafts?.length || 0) > 0 || (state.scores?.schreiben?.total || 0) > 0;
  const hasSpeaking = (state.seenSprechenCards?.length || 0) > 0 || (state.scores?.sprechen?.total || 0) > 0;
  if (hasWriting || hasSpeaking) completedLessonIds.add('b2-redemittel');
  const customIds = new Set((state.customSrsCards || []).map((c) => c.id));
  const dueCount = getUnlockedDueCards([...SRS_CARDS, ...(state.customSrsCards || [])], state.srsStates || {}, completedLessonIds, customIds).length;

  const toggleTask = (taskId: string, minutes: number) => {
    update((prev) => {
      const t = todayISO();
      const log = prev.dayLog[t] || { date: t, tasks: [], minutes: 0 };
      const tasks = log.tasks.includes(taskId) ? log.tasks.filter((x) => x !== taskId) : [...log.tasks, taskId];
      const newMinutes = log.tasks.includes(taskId) ? Math.max(0, log.minutes - minutes) : log.minutes + minutes;
      return { dayLog: { ...prev.dayLog, [t]: { ...log, tasks, minutes: newMinutes } } };
    });
  };

  const setDailyMinutes = (m: 30 | 60 | 90) => update((prev) => ({ settings: { ...prev.settings, dailyMinutes: m } }));
  const setExamDate = (examDate: string) => update((prev) => ({ settings: { ...prev.settings, examDate } }));

  const marqueeItems = ['LESEN', 'HÖREN', 'SCHREIBEN', 'SPRECHEN', 'KONJUNKTIV II', 'PASSIV', 'REDEMITTEL', 'NOMEN-VERB-VERBINDUNGEN', 'TEIL 1–5'];

  return (
    <div>
      {/* HERO - Pink */}
      <section className="section-pink" style={{ paddingBottom: 28 }}>
        <div className="section-inner">
          <div className="hero">
            <div>
              <div className="eyebrow"><span className="eyebrow-dot"></span>GOETHE-ZERTIFIKAT B2 • EXAM PREP</div>
              <h1 className="hero-title">
                <span className="line">PASS <span className="tilt-pill">IN GERMAN</span></span>
                <span className="line word-white">GOETHE B2</span>
                <span className="line">WITH 60+</span>
              </h1>
              <p className="hero-sub">
                A serious exam studio for Goethe B2. Real task formats, timed practice, clear criteria, and a daily plan that tells you exactly what to do next.
              </p>
              <div className="hero-actions">
                <Link to={next.route} className="pill-btn pill-btn-solid">Start Today</Link>
                {next.externalUrl && <a href={next.externalUrl} target="_blank" rel="noopener noreferrer" className="pill-btn pill-btn-yellow">Open on DW ↗</a>}
                <Link to="/einstellungen" className="pill-btn">Export / Backup</Link>
              </div>
            </div>
            <div className="hero-right">
              <div className="sticker">{state.settings.dailyMinutes} MIN<br />A DAY</div>
              <div className="hero-card">
                <div className="hero-card-label"><span className="eyebrow-dot" style={{width:8,height:8}}></span>Next action • {phase.tone === 'danger' ? 'Endspurt' : phase.tone === 'warn' ? 'Heiße Phase' : 'Aufbauphase'}</div>
                <div className="hero-card-task">{MODULE_LABELS[next.module]}: {next.title.replace(/^(Lesen|Hören|Schreiben|Sprechen|Grammatik|Wortschatz):\s*/,'')}</div>
                <div className="hero-card-detail">{next.detail}</div>
                <div className="hero-card-meta">
                  <span className="badge badge-accent">{MODULE_LABELS[weak]} weakest</span>
                  <span className="badge">{next.minutes} min</span>
                  <span className="badge badge-warn">{daysLeft >= 0 ? `${daysLeft} days to exam` : 'Set exam date'}</span>
                  <span className="badge" style={{background:'var(--accent-yellow)', color:'#0C4731'}}>{dueCount > 0 ? `DUE: ${dueCount}` : 'SRS: LOCKED'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} style={{ display: 'contents' }}>
              <span className="marquee-item">{item}</span>
              <span className={i % 2 === 0 ? 'marquee-dot' : 'marquee-dot green'}></span>
            </span>
          ))}
        </div>
      </div>

      {/* STREAK / CALENDAR - Green */}
      <section className="section-green">
        <div className="section-inner">
          <div className="streak-layout">
            <div>
              <div className="streak-number">{state.streak.current}</div>
              <div className="streak-label">Days in a row.</div>
              <p className="section-lead on-green" style={{ marginTop: 22 }}>
                {state.streak.current > 0
                  ? `Your best streak is ${state.streak.best} days. Keep the chain alive — even one focused task counts.`
                  : 'Start your streak today. Complete one planned task and your streak begins.'}
              </p>
            </div>
            <div>
              <h2 className="consistency-title">
                <span className="white">Consistency </span>
                <span className="pink">beats cramming.</span>
              </h2>
              <p className="section-lead on-green">
                Show up daily. Your plan adapts to your exam date and weak modules so every session moves the score that matters.
              </p>
              <div className="calendar-wrap">
                <div className="calendar-header">
                  {weekDays.map((d, i) => <span key={i}>{d}</span>)}
                </div>
                <div className="calendar-grid">
                  {calendarCells.map((cell) => (
                    <div key={cell.key} className={`day-cell ${cell.status}`} title={cell.key}>
                      {cell.label}
                    </div>
                  ))}
                </div>
                <div className="calendar-legend">
                  <span className="legend-item"><span className="legend-swatch done"></span>Practised</span>
                  <span className="legend-item"><span className="legend-swatch freeze"></span>Missed / rest</span>
                  <span className="legend-item"><span className="legend-swatch today"></span>Today</span>
                </div>
              </div>
            </div>
          </div>

          <div className="stats-row">
            <div className="stat-block">
              <div className="stat-num">60%</div>
              <div className="stat-desc">Goethe pass threshold per module. We track you against the real bar.</div>
            </div>
            <div className="stat-block">
              <div className="stat-num">{daysLeft >= 0 ? daysLeft : '—'}</div>
              <div className="stat-desc">{daysLeft >= 0 ? `Days until your exam (${state.settings.examDate}).` : 'Set your exam date to get a real countdown.'}</div>
            </div>
            <div className="stat-block">
              <div className="stat-num">{completedCount}/{plan.length}</div>
              <div className="stat-desc">Today's planned tasks completed. {dayLog.minutes} min logged so far.</div>
            </div>
            <div className="stat-block">
              <div className="stat-num">{dueCount}</div>
              <div className="stat-desc">{dueCount > 0 ? 'Unlocked SRS cards due now. Review after learning.' : 'No reviews due yet — finish a lesson to unlock flashcards.'}</div>
            </div>
          </div>
        </div>
      </section>

      {/* MODULES - Pink */}
      <section className="section-pink">
        <div className="section-inner">
          <div className="eyebrow"><span className="eyebrow-dot"></span>THE EXAM MODULES</div>
          <h2 className="section-heading-dark">4 Exam Modules.<br />1 Grammar Core.</h2>
          <p className="section-lead on-pink" style={{maxWidth: 700}}>
            Built around the real Goethe-Zertifikat B2 format. Practice by module, see your readiness, and focus where the score leaks.
          </p>

          <div className="modules-grid">
            {MODULES.map((m) => {
              const pct = readinessPercent(state, m.key);
              return (
                <Link key={m.key} to={m.route} className={`module-card ${m.alt ? 'alt' : ''}`}>
                  <div className="module-top">
                    <div className={`module-code ${m.alt ? 'white' : ''}`}>{m.code}</div>
                    <span className={`module-badge ${m.alt ? '' : 'pink'}`}>{m.time}</span>
                  </div>
                  <div className="module-bottom">
                    <div className="module-name">{m.label}</div>
                    <div className="module-meta">{pct}% readiness {pct >= 60 ? '• pass zone' : pct > 0 ? '• build up' : '• not started'}</div>
                    <div className="module-bar"><div className="module-bar-fill" style={{ width: `${pct}%` }} /></div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* PLAN + SETTINGS - White/content area */}
      <section className="section-pink" style={{ paddingTop: 0 }}>
        <div className="section-inner">
          <div className="grid-2">
            <div className="card">
              <div className="card-header">
                <div>
                  <div className="card-title">Today's Study Plan</div>
                  <div className="card-sub">{today} · auto-built around your weakest module and daily minutes.</div>
                </div>
                <span className={`badge ${phase.tone === 'danger' ? 'badge-danger' : phase.tone === 'warn' ? 'badge-warn' : 'badge-ok'}`}>{phase.tone === 'danger' ? 'Endspurt' : phase.tone === 'warn' ? 'Hot phase' : 'Build phase'}</span>
              </div>
              <div className="notice notice-accent mb-16">
                <strong>What to do next:</strong> {MODULE_LABELS[next.module]} — {next.title}
              </div>
              {dueCount === 0 && (
                <div className="notice mb-16">
                  <strong>No reviews due yet</strong> — finish your first lesson to unlock flashcards.
                </div>
              )}
              <ul className="plan-list">
                {plan.map((task) => {
                  const done = doneTasks.has(task.id);
                  return (
                    <li key={task.id} className={done ? 'plan-item done' : 'plan-item'}>
                      <input className="plan-check" type="checkbox" checked={done} onChange={() => toggleTask(task.id, task.minutes)} aria-label={`Done: ${task.title}`} />
                      <div style={{ minWidth: 0 }}>
                    <div className="plan-module">{MODULE_LABELS[task.module]} {task.kind === 'dw' ? '• DW BONUS' : ''}</div>
                        <div className="plan-title">{task.title}</div>
                        <div className="plan-detail">{task.detail}</div>
                        <div className="mt-8" style={{display:'flex', gap:12, flexWrap:'wrap', alignItems:'center'}}>
                          <Link to={task.route} className="small" style={{fontWeight:700}}>Open module →</Link>
                          {task.externalUrl && <a href={task.externalUrl} target="_blank" rel="noopener noreferrer" className="small" style={{fontWeight:700}}>Open on DW ↗</a>}
                        </div>
                      </div>
                      <div className="plan-meta">{task.minutes} MIN</div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="card">
              <div className="card-header">
                <div>
                  <div className="card-title">Plan Settings</div>
                  <div className="card-sub">Your schedule adapts automatically to exam date and available time.</div>
                </div>
              </div>
              <div className="field">
                <label htmlFor="examDate">Exam date</label>
                <input id="examDate" type="date" value={state.settings.examDate} onChange={(e) => setExamDate(e.target.value)} />
              </div>
              <div className="field">
                <label>Daily study time</label>
                <div className="btn-row">
                  {([30, 60, 90] as const).map((m) => (
                    <button key={m} className={state.settings.dailyMinutes === m ? 'btn btn-primary' : 'btn'} onClick={() => setDailyMinutes(m)}>
                      {m} MIN
                    </button>
                  ))}
                </div>
                <div className="field-hint">30 min = 2 tasks · 60 min = 3 tasks · 90 min = 4 tasks</div>
              </div>
              <hr className="divider" />
              <div className="field" style={{marginBottom:0}}>
                <label>Weakest module (auto)</label>
                <div className="notice notice-accent">
                  <strong>{MODULE_LABELS[weak]}</strong> is currently your weakest area ({readinessPercent(state, weak)}%). The plan prioritizes it.
                </div>
              </div>
              <div className="mt-16">
                <Link to="/einstellungen" className="btn">Settings & Backup</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pink" style={{ paddingTop: 0 }}>
        <div className="section-inner">
          <NotionNotesHub />
        </div>
      </section>
    </div>
  );
}
