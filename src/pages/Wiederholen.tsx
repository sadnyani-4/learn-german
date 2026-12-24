import { useMemo, useState } from 'react';
import { useApp } from '../hooks/useAppState';
import { SRS_CARDS } from '../data/srsCards';
import { defaultCardState, getUnlockedDueCards, getAllCardsWithState, reviewCard, todayISO, deckStatsUnlocked, SRSRating } from '../utils/srs';
import { uid } from '../utils/storage';
import { playFlip, playCorrect, playWrong, playClick, playComplete } from '../utils/sounds';
import CopyForNotionButton from '../components/CopyForNotionButton';
import { srsCardsToMarkdown } from '../utils/notionExport';

const DECKS = ['All', 'Nomen-Verb-Verbindungen', 'B2 Redemittel', 'Konjunktiv / Passiv / Konnektoren', 'Eigene Karten'] as const;

export default function Wiederholen() {
  const { state, update } = useApp();
  const [deck, setDeck] = useState<(typeof DECKS)[number]>('All');
  const [showAnswer, setShowAnswer] = useState(false);
  const [sessionDone, setSessionDone] = useState(0);
  // custom card form
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [example, setExample] = useState('');
  const [newDeck, setNewDeck] = useState('Eigene Karten');
  const [msg, setMsg] = useState('');

  const allCards = useMemo(() => [...SRS_CARDS, ...(state.customSrsCards || [])], [state.customSrsCards]);
  const completedLessonIds = useMemo(() => new Set(Object.entries(state.lessonProgress || {}).filter(([, p]) => p?.completedAt || (p?.completedSteps?.length || 0) >= 4).map(([id]) => id)), [state.lessonProgress]);
  const customIds = useMemo(() => new Set((state.customSrsCards || []).map((c) => c.id)), [state.customSrsCards]);
  const filtered = useMemo(() => deck === 'All' ? allCards : allCards.filter((c) => c.deck === deck || (deck === 'Eigene Karten' && (state.customSrsCards || []).some((x) => x.id === c.id))), [allCards, deck, state.customSrsCards]);
  const due = useMemo(() => getUnlockedDueCards(filtered, state.srsStates || {}, completedLessonIds, customIds, todayISO()), [filtered, state.srsStates, completedLessonIds, customIds, sessionDone]);
  const allWithState = useMemo(() => getAllCardsWithState(filtered, state.srsStates || {}, completedLessonIds, customIds, todayISO()), [filtered, state.srsStates, completedLessonIds, customIds, sessionDone]);
  const lockedCount = allWithState.filter((c) => !c.state.unlocked).length;
  const current = due[0];

  const stats = useMemo(() => deckStatsUnlocked(filtered, state.srsStates || {}, completedLessonIds, customIds, todayISO()), [filtered, state.srsStates, completedLessonIds, customIds, sessionDone]);

  const rate = (rating: SRSRating) => {
    if (!current) return;
    if (rating === 'again') playWrong();
    else if (rating === 'hard') playClick();
    else playCorrect();
    update((prev) => {
      const prevState = prev.srsStates[current.id] || defaultCardState();
      const next = reviewCard(prevState, rating, todayISO());
      return { srsStates: { ...prev.srsStates, [current.id]: next } };
    });
    setShowAnswer(false);
    setSessionDone((n) => {
      const nextN = n + 1;
      // If this was the last due card, celebrate.
      if (due.length <= 1) playComplete();
      return nextN;
    });
  };

  const addCard = () => {
    if (!front.trim() || !back.trim()) return;
    const card = { id: uid('srs'), deck: newDeck || 'Eigene Karten', front: front.trim(), back: back.trim(), example: example.trim() || undefined, source: 'Eigen', createdAt: new Date().toISOString() };
    update((prev) => ({
      customSrsCards: [card, ...(prev.customSrsCards || [])],
      srsStates: { ...(prev.srsStates || {}), [card.id]: { interval: 0, easeFactor: 2.5, repetitions: 0, nextReviewDate: todayISO(), unlocked: true } },
    }));
    setFront(''); setBack(''); setExample(''); setMsg('Karte gespeichert und in den Review-Queue gelegt.');
    window.setTimeout(() => setMsg(''), 2000);
  };

  return (
    <div className="page-wrap">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-kicker">Spaced Repetition</div>
            <h1>Wiederholen</h1>
            <p className="page-lead">Review only cards you have unlocked by completing lessons. Learn first, then practice, then review.</p>
          </div>
          <div className="btn-row">
            <span className="badge badge-accent">DUE: {stats.due}</span>
            <span className="badge">{stats.total} CARDS</span>
          </div>
        </div>
      </div>

      <div className="grid-4 section-gap" style={{ marginTop: 0 }}>
        <div className="card"><div className="stat-label">Due today</div><div className="stat-value">{stats.due}</div><div className="stat-note">Unlocked & due now.</div></div>
        <div className="card"><div className="stat-label">Unlocked</div><div className="stat-value">{stats.unlocked}</div><div className="stat-note">Available in reviews.</div></div>
        <div className="card"><div className="stat-label">Locked</div><div className="stat-value">{stats.locked}</div><div className="stat-note">Finish lessons to unlock.</div></div>
        <div className="card"><div className="stat-label">Reviewed now</div><div className="stat-value">{sessionDone}</div><div className="stat-note">This session.</div></div>
      </div>

      <div className="grid-2 section-gap">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Review Queue</div>
              <div className="card-sub">Show answer, then rate: Again / Hard / Good / Easy.</div>
            </div>
            <div className="btn-row">
              <select value={deck} onChange={(e) => { playClick(); setDeck(e.target.value as any); setShowAnswer(false); }} style={{ maxWidth: 280 }}>
                {DECKS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
              <CopyForNotionButton getText={() => srsCardsToMarkdown(filtered, `Goethe B2 SRS — ${deck}`)} />
            </div>
          </div>

          {!current ? (
            <div className="notice notice-accent">
              <strong>No reviews due yet.</strong> {lockedCount > 0 ? 'Finish your next Classroom Lesson to unlock flashcards. Learn first, then review.' : 'You are done for now. Come back tomorrow or add your own cards.'}
            </div>
          ) : (
            <div>
              <div className="tag-row mb-16">
                <span className="badge badge-accent">{current.deck}</span>
                <span className="badge">Rep: {current.state.repetitions}</span>
                <span className="badge">EF: {current.state.easeFactor.toFixed(2)}</span>
                <span className="badge">Due: {current.state.nextReviewDate}</span>
              </div>

              <div className="card" style={{ boxShadow: 'none', marginBottom: 16, minHeight: 160 }}>
                <div className="stat-label">Prompt</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', lineHeight: 1.2, textTransform: 'none', marginTop: 8, color: 'var(--text-primary)' }}>{current.front}</div>
                {current.source && <div className="small muted mt-8">Source: {current.source}</div>}
              </div>

              {!showAnswer ? (
                <button className="pill-btn pill-btn-solid" onClick={() => { playFlip(); setShowAnswer(true); }}>Show answer</button>
              ) : (
                <div>
                  <div className="notice mb-16" style={{ background: 'var(--bg-muted)' }}>
                    <div className="stat-label">Answer</div>
                    <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: 6 }}>{current.back}</div>
                    {current.example && <div className="mt-8 small" style={{ color: 'var(--ink-muted)' }}><strong style={{color:'var(--text-primary)'}}>Example:</strong> {current.example}</div>}
                  </div>
                  <div className="btn-row">
                    <button className="btn" onClick={() => rate('again')}>Again <span className="muted">(1d)</span></button>
                    <button className="btn" onClick={() => rate('hard')}>Hard <span className="muted">(short)</span></button>
                    <button className="btn btn-primary" onClick={() => rate('good')}>Good <span className="muted">(normal)</span></button>
                    <button className="pill-btn pill-btn-yellow" onClick={() => rate('easy')}>Easy <span style={{opacity:0.8}}>(long)</span></button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Add your own SRS card</div>
              <div className="card-sub">From a lesson, DW mission, or textbook. Saved locally.</div>
            </div>
          </div>
          {msg && <div className="notice mb-16">{msg}</div>}
          <div className="field">
            <label>Deck</label>
            <select value={newDeck} onChange={(e) => setNewDeck(e.target.value)}>
              <option>Eigene Karten</option>
              <option>Nomen-Verb-Verbindungen</option>
              <option>B2 Redemittel</option>
              <option>Konjunktiv / Passiv / Konnektoren</option>
            </select>
          </div>
          <div className="field">
            <label>Front (prompt)</label>
            <textarea value={front} onChange={(e) => setFront(e.target.value)} placeholder="z. B. Kritik ___ an + Dat" style={{ minHeight: 90 }} />
          </div>
          <div className="field">
            <label>Back (answer)</label>
            <textarea value={back} onChange={(e) => setBack(e.target.value)} placeholder="z. B. Kritik üben an" style={{ minHeight: 90 }} />
          </div>
          <div className="field">
            <label>Example (optional)</label>
            <input type="text" value={example} onChange={(e) => setExample(e.target.value)} placeholder="Example sentence..." />
          </div>
          <button className="btn btn-primary" onClick={() => { addCard(); playCorrect(); }} disabled={!front.trim() || !back.trim()}>Add card</button>

          <hr className="divider" />
          <div className="notice">
            <strong>SM-2 rating guide:</strong>
            <ul className="rule-list mt-8">
              <li><strong>Again:</strong> you forgot it — see it again today.</li>
              <li><strong>Hard:</strong> recalled with effort — short interval.</li>
              <li><strong>Good:</strong> correct recall — normal interval growth.</li>
              <li><strong>Easy:</strong> instant recall — bigger interval boost.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
