import { useMemo, useState } from 'react';
import { useApp } from '../hooks/useAppState';
import { GRAMMAR_TOPICS } from '../data/grammatik';
import { uid } from '../utils/storage';
import { defaultCardState, defaultUnlockedCardState } from '../utils/srs';
import { SRS_CARDS } from '../data/srsCards';
import { ModuleKey } from '../types';
import { playClick, playCorrect, playWrong, playComplete } from '../utils/sounds';
import CopyForNotionButton from '../components/CopyForNotionButton';
import { lessonToMarkdown } from '../utils/notionExport';

function normalize(s: string) {
  return s.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[„"‚'`]/g, '"').replace(/\s+([.,!?;:])/g, '$1');
}
function isCorrect(answer: string, expected: string) {
  const a = normalize(answer).replace(/[.!?]$/, '');
  const b = normalize(expected).replace(/[.!?]$/, '');
  return a === b;
}

const STEPS = [
  { n: 1, key: 'learn', label: 'Lernen' },
  { n: 2, key: 'examples', label: 'Beispiele' },
  { n: 3, key: 'practice', label: 'Üben' },
  { n: 4, key: 'recap', label: 'Zusammenfassung' },
] as const;

export default function Grammatik() {
  const { state, update, recordStudy } = useApp();
  const [activeId, setActiveId] = useState(GRAMMAR_TOPICS[0].id);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [showResult, setShowResult] = useState(false);
  const [msg, setMsg] = useState('');

  // custom note/exercise
  const [noteTitle, setNoteTitle] = useState('');
  const [noteModule, setNoteModule] = useState<ModuleKey | 'allgemein'>('grammatik');
  const [noteContent, setNoteContent] = useState('');
  const [exTitle, setExTitle] = useState('');
  const [exPrompt, setExPrompt] = useState('');
  const [exAnswer, setExAnswer] = useState('');
  const [exExplanation, setExExplanation] = useState('');

  const topic = useMemo(() => GRAMMAR_TOPICS.find((t) => t.id === activeId)!, [activeId]);
  const progress = state.lessonProgress[topic.id] || { completedSteps: [] };

  const markStep = (n: number) => {
    update((prev) => {
      const prevP = prev.lessonProgress[topic.id] || { completedSteps: [] };
      const completedSteps = Array.from(new Set([...prevP.completedSteps, n])).sort((a, b) => a - b);
      const done = [1, 2, 3, 4].every((x) => completedSteps.includes(x));
      return { lessonProgress: { ...prev.lessonProgress, [topic.id]: { ...prevP, completedSteps, completedAt: done ? new Date().toISOString() : prevP.completedAt } } };
    });
  };

  const selectTopic = (id: string) => {
    playClick();
    setActiveId(id); setStep(1); setAnswers({}); setChecked({}); setShowResult(false); setMsg('');
  };

  const total = topic.drills.length;
  const score = topic.drills.filter((d) => isCorrect(answers[d.id] || '', d.answer)).length;

  const check = () => {
    const next: Record<string, boolean> = {};
    topic.drills.forEach((d) => { next[d.id] = true; });
    const finalScore = topic.drills.filter((d) => isCorrect(answers[d.id] || '', d.answer)).length;
    setChecked(next); setShowResult(true); markStep(3);
    recordStudy('grammatik', finalScore, total, `grammatik-${topic.id}`);
    if (finalScore === total) playComplete();
    else if (finalScore / total >= 0.6) playCorrect();
    else playWrong();
  };

  const unlockLessonCards = (prev: any) => {
    const srsStates = { ...(prev.srsStates || {}) };
    const now = new Date();
    const off = now.getTimezoneOffset();
    const today = new Date(now.getTime() - off * 60000).toISOString().slice(0, 10);
    // Unlock pre-populated SRS cards linked to this lesson.
    SRS_CARDS.filter((c) => c.lessonId === topic.id).forEach((c) => {
      const existing = srsStates[c.id];
      srsStates[c.id] = { ...(existing || defaultUnlockedCardState()), unlocked: true, nextReviewDate: existing?.nextReviewDate || today };
    });
    // Also unlock any custom cards tied to this lesson.
    (prev.customSrsCards || []).filter((c: any) => c.lessonId === topic.id).forEach((c: any) => {
      const existing = srsStates[c.id];
      srsStates[c.id] = { ...(existing || defaultUnlockedCardState()), unlocked: true, nextReviewDate: existing?.nextReviewDate || today };
    });
    return srsStates;
  };

  const addToSrs = () => {
    update((prev) => {
      const prevP = prev.lessonProgress[topic.id] || { completedSteps: [] };
      const srsStates = unlockLessonCards(prev);
      return {
        srsStates,
        lessonProgress: { ...prev.lessonProgress, [topic.id]: { ...prevP, completedSteps: Array.from(new Set([...prevP.completedSteps, 4])), addedToSrs: true, completedAt: prevP.completedAt || new Date().toISOString() } },
      };
    });
    setMsg('Lesson cards unlocked for SRS review.'); window.setTimeout(() => setMsg(''), 2500);
  };

  const addNote = () => {
    if (!noteTitle.trim() || !noteContent.trim()) return;
    update((prev) => ({ customNotes: [{ id: uid('note'), title: noteTitle.trim(), module: noteModule, content: noteContent.trim(), createdAt: new Date().toISOString() }, ...prev.customNotes] }));
    setNoteTitle(''); setNoteContent(''); setMsg('Notiz gespeichert.'); window.setTimeout(() => setMsg(''), 2000);
  };
  const addExercise = () => {
    if (!exTitle.trim() || !exPrompt.trim() || !exAnswer.trim()) return;
    update((prev) => ({ customExercises: [{ id: uid('ex'), module: 'grammatik', title: exTitle.trim(), prompt: exPrompt.trim(), answer: exAnswer.trim(), explanation: exExplanation.trim() || undefined, createdAt: new Date().toISOString() }, ...prev.customExercises] }));
    setExTitle(''); setExPrompt(''); setExAnswer(''); setExExplanation(''); setMsg('Eigene Übung gespeichert.'); window.setTimeout(() => setMsg(''), 2000);
  };

  const stepDone = (n: number) => progress.completedSteps.includes(n);

  return (
    <div className="page-wrap">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-kicker">Classroom Mode</div>
            <h1>Grammatik & Wortschatz</h1>
            <p className="page-lead">Teacher-led B2 lessons: learn the rule, see guided examples, practice from easy to exam-level, then add the rule to spaced repetition.</p>
          </div>
        </div>
      </div>

      <div className="card mb-24">
        <div className="card-header">
          <div>
            <div className="card-title">Choose a lesson</div>
            <div className="card-sub">Each topic follows the same classroom rhythm: Lernen → Beispiele → Üben → Zusammenfassung.</div>
          </div>
        </div>
        <div className="btn-row">
          {GRAMMAR_TOPICS.map((t) => (
            <button key={t.id} className={t.id === activeId ? 'btn btn-primary btn-sm' : 'btn btn-sm'} onClick={() => selectTopic(t.id)}>
              {t.title} {state.lessonProgress[t.id]?.completedAt ? '✓' : ''}
            </button>
          ))}
        </div>
      </div>

      <div className="card mb-24">
        <div className="card-header">
          <div>
            <div className="page-kicker">B2 Grammar Lesson</div>
            <div className="card-title" style={{ fontSize: '1.35rem' }}>{topic.title}</div>
            <div className="card-sub">{topic.goal}</div>
          </div>
          <div className="btn-row">
            <span className="badge badge-accent">{progress.completedSteps.length}/4 STEPS</span>
            <CopyForNotionButton getText={() => lessonToMarkdown(topic)} />
          </div>
        </div>

        <div className="progress-track mb-16" aria-label="Lesson progress"><div className="progress-fill ok" style={{ width: `${(progress.completedSteps.length / 4) * 100}%` }} /></div>
        <div className="btn-row mb-16">
          {STEPS.map((s) => (
            <button key={s.n} className={step === s.n ? 'pill-btn pill-btn-solid btn-sm' : 'pill-btn btn-sm'} onClick={() => { playClick(); setStep(s.n as 1|2|3|4); }}>
              {s.n}. {s.label} {stepDone(s.n) ? '✓' : ''}
            </button>
          ))}
        </div>
        {msg && <div className="notice notice-accent mb-16">{msg}</div>}

        {step === 1 && (
          <div>
            <div className="notice mb-16"><strong>When Goethe B2 uses this:</strong> {topic.examUse}</div>
            <div className="grid-2">
              <div>
                <h3>Formula / Structure</h3>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-body)', fontSize: '0.9rem' }}>
                    <thead>
                      <tr>{['Use', 'Pattern', 'Note'].map((h) => <th key={h} style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid var(--border-color)', color: 'var(--text-primary)' }}>{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {topic.formulaTable.map((r, i) => (
                        <tr key={i}>
                          <td style={{ padding: '10px', borderBottom: '1px solid color-mix(in srgb, var(--border-color) 20%, transparent)', fontWeight: 700 }}>{r.label}</td>
                          <td style={{ padding: '10px', borderBottom: '1px solid color-mix(in srgb, var(--border-color) 20%, transparent)' }}>{r.pattern}</td>
                          <td style={{ padding: '10px', borderBottom: '1px solid color-mix(in srgb, var(--border-color) 20%, transparent)', color: 'var(--ink-muted)' }}>{r.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>Common B2 Mistake vs. Correct</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {topic.commonMistakes.map((m, i) => (
                    <div key={i} className="notice" style={{ margin: 0 }}>
                      <div style={{ color: 'var(--danger)', fontWeight: 700 }}>✕ {m.wrong}</div>
                      <div style={{ color: 'var(--ok)', fontWeight: 700, marginTop: 6 }}>✓ {m.correct}</div>
                      <div className="small mt-8">{m.why}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="btn-row mt-24">
              <button className="pill-btn pill-btn-solid" onClick={() => { playClick(); markStep(1); setStep(2); }}>Next: Beispiele →</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3>Guided examples</h3>
            <p className="small muted mb-16">See the rule in realistic B2 context. Notice the highlighted structure and why it works.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {topic.guidedExamples.map((ex, i) => (
                <div key={i} className="notice" style={{ margin: 0 }}>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--text-primary)', fontWeight: 600 }}>{ex.de}</div>
                  <div className="mt-8"><span className="badge badge-warn">Focus</span> <span className="small" style={{ marginLeft: 8 }}>{ex.focus}</span></div>
                  <div className="small mt-8"><strong style={{ color: 'var(--text-primary)' }}>Why this works:</strong> {ex.why}</div>
                </div>
              ))}
            </div>
            <div className="btn-row mt-24">
              <button className="btn" onClick={() => { playClick(); setStep(1); }}>← Back</button>
              <button className="pill-btn pill-btn-solid" onClick={() => { playClick(); markStep(2); setStep(3); }}>Next: Üben →</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3>Scaffolded practice</h3>
            <p className="small muted mb-16">Start with easy recognition, then move to exam-level production. Read the feedback carefully.</p>
            {showResult && (
              <div className={score / total >= 0.6 ? 'result-banner good' : 'result-banner bad'}>
                <strong>Ergebnis: {score}/{total}</strong> ({Math.round((score / total) * 100)}%). {score / total >= 0.8 ? 'Strong — add to SRS and move on.' : score / total >= 0.6 ? 'Solid. Review the explanations for mistakes.' : 'Review Step 1 and try again.'}
              </div>
            )}
            {topic.drills.map((d, idx) => {
              const a = answers[d.id] || '';
              const done = checked[d.id];
              const ok = isCorrect(a, d.answer);
              return (
                <div key={d.id} className="question-block">
                  <div className="question-prompt">{idx + 1}. <span className="badge" style={{ marginRight: 8 }}>{d.difficulty}</span>{d.prompt}</div>
                  {d.options ? (
                    <div>
                      {d.options.map((opt) => {
                        let cls = 'option-label';
                        if (a === opt) cls += ' selected';
                        if (done && isCorrect(opt, d.answer)) cls += ' correct';
                        if (done && a === opt && !ok) cls += ' incorrect';
                        return (
                          <label key={opt} className={cls}>
                            <input type="radio" name={d.id} checked={a === opt} onChange={() => !done && setAnswers((p) => ({ ...p, [d.id]: opt }))} disabled={done} />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  ) : (
                    <input className="drill-input" type="text" value={a} onChange={(e) => setAnswers((p) => ({ ...p, [d.id]: e.target.value }))} placeholder="Your answer..." disabled={done} />
                  )}
                  {done && <div className="explanation"><strong>{ok ? 'Correct.' : `Not quite. Answer: ${d.answer}`}</strong> {d.explanation}</div>}
                </div>
              );
            })}
            <div className="btn-row mt-24">
              <button className="btn" onClick={() => { playClick(); setStep(2); }}>← Back</button>
              {!showResult ? <button className="pill-btn pill-btn-solid" onClick={check}>Check answers</button> : <button className="pill-btn pill-btn-solid" onClick={() => { playClick(); markStep(3); setStep(4); }}>Next: Zusammenfassung →</button>}
              {showResult && <button className="btn" onClick={() => { playClick(); setAnswers({}); setChecked({}); setShowResult(false); }}>Try again</button>}
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h3>Recap & SRS</h3>
            <div className="notice notice-accent mb-16">
              <strong>Cheat sheet</strong>
              <ul className="rule-list mt-8">{topic.recap.map((r, i) => <li key={i}>{r}</li>)}</ul>
            </div>
            <div className="card" style={{ boxShadow: 'none', marginBottom: 16 }}>
              <div className="card-title" style={{ fontSize: '0.95rem' }}>Add key rules to SRS</div>
              <p className="small muted mt-8">Unlocks this lesson's flashcards in SRS (learn first, then review). Cards appear in "Wiederholen" only after lesson completion.</p>
              <div className="mt-16">
                {topic.srsSeeds.map((s, i) => (
                  <div key={i} className="plan-item" style={{ marginBottom: 8 }}>
                    <div style={{ minWidth: 0 }}>
                      <div className="plan-title" style={{ textTransform: 'none' }}>{s.front}</div>
                      <div className="plan-detail">{s.back}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="btn-row mt-16">
                <button className="btn" onClick={() => { playClick(); setStep(3); }}>← Back</button>
                <button className="pill-btn pill-btn-solid" onClick={() => { addToSrs(); playComplete(); }}>Unlock / Add to Reviews</button>
                <button className="btn" onClick={() => { update((prev) => { const prevP = prev.lessonProgress[topic.id] || { completedSteps: [] }; return { srsStates: unlockLessonCards(prev), lessonProgress: { ...prev.lessonProgress, [topic.id]: { ...prevP, completedSteps: Array.from(new Set([...prevP.completedSteps, 4])), completedAt: prevP.completedAt || new Date().toISOString() } } }; }); playComplete(); setMsg('Lesson completed. Related flashcards unlocked.'); window.setTimeout(() => setMsg(''), 2500); }}>Mark lesson complete</button>
                <CopyForNotionButton getText={() => lessonToMarkdown(topic)} label="COPY LESSON FOR NOTION" />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="grid-2 section-gap">
        <div className="card">
          <div className="card-header"><div><div className="card-title">Eigene Notiz hinzufügen</div><div className="card-sub">For notes from your textbook.</div></div></div>
          <div className="field"><label>Titel</label><input type="text" value={noteTitle} onChange={(e) => setNoteTitle(e.target.value)} placeholder="z. B. Passiv im Büro-Kontext" /></div>
          <div className="field"><label>Modul</label><select value={noteModule} onChange={(e) => setNoteModule(e.target.value as ModuleKey | 'allgemein')}><option value="grammatik">Grammatik & Wortschatz</option><option value="lesen">Lesen</option><option value="hoeren">Hören</option><option value="schreiben">Schreiben</option><option value="sprechen">Sprechen</option><option value="allgemein">Allgemein</option></select></div>
          <div className="field"><label>Notiz</label><textarea value={noteContent} onChange={(e) => setNoteContent(e.target.value)} placeholder="Regel, Beispiele, typische Fehler..." /></div>
          <button className="btn btn-primary" onClick={addNote} disabled={!noteTitle.trim() || !noteContent.trim()}>Notiz speichern</button>
        </div>

        <div className="card">
          <div className="card-header"><div><div className="card-title">Eigene Übung hinzufügen</div><div className="card-sub">Create your own drill from your book.</div></div></div>
          <div className="field"><label>Titel</label><input type="text" value={exTitle} onChange={(e) => setExTitle(e.target.value)} placeholder="z. B. Konjunktiv II Übung 1" /></div>
          <div className="field"><label>Aufgabe / Frage</label><textarea value={exPrompt} onChange={(e) => setExPrompt(e.target.value)} placeholder="z. B. Wenn ich mehr Zeit ___, würde ich..." style={{ minHeight: 80 }} /></div>
          <div className="field"><label>Richtige Antwort</label><input type="text" value={exAnswer} onChange={(e) => setExAnswer(e.target.value)} placeholder="z. B. hätte" /></div>
          <div className="field"><label>Erklärung (optional)</label><input type="text" value={exExplanation} onChange={(e) => setExExplanation(e.target.value)} placeholder="Why is this right?" /></div>
          <button className="btn btn-primary" onClick={addExercise} disabled={!exTitle.trim() || !exPrompt.trim() || !exAnswer.trim()}>Übung speichern</button>
        </div>
      </div>

      {(state.customNotes.length > 0 || state.customExercises.length > 0) && (
        <div className="grid-2 section-gap">
          <div className="card">
            <div className="card-header"><div><div className="card-title">Meine Notizen</div></div></div>
            {state.customNotes.length === 0 ? <div className="empty">Noch keine Notizen.</div> : state.customNotes.map((n) => (
              <div key={n.id} className="notice mb-8">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}><div><strong>{n.title}</strong> <span className="badge" style={{ marginLeft: 8 }}>{n.module}</span></div><button className="btn btn-sm" onClick={() => update((p) => ({ customNotes: p.customNotes.filter((x) => x.id !== n.id) }))}>Löschen</button></div>
                <div className="mt-8 small" style={{ whiteSpace: 'pre-wrap' }}>{n.content}</div>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="card-header"><div><div className="card-title">Meine Übungen</div></div></div>
            {state.customExercises.length === 0 ? <div className="empty">Noch keine eigenen Übungen.</div> : state.customExercises.map((ex) => (
              <CustomExerciseCard key={ex.id} ex={ex} onDelete={() => update((p) => ({ customExercises: p.customExercises.filter((x) => x.id !== ex.id) }))} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function CustomExerciseCard({ ex, onDelete }: { ex: { id: string; title: string; prompt: string; answer: string; explanation?: string }; onDelete: () => void }) {
  const [a, setA] = useState('');
  const [show, setShow] = useState(false);
  const ok = normalize(a) === normalize(ex.answer);
  return (
    <div className="notice mb-8">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}><strong>{ex.title}</strong><button className="btn btn-sm" onClick={onDelete}>Löschen</button></div>
      <div className="mt-8 small">{ex.prompt}</div>
      <div className="btn-row mt-8">
        <input type="text" value={a} onChange={(e) => setA(e.target.value)} placeholder="Antwort..." style={{ maxWidth: 320 }} />
        <button className="btn btn-sm" onClick={() => setShow(true)}>Prüfen</button>
      </div>
      {show && <div className="mt-8 small"><strong style={{ color: ok ? 'var(--ok)' : 'var(--danger)' }}>{ok ? 'Richtig.' : `Lösung: ${ex.answer}`}</strong> {ex.explanation ? ` — ${ex.explanation}` : ''}</div>}
    </div>
  );
}
