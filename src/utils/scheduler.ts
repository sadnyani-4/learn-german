import { AppState, ModuleKey } from '../types';
import { todayISO } from './storage';
import { getDWPickForDay } from '../data/dwResources';
import { SRS_CARDS } from '../data/srsCards';
import { getUnlockedDueCards } from './srs';

export const MODULE_LABELS: Record<ModuleKey, string> = {
  lesen: 'Lesen',
  hoeren: 'Hören',
  schreiben: 'Schreiben',
  sprechen: 'Sprechen',
  grammatik: 'Grammatik & Wortschatz',
};

export const MODULE_EXAM_INFO: Record<ModuleKey, string> = {
  lesen: '65 Min. · 5 Teile',
  hoeren: '40 Min. · 4 Teile',
  schreiben: '75 Min. · 2 Aufgaben',
  sprechen: '15 Min. Vorbereitung + 15 Min. Prüfung',
  grammatik: 'Basis für alle Module',
};

export function readinessPercent(state: AppState, module: ModuleKey): number {
  const s = state.scores[module];
  if (!s || s.total === 0) return 0;
  return Math.round((s.correct / s.total) * 100);
}

export function overallReadiness(state: AppState): number {
  const keys: ModuleKey[] = ['lesen', 'hoeren', 'schreiben', 'sprechen', 'grammatik'];
  const vals = keys.map((k) => readinessPercent(state, k));
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
}

