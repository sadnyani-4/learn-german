import { useEffect, useMemo, useState } from 'react';
import { useApp } from '../hooks/useAppState';
import { SCHREIBEN_PROMPTS, REDEMITTEL, SchreibenPrompt } from '../data/schreiben';
import { uid, todayISO } from '../utils/storage';
import { playClick, playComplete, playTimerDone } from '../utils/sounds';
import CopyForNotionButton from '../components/CopyForNotionButton';
import { schreibenDraftCardToMarkdown, schreibenToMarkdown } from '../utils/notionExport';

function countWords(text: string): number {
  const t = text.trim();
  if (!t) return 0;
  return t.split(/\s+/).length;
}

export default function Schreiben() {
  const { state, update, recordStudy } = useApp();
  const [activeId, setActiveId] = useState(SCHREIBEN_PROMPTS[0].id);
  const [text, setText] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [savedMsg, setSavedMsg] = useState('');

  const prompt = useMemo(() => SCHREIBEN_PROMPTS.find((p) => p.id === activeId)!, [activeId]);
  const words = countWords(text);

  useEffect(() => {
    // load draft if exists
    const draft = state.schreibenDrafts.find((d) => d.promptId === activeId);
    setText(draft?.text || '');
    setChecked({});
    setTimerRunning(false);
    setSecondsLeft(prompt.timeMinutes * 60);
  }, [activeId, prompt.timeMinutes]); // intentionally not depending on drafts to avoid overwrite while typing

  useEffect(() => {
    if (!timerRunning) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) { window.clearInterval(t); setTimerRunning(false); playTimerDone(); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [timerRunning]);

  const wordClass = words === 0 ? '' : (words >= prompt.minWords && words <= prompt.maxWords ? 'ok' : (words < prompt.minWords - 20 || words > prompt.maxWords + 30 ? 'danger' : 'warn'));

  const insertPhrase = (phrase: string) => {
    setText((prev) => {
      const sep = prev.length === 0 || prev.endsWith('\n') || prev.endsWith(' ') ? '' : ' ';
      return prev + sep + phrase;
    });
  };

  const saveDraft = () => {
    const draft = {
      id: uid('draft'),
      teil: prompt.teil,
      promptId: prompt.id,
      text,
      updatedAt: new Date().toISOString(),
      wordCount: words,
    };
    update((prev) => {
      const others = prev.schreibenDrafts.filter((d) => d.promptId !== prompt.id);
      return { schreibenDrafts: [draft, ...others] };
    });
    setSavedMsg('Entwurf gespeichert.');
    window.setTimeout(() => setSavedMsg(''), 2000);
  };

  const markCompleted = () => {
    saveDraft();
    // score as self-assessed completion: 1/1 means "completed" (writing is qualitative)
    recordStudy('schreiben', 1, 1, `schreiben-${prompt.id}-${todayISO()}`);
    setSavedMsg('Als erledigt gespeichert (Selbstübung).');
    playComplete();
    window.setTimeout(() => setSavedMsg(''), 2500);
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const loadDraft = (draftPromptId: string) => {
    const d = state.schreibenDrafts.find((x) => x.promptId === draftPromptId);
    if (d) { setActiveId(d.promptId); setText(d.text); }
  };

  return (
    <div className="page-wrap">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-kicker">Modul</div>
            <h1>Schreiben</h1>
            <p className="page-lead">Prüfungsformat: 75 Minuten, 2 Aufgaben. Teil 1: Forumsbeitrag (~150 Wörter). Teil 2: formelle Nachricht (~100 Wörter). Schreiben Sie klar, vollständig und prüfbar nach Kriterien.</p>
          </div>
          <div className="btn-row">
            <span className="badge badge-accent">75 Min. Prüfungszeit</span>
          </div>
        </div>
      </div>

      <div className="card mb-24">
        <div className="card-header">
          <div>
            <div className="card-title">Aufgabe wählen</div>
            <div className="card-sub">Entwürfe werden lokal gespeichert. Sie können jederzeit weiterarbeiten.</div>
          </div>
        </div>
        <div style={{display:'flex', justifyContent:'space-between', gap:12, alignItems:'flex-start', flexWrap:'wrap'}}>
          <div className="btn-row" style={{flex:1}}>
          {SCHREIBEN_PROMPTS.map((p) => (
            <button key={p.id} className={p.id === activeId ? 'btn btn-primary btn-sm' : 'btn btn-sm'} onClick={() => { playClick(); setActiveId(p.id); }}>
              Teil {p.teil}: {p.title.replace(/^Forum:\s*|^Formelle Nachricht:\s*/, '')}
            </button>
          ))}
          </div>
          <CopyForNotionButton getText={() => schreibenToMarkdown(prompt, text, checked)} />
        </div>
        {state.schreibenDrafts.length > 0 && (
          <div className="mt-16">
            <div className="small muted" style={{ fontWeight: 700, marginBottom: 6 }}>Gespeicherte Entwürfe</div>
            <div style={{display:'flex', flexDirection:'column', gap:8}}>
              {state.schreibenDrafts.map((d) => {
                const p = SCHREIBEN_PROMPTS.find((x) => x.id === d.promptId);
                return (
                  <div key={d.id} style={{display:'flex', gap:8, alignItems:'center', flexWrap:'wrap'}}>
                    <button className="btn btn-sm" onClick={() => { playClick(); loadDraft(d.promptId); }}>{p?.title || d.promptId} ({d.wordCount} W.)</button>
                    <CopyForNotionButton getText={() => schreibenDraftCardToMarkdown(p, d)} label="COPY DRAFT" />
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="split">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="page-kicker">Teil {prompt.teil}</div>
              <div className="card-title">{prompt.title}</div>
              <div className="card-sub">Ziel: ca. {prompt.minWords}–{prompt.maxWords} Wörter · {prompt.timeMinutes} Min.</div>
            </div>
            <div className={secondsLeft <= 60 ? 'timer danger' : secondsLeft <= 300 ? 'timer warn' : 'timer'}>{formatTime(secondsLeft)}</div>
          </div>

          <div className="notice mb-16"><strong>Situation:</strong> {prompt.situation}</div>

          <div className="mb-16">
            <h3>Inhaltspunkte (alle behandeln)</h3>
            <ul className="rule-list mt-8">
              {prompt.taskPoints.map((tp, i) => <li key={i}>{tp}</li>)}
            </ul>
          </div>

          <div className="field">
            <label htmlFor="schreiben-text">Ihr Text</label>
            <textarea id="schreiben-text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Schreiben Sie hier Ihren Text..." style={{ minHeight: 320, fontFamily: 'var(--font-serif)', fontSize: '1rem', lineHeight: 1.8 }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginTop: 8, flexWrap: 'wrap' }}>
              <span className={`word-count ${wordClass}`}>Wörter: {words} (Ziel: {prompt.minWords}–{prompt.maxWords})</span>
              <span className="small muted">{words < prompt.minWords ? `Noch ${prompt.minWords - words} Wörter bis zum Minimum.` : words > prompt.maxWords ? `${words - prompt.maxWords} Wörter über dem Ziel.` : 'Im Zielbereich.'}</span>
            </div>
          </div>

          <div className="btn-row">
            <button className="btn" onClick={() => { playClick(); setTimerRunning((r) => !r); }}>{timerRunning ? 'Timer pausieren' : 'Timer starten'}</button>
            <button className="btn" onClick={() => { playClick(); setSecondsLeft(prompt.timeMinutes * 60); setTimerRunning(false); }}>Timer zurücksetzen</button>
            <button className="btn" onClick={() => { playClick(); saveDraft(); }}>Entwurf speichern</button>
            <button className="btn btn-primary" onClick={markCompleted}>Als erledigt markieren</button>
            {savedMsg && <span className="small muted">{savedMsg}</span>}
          </div>
        </div>

        <div style={{display:'flex', flexDirection:'column', gap: 20}}>
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">Redemittel (klicken zum Einfügen)</div>
                <div className="card-sub">B2-taugliche Formulierungen für Struktur und Stil.</div>
              </div>
            </div>
            {REDEMITTEL.map((group) => (
              <div key={group.category} className="redemittel-group">
                <h4>{group.category}</h4>
                {group.items.map((item, i) => (
                  <button key={i} className="redemittel-chip" onClick={() => insertPhrase(item.de)}>
                    {item.de}{item.note ? <span className="redemittel-note">({item.note})</span> : null}
                  </button>
                ))}
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">Selbst-Check (Goethe-Kriterien)</div>
                <div className="card-sub">Prüfen Sie Ihren Text ehrlich vor dem Speichern.</div>
              </div>
            </div>
            <ul className="checklist">
              {prompt.checklist.map((item, i) => (
                <li key={i}>
                  <input type="checkbox" checked={!!checked[i]} onChange={(e) => setChecked((c) => ({ ...c, [i]: e.target.checked }))} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-16 notice">
              <strong>Modellhinweise:</strong>
              <ul className="rule-list mt-8">
                {prompt.modelHints.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
