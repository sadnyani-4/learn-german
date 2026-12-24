import { useEffect, useMemo, useState } from 'react';
import { useApp } from '../hooks/useAppState';
import { GRAMMAR_TOPICS } from '../data/grammatik';
import { SRS_CARDS } from '../data/srsCards';
import { getUnlockedDueCards } from '../utils/srs';
import { generatePlan } from '../utils/scheduler';
import { todayISO } from '../utils/storage';
import { customNotesToMarkdown, downloadMarkdown, lessonToMarkdown, srsCardsToMarkdown, todaySummaryToMarkdown } from '../utils/notionExport';
import CopyForNotionButton from './CopyForNotionButton';
import { playClick } from '../utils/sounds';

type SourceKey = 'today' | 'lesson' | 'notes' | 'srs';

export default function NotionNotesHub() {
  const { state } = useApp();
  const [source, setSource] = useState<SourceKey>('today');
  const [lessonId, setLessonId] = useState(GRAMMAR_TOPICS[0].id);
  const [value, setValue] = useState('');

  const today = todayISO();
  const plan = useMemo(() => generatePlan(state), [state]);
  const doneTasks = new Set(state.dayLog[today]?.tasks || []);

  const computed = useMemo(() => {
    if (source === 'lesson') {
      const topic = GRAMMAR_TOPICS.find((t) => t.id === lessonId) || GRAMMAR_TOPICS[0];
      return lessonToMarkdown(topic);
    }
    if (source === 'notes') {
      return customNotesToMarkdown(state.customNotes || []);
    }
    if (source === 'srs') {
      const all = [...SRS_CARDS, ...(state.customSrsCards || [])];
      return srsCardsToMarkdown(all, 'Goethe B2 SRS / Vocabulary');
    }
    const completedLessonIds = new Set(Object.entries(state.lessonProgress || {}).filter(([, p]) => p?.completedAt || (p?.completedSteps?.length || 0) >= 4).map(([id]) => id));
  const hasWriting = (state.schreibenDrafts?.length || 0) > 0 || (state.scores?.schreiben?.total || 0) > 0;
  const hasSpeaking = (state.seenSprechenCards?.length || 0) > 0 || (state.scores?.sprechen?.total || 0) > 0;
  if (hasWriting || hasSpeaking) completedLessonIds.add('b2-redemittel');
    const customIds = new Set((state.customSrsCards || []).map((c) => c.id));
    const dueCount = getUnlockedDueCards([...SRS_CARDS, ...(state.customSrsCards || [])], state.srsStates || {}, completedLessonIds, customIds).length;
    const completedLessons = Object.entries(state.lessonProgress || {})
      .filter(([, p]) => p.completedAt || (p.completedSteps || []).length === 4)
      .map(([id]) => GRAMMAR_TOPICS.find((t) => t.id === id)?.title || id);
    const completedDw = Object.entries(state.dwProgress || {}).filter(([, p]) => p.done).map(([id]) => id);
    return todaySummaryToMarkdown({
      date: today,
      dueCount,
      plan: plan.map((p) => ({ title: p.title, module: p.module, minutes: p.minutes, done: doneTasks.has(p.id), kind: p.kind })),
      completedLessons,
      completedDw,
    });
  }, [source, lessonId, state, today, plan, doneTasks]);

  useEffect(() => { setValue(computed); }, [computed]);

  return (
    <div className="card section-gap">
      <div className="card-header">
        <div>
          <div className="page-kicker">Notion Notes Hub</div>
          <div className="card-title">Copy or export clean Markdown</div>
          <div className="card-sub">Preview and tweak before copying. Paste into Notion with headings, tables, callouts, and checkboxes preserved.</div>
        </div>
        <div className="btn-row">
          <CopyForNotionButton getText={() => value} label="COPY ALL" small={false} />
          <button className="btn" onClick={() => { playClick(); downloadMarkdown(`goethe-b2-${source}-${today}`, value); }}>DOWNLOAD .MD</button>
        </div>
      </div>

      <div className="btn-row mb-16">
        {([
          ['today', "Today's summary"],
          ['lesson', 'Current lesson'],
          ['notes', 'All saved notes'],
          ['srs', 'SRS / vocab'],
        ] as const).map(([key, label]) => (
          <button key={key} className={source === key ? 'btn btn-primary btn-sm' : 'btn btn-sm'} onClick={() => { playClick(); setSource(key); }}>{label}</button>
        ))}
        {source === 'lesson' && (
          <select value={lessonId} onChange={(e) => setLessonId(e.target.value)} style={{ maxWidth: 320 }}>
            {GRAMMAR_TOPICS.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        )}
      </div>

      <div className="field" style={{ marginBottom: 0 }}>
        <label htmlFor="notion-preview">Markdown preview (editable)</label>
        <textarea id="notion-preview" value={value} onChange={(e) => setValue(e.target.value)} style={{ minHeight: 320, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: '0.84rem', lineHeight: 1.65 }} />
        <div className="field-hint">Tip: You can edit this before copying, or download as a .md file and import into Notion.</div>
      </div>
    </div>
  );
}
