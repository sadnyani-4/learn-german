import { useEffect, useMemo, useState } from 'react';
import { useApp } from '../hooks/useAppState';
import { LESEN_SETS } from '../data/lesen';
import { LESEN_SETS_EXTRA } from '../data/lesen_extra';
import { LesenSet } from '../data/lesen';
import { getDWResourcesByModule } from '../data/dwResources';
import { uid } from '../utils/storage';
import { defaultCardState } from '../utils/srs';
import { playClick, playCorrect, playWrong, playComplete, playTimerDone } from '../utils/sounds';
import CopyForNotionButton from '../components/CopyForNotionButton';
import { dwMissionToMarkdown } from '../utils/notionExport';

const ALL: LesenSet[] = [...LESEN_SETS, ...LESEN_SETS_EXTRA];

const TEIL_LABELS: Record<number, string> = {
  1: 'Teil 1 – Zuordnung (Meinungen)',
  2: 'Teil 2 – Textlücke',
  3: 'Teil 3 – Detailverständnis',
  4: 'Teil 4 – Leserkommentare',
  5: 'Teil 5 – Regeln zuordnen',
};

export default function Lesen() {
  const { state, recordStudy, update } = useApp();
  const [activeId, setActiveId] = useState(ALL[0].id);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [timed, setTimed] = useState(false);
  const [minutesLeft, setMinutesLeft] = useState(65);
  const [timerRunning, setTimerRunning] = useState(false);

  const set = useMemo(() => ALL.find((s) => s.id === activeId)!, [activeId]);
  const existing = state.completedExercises[set.id];

  useEffect(() => {
    if (!timerRunning) return;
    const t = window.setInterval(() => {
      setMinutesLeft((m) => {
        if (m <= 1) {
          window.clearInterval(t);
          setTimerRunning(false);
          playTimerDone();
          return 0;
        }
        return m - 1;
      });
    }, 60000);
    return () => window.clearInterval(t);
  }, [timerRunning]);

  const onSelectSet = (id: string) => {
    setActiveId(id);
    setAnswers({});
    setSubmitted(false);
    setTimerRunning(false);
    setMinutesLeft(65);
  };

  const total = set.questions.length;
  const correctCount = set.questions.filter((q) => answers[q.id] === q.correct).length;

  const submit = () => {
    const finalScore = set.questions.filter((q) => answers[q.id] === q.correct).length;
    setSubmitted(true);
    setTimerRunning(false);
    recordStudy('lesen', finalScore, total, set.id, answers);
    if (finalScore === total) playComplete();
    else if (finalScore / total >= 0.6) playCorrect();
    else playWrong();
  };

  const reset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const groups = [1, 2, 3, 4, 5] as const;

  return (
    <div className="page-wrap">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-kicker">Modul</div>
            <h1>Lesen</h1>
            <p className="page-lead">Prüfungsformat: 65 Minuten, 5 Teile. Üben Sie gezielt nach Teil oder als realistische Übung. Lesen Sie Erklärungen, um das Muster hinter richtigen Antworten zu verstehen.</p>
          </div>
          <div className="btn-row">
            <span className="badge badge-accent">65 Min. Prüfungszeit</span>
            <label className="small muted" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="checkbox" checked={timed} onChange={(e) => { setTimed(e.target.checked); setMinutesLeft(65); setTimerRunning(false); }} />
              Timer-Modus
            </label>
          </div>
        </div>
      </div>

      {timed && (
        <div className="card mb-24" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div>
            <div className="stat-label">Verbleibende Zeit (Prüfungsmodus)</div>
            <div className={minutesLeft <= 5 ? 'timer danger' : minutesLeft <= 15 ? 'timer warn' : 'timer'}>{String(minutesLeft).padStart(2, '0')}:00</div>
          </div>
          <div className="btn-row">
             {!timerRunning ? <button className="btn btn-primary" onClick={() => { playClick(); setTimerRunning(true); }} disabled={minutesLeft === 0}>Timer starten</button> : <button className="btn" onClick={() => { playClick(); setTimerRunning(false); }}>Pause</button>}
            <button className="btn" onClick={() => { playClick(); setMinutesLeft(65); setTimerRunning(false); }}>Zurücksetzen</button>
          </div>
        </div>
      )}

      <div className="card mb-24">
        <div className="card-header">
          <div>
            <div className="card-title">Übungssatz wählen</div>
            <div className="card-sub">Mindestens 2 vollständige Übungssets pro Teil. Ihr Ergebnis wird lokal gespeichert.</div>
          </div>
        </div>
        {groups.map((g) => (
          <div key={g} style={{ marginBottom: 14 }}>
            <div className="small muted" style={{ fontWeight: 700, marginBottom: 6 }}>{TEIL_LABELS[g]}</div>
            <div className="btn-row">
              {ALL.filter((s) => s.teil === g).map((s) => (
                <button key={s.id} className={s.id === activeId ? 'btn btn-primary btn-sm' : 'btn btn-sm'} onClick={() => { playClick(); onSelectSet(s.id); }}>
                  {s.title.replace(/^Teil \d+:\s*/, '')}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <div className="page-kicker">Teil {set.teil}</div>
            <div className="card-title" style={{ fontSize: '1.2rem' }}>{set.title}</div>
            <div className="card-sub">{set.instruction}</div>
          </div>
          <div>
            {existing && <span className="badge badge-ok">Zuletzt: {existing.score}/{existing.total}</span>}
          </div>
        </div>

        {submitted && (
          <div className={correctCount / total >= 0.6 ? 'result-banner good' : 'result-banner bad'}>
            <strong>Ergebnis: {correctCount} / {total}</strong> ({Math.round((correctCount / total) * 100)}%)
            {correctCount / total >= 0.75 ? ' — Sehr gut. Dieses Format sitzt.' : correctCount / total >= 0.6 ? ' — Bestehensniveau. Arbeiten Sie an Genauigkeit.' : ' — Unter 60%. Lesen Sie die Erklärungen und wiederholen Sie den Teil.'}
          </div>
        )}

        <div className="exercise-shell">
          <div>
            <h3>Text / Material</h3>
            {set.text && <div className="reading-text" style={{ marginTop: 12 }}>{set.text}</div>}
            {set.sharedOptions && set.sharedOptions.length > 0 && (
              <div className="mt-16">
                <h3>Optionen</h3>
                <ul className="example-list mt-8">
                  {set.sharedOptions.map((o) => (
                    <li key={o.id}><span className="example-de">{o.id}</span> <span style={{ marginLeft: 8 }}>{o.text}</span></li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div>
            <h3>Aufgaben</h3>
            {set.questions.map((q, idx) => {
              const opts = q.options.length > 0 ? q.options : (set.sharedOptions || []);
              const chosen = answers[q.id];
              const isCorrect = chosen === q.correct;
              return (
                <div key={q.id} className="question-block">
                  <div className="question-prompt">{idx + 1}. {q.prompt}</div>
                  {opts.map((o) => {
                    let cls = 'option-label';
                    if (chosen === o.id) cls += ' selected';
                    if (submitted && o.id === q.correct) cls += ' correct';
                    if (submitted && chosen === o.id && !isCorrect) cls += ' incorrect';
                    return (
                      <label key={o.id} className={cls}>
                        <input
                          type="radio"
                          name={q.id}
                          value={o.id}
                          checked={chosen === o.id}
                          onChange={() => !submitted && setAnswers((a) => ({ ...a, [q.id]: o.id }))}
                          disabled={submitted}
                        />
                        <span><strong>{o.id}.</strong> {o.text}</span>
                      </label>
                    );
                  })}
                  {submitted && (
                    <div className="explanation">
                      <strong>{isCorrect ? 'Richtig.' : `Nicht ganz. Richtige Antwort: ${q.correct}.`}</strong> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="btn-row mt-24">
              {!submitted ? (
                <button className="btn btn-primary" onClick={submit} disabled={Object.keys(answers).length === 0}>Antworten prüfen</button>
              ) : (
                <button className="btn btn-primary" onClick={() => { playClick(); reset(); }}>Nochmal versuchen</button>
              )}
              <span className="small muted">{Object.keys(answers).length}/{total} beantwortet</span>
            </div>
          </div>
        </div>
      </div>

      <DWBonusSection module="Lesen" state={state} update={update} />
    </div>
  );
}

function DWBonusSection({ module, state, update }: { module: 'Lesen' | 'Hören'; state: any; update: any }) {
  const resources = getDWResourcesByModule(module);
  const [openNoteId, setOpenNoteId] = useState<string | null>(null);
  return (
    <div className="card section-gap">
      <div className="card-header">
        <div>
          <div className="page-kicker">DW Bonus Missionen</div>
          <div className="card-title">DW Learn German (Fortgeschrittene B1–B2)</div>
          <div className="card-sub">Echte DW-Materialien als Bonus-Training. Öffnet in neuem Tab — kein Embed, kein Scraping. Markiere erledigt und speichere deine Vokabeln lokal.</div>
        </div>
        <span className="badge badge-accent">Extern · DW</span>
      </div>
      <div className="grid-2">
        {resources.map((r) => {
          const prog = state.dwProgress?.[r.id] || { done: false, note: '' };
          const isOpen = openNoteId === r.id;
          return (
            <div key={r.id} className="card" style={{ boxShadow: '3px 3px 0 var(--border-color)', background: prog.done ? 'var(--ok-bg)' : 'var(--bg-card)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start', marginBottom: 12 }}>
                <div className="tag-row">
                  <span className="badge badge-accent">{r.module}</span>
                  <span className="badge">{r.level}</span>
                  <span className="badge badge-warn">{r.estimatedMinutes} MIN</span>
                  {prog.done && <span className="badge badge-ok">DONE</span>}
                </div>
              </div>
              <h3 style={{ fontSize: '1rem', lineHeight: 1.2, marginBottom: 10 }}>{r.title}</h3>
              <p className="small" style={{ color: 'var(--ink-muted)', marginBottom: 10 }}><strong style={{ color: 'var(--text-primary)' }}>Mission:</strong> {r.task}</p>
              <div className="notice" style={{ marginBottom: 14 }}>
                <strong>Goethe-B2-Tipp:</strong> {r.goetheTip}
              </div>
              <div className="btn-row" style={{ marginBottom: 10 }}>
                <a className="pill-btn pill-btn-solid btn-sm" href={r.url} target="_blank" rel="noopener noreferrer">Open on DW ↗</a>
                <button className="btn btn-sm" onClick={() => update((prev: any) => ({
                  dwProgress: { ...(prev.dwProgress || {}), [r.id]: { done: !prog.done, note: prog.note || '', updatedAt: new Date().toISOString() } }
                }))}>{prog.done ? 'Mark undone' : 'Mark done'}</button>
                <button className="btn btn-sm" onClick={() => setOpenNoteId(isOpen ? null : r.id)}>{isOpen ? 'Hide notes' : 'My vocab / notes'}</button>
                <button className="btn btn-sm" onClick={() => update((prev: any) => {
                  const id = uid('srs');
                  const card = { id, deck: 'B2 Redemittel', front: `DW: ${r.title} — key phrase/word?`, back: 'Add your answer here', example: r.task, source: 'DW Bonus', createdAt: new Date().toISOString() };
                  return { customSrsCards: [card, ...(prev.customSrsCards || [])], srsStates: { ...(prev.srsStates || {}), [id]: { ...defaultCardState(), unlocked: true, nextReviewDate: new Date().toISOString().slice(0,10) } } };
                })}>+ SRS</button>
                <CopyForNotionButton getText={() => dwMissionToMarkdown(r, prog.note || '', !!prog.done)} label="COPY FOR NOTION" />
              </div>
              {isOpen && (
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor={`dw-note-${r.id}`}>My Vocab / Notes from this lesson</label>
                  <textarea
                    id={`dw-note-${r.id}`}
                    value={prog.note || ''}
                    placeholder="Neue Wörter, Redemittel, 3-Satz-Zusammenfassung..."
                    onChange={(e) => {
                      const value = e.target.value;
                      update((prev: any) => ({
                        dwProgress: { ...(prev.dwProgress || {}), [r.id]: { done: !!prog.done, note: value, updatedAt: new Date().toISOString() } }
                      }));
                    }}
                    style={{ minHeight: 110 }}
                  />
                  <div className="field-hint">Wird lokal gespeichert (localStorage). Kein Upload.</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
