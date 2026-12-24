import { useEffect, useMemo, useState } from 'react';
import { useApp } from '../hooks/useAppState';
import { SPRECHEN_CARDS } from '../data/sprechen';
import { todayISO } from '../utils/storage';
import { playClick, playComplete, playTimerDone } from '../utils/sounds';

function formatTime(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function Sprechen() {
  const { state, recordStudy, update } = useApp();
  const [activeId, setActiveId] = useState(SPRECHEN_CARDS[0].id);
  const [prepSeconds, setPrepSeconds] = useState(15 * 60);
  const [prepRunning, setPrepRunning] = useState(false);
  const [speakSeconds, setSpeakSeconds] = useState(4 * 60);
  const [speakRunning, setSpeakRunning] = useState(false);
  const [notes, setNotes] = useState('');
  const [tab, setTab] = useState<1 | 2>(1);

  const card = useMemo(() => SPRECHEN_CARDS.find((c) => c.id === activeId)!, [activeId]);
  const cards = SPRECHEN_CARDS.filter((c) => c.teil === tab);

  useEffect(() => {
    if (!prepRunning) return;
    const t = window.setInterval(() => {
      setPrepSeconds((s) => { if (s <= 1) { window.clearInterval(t); setPrepRunning(false); playTimerDone(); return 0; } return s - 1; });
    }, 1000);
    return () => window.clearInterval(t);
  }, [prepRunning]);

  useEffect(() => {
    if (!speakRunning) return;
    const t = window.setInterval(() => {
      setSpeakSeconds((s) => { if (s <= 1) { window.clearInterval(t); setSpeakRunning(false); playTimerDone(); return 0; } return s - 1; });
    }, 1000);
    return () => window.clearInterval(t);
  }, [speakRunning]);

  const selectCard = (id: string) => {
    setActiveId(id);
    setPrepSeconds(15 * 60);
    setPrepRunning(false);
    setSpeakSeconds(4 * 60);
    setSpeakRunning(false);
    setNotes('');
  };

  const switchTab = (t: 1 | 2) => {
    setTab(t);
    const first = SPRECHEN_CARDS.find((c) => c.teil === t);
    if (first) selectCard(first.id);
  };

  const markDone = () => {
    recordStudy('sprechen', 1, 1, `sprechen-${card.id}-${todayISO()}`);
    update((prev) => ({ seenSprechenCards: Array.from(new Set([...prev.seenSprechenCards, card.id])) }));
    playComplete();
  };

  return (
    <div className="page-wrap">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-kicker">Modul</div>
            <h1>Sprechen</h1>
            <p className="page-lead">Prüfungsformat: ca. 15 Minuten (Paarprüfung) + 15 Minuten Vorbereitung. Teil 1: Präsentation (~4 Min.). Teil 2: Diskussion/Planung. Üben Sie laut, strukturiert und mit klaren Redemitteln.</p>
          </div>
          <div className="btn-row">
            <span className="badge badge-accent">15 Min. Vorbereitung</span>
            <span className="badge badge-accent">15 Min. Prüfung</span>
          </div>
        </div>
      </div>

      <div className="card mb-24">
        <div className="tabs">
          <button className={tab === 1 ? 'tab active' : 'tab'} onClick={() => { playClick(); switchTab(1); }}>Teil 1 – Präsentation</button>
          <button className={tab === 2 ? 'tab active' : 'tab'} onClick={() => { playClick(); switchTab(2); }}>Teil 2 – Diskussion / Planung</button>
        </div>
        <div className="btn-row">
          {cards.map((c) => (
            <button key={c.id} className={c.id === activeId ? 'btn btn-primary btn-sm' : 'btn btn-sm'} onClick={() => { playClick(); selectCard(c.id); }}>
              {c.title}
            </button>
          ))}
        </div>
      </div>

      <div className="split">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="page-kicker">Teil {card.teil}</div>
              <div className="card-title">{card.title}</div>
              <div className="card-sub">{card.prompt}</div>
            </div>
            {state.seenSprechenCards.includes(card.id) && <span className="badge badge-ok">Geübt</span>}
          </div>

          <div className="mb-16">
            <h3>{card.teil === 1 ? 'Struktur Ihrer Präsentation' : 'Punkte für die Diskussion'}</h3>
            <ul className="rule-list mt-8">
              {card.points.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </div>

          {card.followUps && card.followUps.length > 0 && (
            <div className="notice mb-16">
              <strong>Mögliche Rückfragen des Prüfers / der Partnerin:</strong>
              <ul className="rule-list mt-8">{card.followUps.map((f, i) => <li key={i}>{f}</li>)}</ul>
            </div>
          )}

          <div className="field">
            <label htmlFor="notes">Notizen (Stichpunkte für die Vorbereitung)</label>
            <textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Stichpunkte, Beispiele, Ihre Meinung, Schluss..." style={{ minHeight: 220 }} />
            <div className="field-hint">In der echten Prüfung: nur Stichpunkte, nicht ausformulieren. Sprechen Sie frei.</div>
          </div>

          <div className="btn-row">
            <button className="btn btn-primary" onClick={markDone}>Als geübt markieren</button>
            <span className="small muted">Speichert Fortschritt lokal (Sprechen-Bereitschaft).</span>
          </div>
        </div>

        <div style={{display:'flex', flexDirection:'column', gap:20}}>
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">Vorbereitungszeit</div>
                <div className="card-sub">15 Minuten wie in der Prüfung. Nutzen Sie die Zeit für Struktur und Beispiele.</div>
              </div>
              <div className={prepSeconds <= 60 ? 'timer danger' : prepSeconds <= 180 ? 'timer warn' : 'timer'}>{formatTime(prepSeconds)}</div>
            </div>
            <div className="btn-row">
              <button className="btn btn-primary" onClick={() => { playClick(); setPrepRunning((r) => !r); }}>{prepRunning ? 'Pause' : 'Start'}</button>
              <button className="btn" onClick={() => { playClick(); setPrepRunning(false); setPrepSeconds(15 * 60); }}>Zurücksetzen (15:00)</button>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">Sprechzeit</div>
                <div className="card-sub">{card.teil === 1 ? 'Teil 1: ca. 4 Minuten Präsentation.' : 'Teil 2: ca. 3–4 Minuten Diskussion (pro Austausch).'}</div>
              </div>
              <div className={speakSeconds <= 30 ? 'timer danger' : speakSeconds <= 60 ? 'timer warn' : 'timer'}>{formatTime(speakSeconds)}</div>
            </div>
            <div className="btn-row">
              <button className="btn btn-primary" onClick={() => { playClick(); setSpeakRunning((r) => !r); }}>{speakRunning ? 'Pause' : 'Start'}</button>
              <button className="btn" onClick={() => { playClick(); setSpeakRunning(false); setSpeakSeconds(4 * 60); }}>Zurücksetzen (4:00)</button>
              <button className="btn btn-sm" onClick={() => { playClick(); setSpeakRunning(false); setSpeakSeconds(2 * 60); }}>2:00</button>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">Redemittel</div>
                <div className="card-sub">Klicken Sie nicht einfach durch — sagen Sie die Sätze laut.</div>
              </div>
            </div>
            <ul className="example-list">
              {card.usefulPhrases.map((p, i) => (
                <li key={i}>
                  <div className="example-de">{p.de}</div>
                  {p.note && <div className="example-note" style={{marginLeft:0, marginTop:4}}>{p.note}</div>}
                </li>
              ))}
            </ul>
            <div className="notice mt-16">
              <strong>Prüfungs-Tipp:</strong> In Teil 2 wird bewertet, wie gut Sie reagieren. Nutzen Sie auch: „Das sehe ich ähnlich, aber..." / „Darf ich dazu noch etwas ergänzen?" / „Können wir uns darauf einigen, dass...?"
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
