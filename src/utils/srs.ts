export type SRSRating = 'again' | 'hard' | 'good' | 'easy';

export interface SRSCard {
  id: string;
  deck: string;
  front: string;
  back: string;
  example?: string;
  source?: string;
  createdAt: string;
  lessonId?: string; // classroom lesson/topic that unlocks this card
}

export interface SRSCardState {
  interval: number; // days
  easeFactor: number; // SM-2 EF
  repetitions: number;
  nextReviewDate: string; // YYYY-MM-DD
  lastReviewed?: string; // YYYY-MM-DD
  lastRating?: SRSRating;
  unlocked?: boolean; // false/undefined = locked for pre-populated cards
}

export interface SRSCardWithState extends SRSCard {
  state: SRSCardState;
}

export function todayISO(): string {
  const d = new Date();
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
}

export function addDays(isoDate: string, days: number): string {
  const d = new Date(isoDate + 'T00:00:00');
  d.setDate(d.getDate() + days);
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
}

export function defaultCardState(): SRSCardState {
  return {
    interval: 0,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: todayISO(),
    unlocked: false,
  };
}

export function defaultUnlockedCardState(): SRSCardState {
  return {
    ...defaultCardState(),
    unlocked: true,
  };
}

function qualityFromRating(rating: SRSRating): number {
  switch (rating) {
    case 'again': return 0;
    case 'hard': return 3;
    case 'good': return 4;
    case 'easy': return 5;
  }
}

export function reviewCard(state: SRSCardState, rating: SRSRating, now = todayISO()): SRSCardState {
  const q = qualityFromRating(rating);
  let { interval, easeFactor, repetitions } = state;

  // SM-2 ease factor update
  easeFactor = easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;

  if (q < 3) {
    // failed recall
    repetitions = 0;
    interval = rating === 'again' ? 1 : 1;
  } else {
    repetitions += 1;
    if (repetitions === 1) {
      interval = rating === 'hard' ? 1 : 1;
    } else if (repetitions === 2) {
      interval = rating === 'hard' ? 2 : rating === 'good' ? 3 : 4;
    } else {
      const base = Math.round(interval * easeFactor);
      if (rating === 'hard') interval = Math.max(1, Math.round(interval * 1.2));
      else if (rating === 'good') interval = Math.max(1, base);
      else interval = Math.max(1, Math.round(base * 1.3));
    }
  }

  // Again should show again soon in same session; we mark due today.
  const nextReviewDate = rating === 'again' ? now : addDays(now, interval);

  return {
    ...state,
    interval,
    easeFactor: Math.round(easeFactor * 100) / 100,
    repetitions,
    nextReviewDate,
    lastReviewed: now,
    lastRating: rating,
    unlocked: true,
  };
}

export function isCardUnlocked(
  card: SRSCard,
  state: SRSCardState | undefined,
  completedLessonIds: Set<string>,
  isCustom: boolean
): boolean {
  if (state?.unlocked) return true;
  if (isCustom) return true;
  if (card.lessonId && completedLessonIds.has(card.lessonId)) return true;
  return false;
}

export function getCompletedLessonIds(lessonProgress: Record<string, { completedAt?: string; completedSteps?: number[] }> | undefined, opts?: { hasWriting?: boolean; hasSpeaking?: boolean }): Set<string> {
  const ids = new Set(
    Object.entries(lessonProgress || {})
      .filter(([, p]) => p?.completedAt || (p?.completedSteps?.length || 0) >= 4)
      .map(([id]) => id)
  );
  if (opts?.hasWriting || opts?.hasSpeaking) ids.add('b2-redemittel');
  return ids;
}

export function effectiveCardState(
  card: SRSCard,
  state: SRSCardState | undefined,
  completedLessonIds: Set<string>,
  isCustom: boolean,
  now = todayISO()
): SRSCardState {
  const base = state || defaultCardState();
  const unlocked = isCardUnlocked(card, state, completedLessonIds, isCustom);
  if (!unlocked) return { ...base, unlocked: false };
  // If newly unlocked but state didn't have unlocked flag, make it due now.
  if (!base.unlocked) {
    return { ...base, unlocked: true, nextReviewDate: base.lastReviewed ? base.nextReviewDate : now };
  }
  return { ...base, unlocked: true };
}

export function isDue(state: SRSCardState | undefined, now = todayISO()): boolean {
  if (!state || !state.unlocked) return false;
  return state.nextReviewDate <= now;
}

export function dueCards(cards: SRSCard[], states: Record<string, SRSCardState>, now = todayISO()): SRSCardWithState[] {
  return cards
    .map((c) => ({ ...c, state: states[c.id] || defaultCardState() }))
    .filter((c) => c.state.nextReviewDate <= now)
    .sort((a, b) => {
      // due earlier first, then lower repetitions
      if (a.state.nextReviewDate !== b.state.nextReviewDate) return a.state.nextReviewDate.localeCompare(b.state.nextReviewDate);
      return a.state.repetitions - b.state.repetitions;
    });
}

export function getUnlockedDueCards(
  cards: SRSCard[],
  states: Record<string, SRSCardState>,
  completedLessonIds: Set<string>,
  customCardIds: Set<string>,
  now = todayISO()
): SRSCardWithState[] {
  return cards
    .map((c) => ({
      ...c,
      state: effectiveCardState(c, states[c.id], completedLessonIds, customCardIds.has(c.id), now),
    }))
    .filter((c) => c.state.unlocked && c.state.nextReviewDate <= now)
    .sort((a, b) => {
      if (a.state.nextReviewDate !== b.state.nextReviewDate) return a.state.nextReviewDate.localeCompare(b.state.nextReviewDate);
      return a.state.repetitions - b.state.repetitions;
    });
}

export function getAllCardsWithState(
  cards: SRSCard[],
  states: Record<string, SRSCardState>,
  completedLessonIds: Set<string>,
  customCardIds: Set<string>,
  now = todayISO()
): SRSCardWithState[] {
  return cards.map((c) => ({
    ...c,
    state: effectiveCardState(c, states[c.id], completedLessonIds, customCardIds.has(c.id), now),
  }));
}

export function newCards(cards: SRSCard[], states: Record<string, SRSCardState>): SRSCard[] {
  return cards.filter((c) => !states[c.id]);
}

export function deckStats(cards: SRSCard[], states: Record<string, SRSCardState>, now = todayISO()) {
  const total = cards.length;
  let due = 0;
  let learning = 0;
  let mature = 0;
  for (const c of cards) {
    const s = states[c.id];
    if (!s || s.nextReviewDate <= now) due++;
    if (s && s.repetitions > 0 && s.interval < 21) learning++;
    if (s && s.interval >= 21) mature++;
  }
  return { total, due, learning, mature };
}

export function deckStatsUnlocked(
  cards: SRSCard[],
  states: Record<string, SRSCardState>,
  completedLessonIds: Set<string>,
  customCardIds: Set<string>,
  now = todayISO()
) {
  const all = getAllCardsWithState(cards, states, completedLessonIds, customCardIds, now);
  const unlocked = all.filter((c) => c.state.unlocked);
  const due = unlocked.filter((c) => c.state.nextReviewDate <= now).length;
  const learning = unlocked.filter((c) => c.state.repetitions > 0 && c.state.interval < 21).length;
  const mature = unlocked.filter((c) => c.state.interval >= 21).length;
  const locked = all.length - unlocked.length;
  return { total: all.length, unlocked: unlocked.length, locked, due, learning, mature };
}
