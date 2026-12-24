export type ModuleKey = 'lesen' | 'hoeren' | 'schreiben' | 'sprechen' | 'grammatik';

export interface ModuleScore {
  correct: number;
  total: number;
  lastPracticed?: string; // ISO
}

export interface StudySettings {
  examDate: string; // YYYY-MM-DD
  dailyMinutes: 30 | 60 | 90;
  name: string;
}

export interface SchreibenDraft {
  id: string;
  teil: 1 | 2;
  promptId: string;
  text: string;
  updatedAt: string;
  wordCount: number;
}

export interface CustomNote {
  id: string;
  title: string;
  module: ModuleKey | 'allgemein';
  content: string;
  createdAt: string;
}

export interface CustomExercise {
  id: string;
  module: ModuleKey;
  title: string;
  prompt: string;
  answer: string;
  explanation?: string;
  createdAt: string;
}

export interface DayCompletion {
  date: string; // YYYY-MM-DD
  tasks: string[]; // task ids completed
  minutes: number;
}

export interface DWProgress {
  done: boolean;
  note: string;
  updatedAt: string;
}

export interface SRSCardState {
  interval: number;
  easeFactor: number;
  repetitions: number;
  nextReviewDate: string;
  lastReviewed?: string;
  lastRating?: 'again' | 'hard' | 'good' | 'easy';
  unlocked?: boolean;
}

export interface CustomSRSCard {
  id: string;
  deck: string;
  front: string;
  back: string;
  example?: string;
  source?: string;
  createdAt: string;
  lessonId?: string;
}

export interface LessonProgress {
  completedSteps: number[]; // 1-4
  completedAt?: string;
  addedToSrs?: boolean;
}

export interface AppState {
  version: number;
  settings: StudySettings;
  theme: 'light' | 'dark';
  scores: Record<ModuleKey, ModuleScore>;
  completedExercises: Record<string, { score: number; total: number; at: string; answers?: Record<string, string> }>;
  streak: { current: number; best: number; lastStudyDate?: string };
  dayLog: Record<string, DayCompletion>;
  schreibenDrafts: SchreibenDraft[];
  customNotes: CustomNote[];
  customExercises: CustomExercise[];
  seenSprechenCards: string[];
  dwProgress: Record<string, DWProgress>;
  srsStates: Record<string, SRSCardState>;
  customSrsCards: CustomSRSCard[];
  lessonProgress: Record<string, LessonProgress>;
}

export const DEFAULT_STATE: AppState = {
  version: 1,
  settings: {
    examDate: (() => {
      const d = new Date();
      d.setDate(d.getDate() + 60);
      return d.toISOString().slice(0, 10);
    })(),
    dailyMinutes: 60,
    name: '',
  },
  theme: 'light',
  scores: {
    lesen: { correct: 0, total: 0 },
    hoeren: { correct: 0, total: 0 },
    schreiben: { correct: 0, total: 0 },
    sprechen: { correct: 0, total: 0 },
    grammatik: { correct: 0, total: 0 },
  },
  completedExercises: {},
  streak: { current: 0, best: 0 },
  dayLog: {},
  schreibenDrafts: [],
  customNotes: [],
  customExercises: [],
  seenSprechenCards: [],
  dwProgress: {},
  srsStates: {},
  customSrsCards: [],
  lessonProgress: {},
};
