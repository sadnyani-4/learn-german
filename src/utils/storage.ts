import { AppState, DEFAULT_STATE } from '../types';

const KEY = 'goethe-b2-meister-v1';

function normalizeLoadedState(parsed: Partial<AppState>): AppState {
  const state: AppState = {
    ...structuredClone(DEFAULT_STATE),
    ...parsed,
    settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
    scores: { ...DEFAULT_STATE.scores, ...(parsed.scores || {}) },
    streak: { ...DEFAULT_STATE.streak, ...(parsed.streak || {}) },
    dayLog: parsed.dayLog || {},
    completedExercises: parsed.completedExercises || {},
    schreibenDrafts: parsed.schreibenDrafts || [],
    customNotes: parsed.customNotes || [],
    customExercises: parsed.customExercises || [],
    seenSprechenCards: parsed.seenSprechenCards || [],
    dwProgress: parsed.dwProgress || {},
    srsStates: parsed.srsStates || {},
    customSrsCards: parsed.customSrsCards || [],
    lessonProgress: parsed.lessonProgress || {},
  };

  // Migration: lock untouched default SRS cards unless their lesson is completed.
  // (Prevents pre-populated cards from appearing as "due" before learning.)
  const completedLessonIds = new Set(
    Object.entries(state.lessonProgress)
      .filter(([, p]) => p?.completedAt || (p?.completedSteps?.length || 0) >= 4)
      .map(([id]) => id)
  );
  // Unlock Redemittel deck after the user has some real Schreiben/Sprechen practice.
  const hasWriting = (state.schreibenDrafts?.length || 0) > 0 || (state.scores?.schreiben?.total || 0) > 0;
  const hasSpeaking = (state.seenSprechenCards?.length || 0) > 0 || (state.scores?.sprechen?.total || 0) > 0;
  if (hasWriting || hasSpeaking) completedLessonIds.add('b2-redemittel');
  const defaultLessonById: Record<string, string> = {
    'nv-01':'nomen-verb','nv-02':'nomen-verb','nv-03':'nomen-verb','nv-04':'nomen-verb','nv-05':'nomen-verb','nv-06':'nomen-verb','nv-07':'nomen-verb','nv-08':'nomen-verb','nv-09':'nomen-verb','nv-10':'nomen-verb',
    'rm-01':'b2-redemittel','rm-02':'b2-redemittel','rm-03':'b2-redemittel','rm-04':'b2-redemittel','rm-05':'b2-redemittel','rm-06':'b2-redemittel','rm-07':'b2-redemittel','rm-08':'b2-redemittel','rm-09':'b2-redemittel','rm-10':'b2-redemittel',
    'gr-01':'konjunktiv2','gr-02':'konjunktiv2','gr-03':'konjunktiv2',
    'gr-04':'passiv','gr-05':'passiv','gr-06':'passiv',
    'gr-07':'konnektoren','gr-08':'konnektoren','gr-09':'konnektoren','gr-10':'konnektoren',
  };
  const customIds = new Set((state.customSrsCards || []).map((c) => c.id));
  const nextStates = { ...state.srsStates };
  for (const [id, lessonId] of Object.entries(defaultLessonById)) {
    const s = nextStates[id];
    const lessonDone = completedLessonIds.has(lessonId);
    if (!s) {
      // No prior state: keep locked unless lesson is done.
      if (lessonDone) nextStates[id] = { interval: 0, easeFactor: 2.5, repetitions: 0, nextReviewDate: todayISO(), unlocked: true };
      continue;
    }
    // Existing state but never unlocked/reviewed and lesson not done => force lock.
    if (!lessonDone && !s.unlocked && !s.lastReviewed && (s.repetitions || 0) === 0) {
      nextStates[id] = { ...s, unlocked: false };
    }
    // If lesson is done, ensure unlocked.
    if (lessonDone && !s.unlocked) {
      nextStates[id] = { ...s, unlocked: true, nextReviewDate: s.nextReviewDate || todayISO() };
    }
  }
  // Custom cards are always unlocked.
  for (const id of customIds) {
    const s = nextStates[id];
    if (s && !s.unlocked) nextStates[id] = { ...s, unlocked: true };
  }
  state.srsStates = nextStates;
  return state;
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return normalizeLoadedState(parsed);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState(state: AppState): void {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function exportState(state: AppState): string {
  return JSON.stringify(state, null, 2);
}

export function importState(json: string): AppState {
  const parsed = JSON.parse(json);
  if (!parsed || typeof parsed !== 'object' || !parsed.scores) {
    throw new Error('Ungültige Sicherungsdatei.');
  }
  const merged = normalizeLoadedState(parsed as Partial<AppState>);
  saveState(merged);
  return merged;
}

export function todayISO(): string {
  const d = new Date();
  const off = d.getTimezoneOffset();
  const local = new Date(d.getTime() - off * 60000);
  return local.toISOString().slice(0, 10);
}

export function uid(prefix = 'id'): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}${Date.now().toString(36).slice(-4)}`;
}
