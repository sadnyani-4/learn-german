import { useRef, useState } from 'react';
import { useApp } from '../hooks/useAppState';
import { exportState, importState } from '../utils/storage';

export default function Einstellungen() {
  const { state, setState, resetAll, update } = useApp();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const doExport = () => {
    const blob = new Blob([exportState(state)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `goethe-b2-meister-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMsg({ type: 'ok', text: 'Backup wurde heruntergeladen. Bewahren Sie die Datei sicher auf.' });
  };

  const doImport = async (file: File) => {
    try {
      const text = await file.text();
      const next = importState(text);
      setState(next);
      setMsg({ type: 'ok', text: 'Backup erfolgreich importiert. Ihr Fortschritt wurde wiederhergestellt.' });
    } catch (e: any) {
      setMsg({ type: 'err', text: `Import fehlgeschlagen: ${e?.message || 'Unbekannter Fehler'}` });
    }
  };

  const stats = {
    exercises: Object.keys(state.completedExercises).length,
    drafts: state.schreibenDrafts.length,
    notes: state.customNotes.length,
    customExercises: state.customExercises.length,
  };

  return (
    <div className="page-wrap">
      <div className="page-header">
        <div className="page-kicker">System</div>
        <h1>Einstellungen & Backup</h1>
        <p className="page-lead">Alle Daten werden nur lokal in diesem Browser gespeichert (localStorage). Es gibt kein Backend, kein Konto und keine Cloud-Synchronisierung.</p>
      </div>

      {msg && (
        <div className={msg.type === 'ok' ? 'result-banner good mb-24' : 'result-banner bad mb-24'}>
          {msg.text}
        </div>
      )}

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Backup exportieren</div>
              <div className="card-sub">Laden Sie Ihren gesamten Fortschritt als JSON-Datei herunter.</div>
            </div>
          </div>
          <p className="small muted">Enthält: Einstellungen, Modul-Scores, erledigte Übungen, Streak, Tagesplan-Log, Schreibentwürfe, eigene Notizen und eigene Übungen.</p>
          <div className="btn-row mt-16">
            <button className="btn btn-primary" onClick={doExport}>Backup herunterladen (JSON)</button>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Backup importieren</div>
              <div className="card-sub">Stellen Sie einen früheren Stand wieder her (überschreibt aktuelle lokale Daten).</div>
            </div>
          </div>
          <p className="small muted">Wählen Sie eine zuvor exportierte JSON-Datei aus. Prüfen Sie die Datei, wenn Sie sie von einem anderen Gerät erhalten haben.</p>
          <div className="btn-row mt-16">
            <input ref={fileRef} type="file" accept="application/json,.json" style={{ display: 'none' }} onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) doImport(f);
              e.currentTarget.value = '';
            }} />
            <button className="btn" onClick={() => fileRef.current?.click()}>JSON-Datei auswählen</button>
          </div>
        </div>
      </div>

      <div className="grid-2 section-gap">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Lokale Datenübersicht</div>
              <div className="card-sub">Was aktuell in diesem Browser gespeichert ist.</div>
            </div>
          </div>
          <dl className="kv">
            <dt>Erledigte Übungen</dt><dd>{stats.exercises}</dd>
            <dt>Schreibentwürfe</dt><dd>{stats.drafts}</dd>
            <dt>Eigene Notizen</dt><dd>{stats.notes}</dd>
            <dt>Eigene Übungen</dt><dd>{stats.customExercises}</dd>
            <dt>Streak (aktuell/beste)</dt><dd>{state.streak.current} / {state.streak.best}</dd>
            <dt>Prüfungsdatum</dt><dd>{state.settings.examDate}</dd>
            <dt>Tägliche Lernzeit</dt><dd>{state.settings.dailyMinutes} Minuten</dd>
            <dt>Design</dt><dd>{state.theme === 'dark' ? 'Dunkel' : 'Hell'}</dd>
          </dl>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Prüfungsprofil</div>
              <div className="card-sub">Grunddaten für Ihren Lernplan.</div>
            </div>
          </div>
          <div className="field">
            <label htmlFor="name2">Name (optional)</label>
            <input id="name2" type="text" value={state.settings.name} onChange={(e) => update((p) => ({ settings: { ...p.settings, name: e.target.value } }))} />
          </div>
          <div className="field">
            <label htmlFor="exam2">Prüfungsdatum</label>
            <input id="exam2" type="date" value={state.settings.examDate} onChange={(e) => update((p) => ({ settings: { ...p.settings, examDate: e.target.value } }))} />
          </div>
          <div className="field">
            <label htmlFor="mins">Tägliche Lernzeit</label>
            <select id="mins" value={state.settings.dailyMinutes} onChange={(e) => update((p) => ({ settings: { ...p.settings, dailyMinutes: Number(e.target.value) as 30 | 60 | 90 } }))}>
              <option value={30}>30 Minuten</option>
              <option value={60}>60 Minuten</option>
              <option value={90}>90 Minuten</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card section-gap">
        <div className="card-header">
          <div>
            <div className="card-title">Gefahrenzone</div>
            <div className="card-sub">Löscht alle lokalen Daten in diesem Browser. Vorher Export empfohlen.</div>
          </div>
        </div>
        <button className="btn btn-danger" onClick={resetAll}>Alle lokalen Daten löschen</button>
      </div>
    </div>
  );
}
