import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../hooks/useAppState';
import { HOEREN_SETS, HoerenSet } from '../data/hoeren';
import { getDWResourcesByModule } from '../data/dwResources';
import { uid } from '../utils/storage';
import { defaultCardState } from '../utils/srs';
import { playClick, playCorrect, playWrong, playComplete } from '../utils/sounds';
import CopyForNotionButton from '../components/CopyForNotionButton';
import { dwMissionToMarkdown } from '../utils/notionExport';

const TEIL_LABELS: Record<number, string> = {
  1: 'Teil 1 – Kurze Aussagen/Meldungen',
  2: 'Teil 2 – Interview/Beitrag (Detail)',
  3: 'Teil 3 – Gespräch (Alltag)',
  4: 'Teil 4 – Vortrag (Global/Detail)',
};

export default function Hoeren() {
  const { state, recordStudy, update } = useApp();
  const [activeId, setActiveId] = useState(HOEREN_SETS[0].id);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [playCount, setPlayCount] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [examMode, setExamMode] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const set = useMemo(() => HOEREN_SETS.find((s) => s.id === activeId)!, [activeId]);
  const existing = state.completedExercises[set.id];

  useEffect(() => {
    return () => { window.speechSynthesis?.cancel(); };
  }, []);

  const stop = () => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  };

  const play = () => {
    if (!('speechSynthesis' in window)) {
      alert('Sprachausgabe (Web Speech API) wird in diesem Browser nicht unterstützt. Bitte Chrome/Edge/Safari verwenden.');
      return;
    }
    const limit = examMode ? (set.playLimit ?? 2) : null;
    if (limit !== null && playCount >= limit) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(set.audioText);
    u.lang = 'de-DE';
    u.rate = speed;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    utteranceRef.current = u;
    setSpeaking(true);
    setPlayCount((c) => c + 1);
    window.speechSynthesis.speak(u);
  };

  const pause = () => {
    if (window.speechSynthesis?.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setSpeaking(false);
    }
  };
  const resume = () => {
    if (window.speechSynthesis?.paused) {
      window.speechSynthesis.resume();
      setSpeaking(true);
    }
  };

  const onSelectSet = (id: string) => {
    stop();
    setActiveId(id);
    setAnswers({});
    setSubmitted(false);
    setShowTranscript(false);
    setPlayCount(0);
  };

  const total = set.questions.length;
  const correctCount = set.questions.filter((q) => answers[q.id] === q.correct).length;
  const limit = examMode ? (set.playLimit ?? 2) : null;
  const limitReached = limit !== null && playCount >= limit && !speaking;

  const submit = () => {
    const finalScore = set.questions.filter((q) => answers[q.id] === q.correct).length;
    setSubmitted(true);
    stop();
    recordStudy('hoeren', finalScore, total, set.id, answers);
    if (finalScore === total) playComplete();
    else if (finalScore / total >= 0.6) playCorrect();
    else playWrong();
  };
  const reset = () => { setAnswers({}); setSubmitted(false); setShowTranscript(false); setPlayCount(0); stop(); };

  const groups = [1, 2, 3, 4] as const;

  return (
    <div className="page-wrap">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-kicker">Modul</div>
            <h1>Hören</h1>
            <p className="page-lead">Prüfungsformat: ca. 40 Minuten, 4 Teile. Audio wird über die Web Speech API (de-DE) abgespielt. Nutzen Sie den Prüfungsmodus, um die Abspielanzahl wie in der echten Prüfung zu begrenzen.</p>
          </div>
          <div className="btn-row">
            <span className="badge badge-accent">40 Min. Prüfungszeit</span>
            <label className="small muted" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="checkbox" checked={examMode} onChange={(e) => { setExamMode(e.target.checked); setPlayCount(0); stop(); }} />
              Prüfungsmodus (Abspiellimit)
            </label>
          </div>
        </div>
      </div>

      <div className="card mb-24">
        <div className="card-header">
          <div>
            <div className="card-title">Hörset wählen</div>
            <div className="card-sub">2 Sets pro Teil. Transcript erst nach dem eigenen Versuch öffnen.</div>
          </div>
        </div>
        {groups.map((g) => (
          <div key={g} style={{ marginBottom: 14 }}>
            <div className="small muted" style={{ fontWeight: 700, marginBottom: 6 }}>{TEIL_LABELS[g]}</div>
            <div className="btn-row">
              {HOEREN_SETS.filter((s) => s.teil === g).map((s) => (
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
          <div>{existing && <span className="badge badge-ok">Zuletzt: {existing.score}/{existing.total}</span>}</div>
        </div>

        <div className="notice mb-16">
          <strong>Audio-Steuerung:</strong> Die Audioausgabe nutzt die Stimme Ihres Browsers für Deutsch (de-DE). Für beste Qualität verwenden Sie Chrome/Edge. 
          {examMode ? <span> Prüfungsmodus aktiv: Dieses Set darf {set.playLimit ?? 2}× abgespielt werden.</span> : <span> Übungsmodus: unbegrenztes Abspielen.</span>}
        </div>

        <div className="btn-row mb-16">
          <button className="btn btn-primary" onClick={() => { playClick(); play(); }} disabled={speaking || (limit !== null && playCount >= limit)}>
            {speaking ? 'Läuft…' : '▶ Abspielen'}
          </button>
          <button className="btn" onClick={() => { playClick(); pause(); }} disabled={!speaking}>Pause</button>
          <button className="btn" onClick={() => { playClick(); resume(); }} disabled={speaking}>Fortsetzen</button>
          <button className="btn" onClick={() => { playClick(); stop(); }}>Stopp</button>
          <span className="small muted">Wiedergaben: {playCount}{limit !== null ? ` / ${limit}` : ' (frei)'}</span>
          <label className="small muted" style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 'auto' }}>
            Tempo
            <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))} style={{ width: 110, padding: '7px 8px' }}>
              <option value={0.8}>0.8× (langsam)</option>
              <option value={1}>1.0× (normal)</option>
            </select>
          </label>
        </div>
        {limitReached && <div className="notice mb-16" style={{ borderColor: 'var(--warn)', background: 'var(--warn-bg)' }}><strong>Abspiellimit erreicht.</strong> In der echten Prüfung wäre hier kein weiteres Abspielen möglich. Sie können den Prüfungsmodus deaktivieren, um weiter zu üben.</div>}

        {submitted && (
          <div className={correctCount / total >= 0.6 ? 'result-banner good' : 'result-banner bad'}>
            <strong>Ergebnis: {correctCount} / {total}</strong> ({Math.round((correctCount / total) * 100)}%)
            {correctCount / total >= 0.75 ? ' — Sehr gut.' : correctCount / total >= 0.6 ? ' — Bestehensniveau. Achten Sie auf Details und Signalwörter.' : ' — Unter 60%. Hören Sie noch einmal mit Transkript und markieren Sie Schlüsselinformationen.'}
          </div>
        )}

        <div className="exercise-shell">
          <div>
            <h3>Fragen</h3>
            {set.questions.map((q, idx) => {
              const chosen = answers[q.id];
              const isCorrect = chosen === q.correct;
              return (
                <div key={q.id} className="question-block">
                  <div className="question-prompt">{idx + 1}. {q.prompt}</div>
                  {q.options.map((o) => {
                    let cls = 'option-label';
                    if (chosen === o.id) cls += ' selected';
                    if (submitted && o.id === q.correct) cls += ' correct';
                    if (submitted && chosen === o.id && !isCorrect) cls += ' incorrect';
                    return (
                      <label key={o.id} className={cls}>
                        <input type="radio" name={q.id} value={o.id} checked={chosen === o.id}
                          onChange={() => !submitted && setAnswers((a) => ({ ...a, [q.id]: o.id }))} disabled={submitted} />
                        <span><strong>{o.id}.</strong> {o.text}</span>
                      </label>
                    );
                  })}
                  {submitted && <div className="explanation"><strong>{isCorrect ? 'Richtig.' : `Richtige Antwort: ${q.correct}.`}</strong> {q.explanation}</div>}
                </div>
              );
            })}
            <div className="btn-row mt-24">
              {!submitted ? <button className="btn btn-primary" onClick={submit} disabled={Object.keys(answers).length === 0}>Antworten prüfen</button>
                : <button className="btn btn-primary" onClick={() => { playClick(); reset(); }}>Nochmal versuchen</button>}
              <span className="small muted">{Object.keys(answers).length}/{total} beantwortet</span>
            </div>
          </div>

          <div>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:12}}>
              <h3>Transkript & Wortschatz</h3>
              <button className="btn btn-sm" onClick={() => setShowTranscript((v) => !v)}>{showTranscript ? 'Transkript ausblenden' : 'Transkript anzeigen'}</button>
            </div>
            {!showTranscript ? (
              <div className="notice mt-16">Öffnen Sie das Transkript erst nach Ihrem ersten Hörversuch. So trainieren Sie echtes Prüfungsverhalten.</div>
            ) : (
              <div className="mt-16">
                <div className="reading-text" style={{fontSize:'0.92rem', lineHeight:1.75}}>{set.transcript}</div>
              </div>
            )}
            <div className="mt-24">
              <h3>Wortschatz-Hilfen</h3>
              <ul className="example-list mt-8">
                {set.vocabulary.map((v) => (
                  <li key={v.word}><span className="example-de">{v.word}</span><span className="example-note">— {v.meaning}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <DWBonusSection module="Hören" state={state} update={update} />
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