export function daysUntilExam(state: AppState): number {
  const today = new Date(todayISO());
  const exam = new Date(state.settings.examDate);
  const diff = exam.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export interface PlanTask {
  id: string;
  module: ModuleKey;
  title: string;
  detail: string;
  minutes: number;
  route: string;
  kind?: 'core' | 'dw' | 'srs' | 'lesson';
  externalUrl?: string;
}

function rotateModules(dayIndex: number, weakest: ModuleKey): ModuleKey[] {
  // Daily rotation across all 5, but always include weakest. 30min=2, 60min=3, 90min=4 tasks.
  const base: ModuleKey[][] = [
    ['lesen', 'grammatik', 'hoeren'],
    ['schreiben', 'sprechen', 'grammatik'],
    ['hoeren', 'lesen', 'schreiben'],
    ['sprechen', 'grammatik', 'lesen'],
    ['lesen', 'hoeren', 'sprechen'],
    ['grammatik', 'schreiben', 'hoeren'],
    ['sprechen', 'lesen', 'grammatik'],
  ];
  const pick = base[dayIndex % base.length].slice();
  if (!pick.includes(weakest)) {
    pick[pick.length - 1] = weakest;
  }
  return pick;
}

const TASK_BANK: Record<ModuleKey, { title: string; detail: string; route: string }[]> = {
  lesen: [
    { title: 'Lesen: Teil 1 (Meinungen zuordnen)', detail: 'Einen kompletten Teil-1-Satz bearbeiten. Achten Sie auf Paraphrasen, nicht nur Schlüsselwörter.', route: '/lesen' },
    { title: 'Lesen: Teil 2 (Textlücke)', detail: 'Lückentext bearbeiten und jede Erklärung lesen. Markieren Sie Signalwörter im Text.', route: '/lesen' },
    { title: 'Lesen: Teil 3 (Detailverständnis)', detail: 'Längeren Artikel lesen und Multiple-Choice-Fragen unter Zeitdruck lösen.', route: '/lesen' },
    { title: 'Lesen: Teil 4/5 (Zuordnung)', detail: 'Kommentare oder Regeln zuordnen. Üben Sie Eliminationsstrategie.', route: '/lesen' },
  ],
  hoeren: [
    { title: 'Hören: Teil 1 (Kurztexte)', detail: 'Kurze Aussagen hören, Notizen machen, erst dann Antwort wählen. Exam-Modus: einmal abspielen.', route: '/hoeren' },
    { title: 'Hören: Teil 2 (Interview)', detail: 'Detailverständnis üben. Achten Sie auf Zahlen, Gründe und Einstellungen.', route: '/hoeren' },
    { title: 'Hören: Teil 3 (Alltagsgespräch)', detail: 'Gespräch hören und Kerninformationen erfassen. Transkript erst nach dem Versuch öffnen.', route: '/hoeren' },
    { title: 'Hören: Teil 4 (Vortrag)', detail: 'Global- und Detailverständnis. Hören Sie einmal in normaler Geschwindigkeit.', route: '/hoeren' },
  ],
  schreiben: [
    { title: 'Schreiben: Teil 1 (Forumsbeitrag)', detail: 'Ca. 150 Wörter. Alle 4 Inhaltspunkte behandeln: Meinung, Vorteil, Nachteil, Vorschlag.', route: '/schreiben' },
    { title: 'Schreiben: Teil 2 (Formelle Nachricht)', detail: 'Ca. 100 Wörter. Höflich, sachlich, klarer Betreff/Anlass und konkrete Bitte.', route: '/schreiben' },
    { title: 'Schreiben: Redemittel-Training', detail: 'Einen vorhandenen Entwurf überarbeiten: bessere Konnektoren, klarere Meinung, sauberer Schluss.', route: '/schreiben' },
  ],
  sprechen: [
    { title: 'Sprechen: Teil 1 (Präsentation)', detail: 'Themenkarte ziehen, 15 Min. Notizen vorbereiten, dann 4 Minuten frei sprechen (aufnehmen optional).', route: '/sprechen' },
    { title: 'Sprechen: Teil 2 (Diskussion)', detail: 'Diskussionskarte üben: Vorschlag machen, reagieren, widersprechen, Kompromiss finden.', route: '/sprechen' },
    { title: 'Sprechen: Redemittel aktivieren', detail: '10 Minuten laut formulieren: Einleitung, Vorteil, Nachteil, Fazit ohne abzulesen.', route: '/sprechen' },
  ],
  grammatik: [
    { title: 'Grammatik: Konjunktiv II / Passiv', detail: 'Regel lesen und 4–6 Drills lösen. Fehler notieren und eigene Beispielsätze bilden.', route: '/grammatik' },
    { title: 'Grammatik: Konnektoren & Satzbau', detail: 'Zweiteilige Konnektoren üben. Schreiben Sie 5 eigene Sätze aus Ihrem Alltag.', route: '/grammatik' },
    { title: 'Wortschatz: Nomen-Verb-Verbindungen', detail: 'Funktionsverbgefüge lernen und in einen kurzen Schreibabsatz einbauen.', route: '/grammatik' },
    { title: 'Grammatik: Relativsätze / Indirekte Rede', detail: 'Drills bearbeiten und einen Absatz aus dem Schreibmodul sprachlich verbessern.', route: '/grammatik' },
  ],
};

export function weakestModule(state: AppState): ModuleKey {
  const keys: ModuleKey[] = ['lesen', 'hoeren', 'schreiben', 'sprechen', 'grammatik'];
  let min: ModuleKey = 'lesen';
  let minVal = Infinity;
  for (const k of keys) {
    const p = readinessPercent(state, k);
    // Untouched modules (0) are treated as priority but below started-but-weak? We want to encourage starting: 0 => very weak.
    const val = p === 0 ? -1 : p;
    if (val < minVal) { minVal = val; min = k; }
  }
  return min;
}

function isLessonDone(state: AppState, lessonId: string): boolean {
  const p = state.lessonProgress?.[lessonId];
  return !!(p?.completedAt || (p?.completedSteps?.length || 0) >= 4);
}

export function generatePlan(state: AppState): PlanTask[] {
  const minutes = state.settings.dailyMinutes;
  const count = minutes === 30 ? 2 : minutes === 60 ? 3 : 4;
  const perTask = Math.round(minutes / count);
  const today = new Date();
  const dayIndex = Math.floor(today.getTime() / (1000 * 60 * 60 * 24));
  const weak = weakestModule(state);
  const modules = rotateModules(dayIndex, weak).slice(0, count);
  modules.sort((a, b) => (a === weak ? -1 : b === weak ? 1 : 0));

  const tasks: PlanTask[] = [];

  // Strict flow: LEARN FIRST -> PRACTICE -> REVIEW (only unlocked due cards).
  const lessonKeys = ['konjunktiv2', 'passiv', 'nomen-verb', 'konnektoren', 'relativsaetze', 'indirekte-rede', 'partizipial'];
  const nextLesson = lessonKeys.find((k) => !isLessonDone(state, k)) || lessonKeys[dayIndex % lessonKeys.length];

  // 1) Primary: next unfinished classroom lesson.
  tasks.push({
    id: `${todayISO()}-lesson-${nextLesson}`,
    module: 'grammatik',
    title: `Classroom Lesson: ${MODULE_LABELS.grammatik}`,
    detail: `Start "${nextLesson}" in Classroom Mode: Lernen → Beispiele → Üben → Zusammenfassung. Finish the lesson to unlock its flashcards.`,
    minutes: perTask,
    route: '/grammatik',
    kind: 'lesson',
  });

  // 2) Practice: exam drill or DW mission.
  const weekday = today.getDay();
  const isDwDay = weekday === 2 || weekday === 5;
  if (isDwDay) {
    const dw = getDWPickForDay(dayIndex);
    const dwModule: ModuleKey = dw.module === 'Hören' ? 'hoeren' : 'lesen';
    tasks.push({
      id: `${todayISO()}-dw-${dw.id}`,
      module: dwModule,
      title: `DW Bonus: ${dw.title}`,
      detail: `${dw.task} (DW Fortgeschrittene, ${dw.estimatedMinutes} Min.)`,
      minutes: Math.min(dw.estimatedMinutes, perTask),
      route: dwModule === 'hoeren' ? '/hoeren' : '/lesen',
      kind: 'dw',
      externalUrl: dw.url,
    });
  } else {
    const drillModule = modules.find((m) => m !== 'grammatik') || modules[0];
    const bank = TASK_BANK[drillModule];
    const pick = bank[dayIndex % bank.length];
    tasks.push({
      id: `${todayISO()}-drill-${drillModule}`,
      module: drillModule,
      title: `Exam Drill: ${pick.title}`,
      detail: `${pick.detail} Do it timed where possible.`,
      minutes: perTask,
      route: pick.route,
      kind: 'core',
    });
  }

  // 3) Review unlocked due cards only (never before learning).
  const allCards = [...SRS_CARDS, ...(state.customSrsCards || [])];
  const customIds = new Set((state.customSrsCards || []).map((c) => c.id));
  const completedLessonIds = new Set(lessonKeys.filter((k) => isLessonDone(state, k)));
  const hasWriting = (state.schreibenDrafts?.length || 0) > 0 || (state.scores?.schreiben?.total || 0) > 0;
  const hasSpeaking = (state.seenSprechenCards?.length || 0) > 0 || (state.scores?.sprechen?.total || 0) > 0;
  if (hasWriting || hasSpeaking) completedLessonIds.add('b2-redemittel');
  const due = getUnlockedDueCards(allCards, state.srsStates || {}, completedLessonIds, customIds).length;
  if (due > 0) {
    tasks.push({
      id: `${todayISO()}-srs-reviews`,
      module: 'grammatik',
      title: 'Wiederholen: Due SRS Reviews',
      detail: `Review ${Math.min(due, 12)} unlocked due card${due === 1 ? '' : 's'} (5–10 min). Only cards from completed lessons appear here.`,
      minutes: Math.min(10, perTask),
      route: '/wiederholen',
      kind: 'srs',
    });
  }

  // 4) Optional extra task for 90-min days.
  if (count >= 4) {
    const extra = modules.find((m) => m !== 'grammatik') || 'sprechen';
    const bank = TASK_BANK[extra];
    const pick = bank[(dayIndex + 2) % bank.length];
    tasks.push({
      id: `${todayISO()}-extra-${extra}`,
      module: extra,
      title: `Extra Practice: ${pick.title}`,
      detail: pick.detail,
      minutes: perTask,
      route: pick.route,
      kind: 'core',
    });
  }

  return tasks.slice(0, count);
}

export function nextAction(state: AppState): PlanTask {
  const plan = generatePlan(state);
  // first incomplete task today
  const today = todayISO();
  const done = new Set(state.dayLog[today]?.tasks || []);
  return plan.find((t) => !done.has(t.id)) || plan[0];
}

export function examPhase(daysLeft: number): { label: string; tone: string } {
  if (daysLeft < 0) return { label: 'Prüfungstermin liegt in der Vergangenheit – setze ein neues Datum.', tone: 'warn' };
  if (daysLeft <= 7) return { label: 'Endspurt: Simulationen unter echten Zeitbedingungen.', tone: 'danger' };
  if (daysLeft <= 30) return { label: 'Heiße Phase: Schwächen schließen, ganze Prüfungsteile üben.', tone: 'warn' };
  return { label: 'Aufbauphase: Grundlagen festigen und Routine aufbauen.', tone: 'ok' };
}
