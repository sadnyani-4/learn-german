export type DWModuleTag = 'Hören' | 'Lesen' | 'Wortschatz' | 'Alltag/Beruf';

export interface DWResource {
  id: string;
  title: string;
  url: string;
  module: DWModuleTag;
  level: 'B1' | 'B2';
  estimatedMinutes: number;
  task: string;
  goetheTip: string;
  tags: string[];
}

export const DW_RESOURCES: DWResource[] = [
  {
    id: 'dw-fortgeschrittene-hub',
    title: 'DW Fortgeschrittene – Kursüberblick (B1–B2)',
    url: 'https://learngerman.dw.com/de/fortgeschrittene/s-62079033',
    module: 'Alltag/Beruf',
    level: 'B2',
    estimatedMinutes: 20,
    task: 'Wähle eine Lektion zum Thema Beruf oder Alltag. Lies die Einleitung, höre den Beitrag und notiere 5 nützliche Redemittel.',
    goetheTip: 'Goethe B2 Sprechen/Schreiben: Übernimm Redemittel in deine eigenen Sätze (Meinung, Vorteil/Nachteil, Vorschlag). Achte auf formelles Register.',
    tags: ['Überblick', 'B2', 'Redemittel'],
  },
  {
    id: 'dw-top-thema-lesen',
    title: 'Top-Thema – Aktuelle Themen lesen',
    url: 'https://learngerman.dw.com/de/top-thema/s-55861562',
    module: 'Lesen',
    level: 'B2',
    estimatedMinutes: 15,
    task: 'Wähle einen aktuellen Artikel. Lies zuerst nur die Überschrift und den ersten Absatz. Formuliere die Hauptaussage in einem Satz, dann lies den Rest.',
    goetheTip: 'Goethe B2 Lesen Teil 3/4: Trainiert Globalverständnis und schnelles Erfassen der Meinung. Markiere Signalwörter (allerdings, dennoch, deshalb).',
    tags: ['Aktuelles', 'Lesestrategie'],
  },
  {
    id: 'dw-top-thema-hoeren',
    title: 'Top-Thema – Mit Audio hören',
    url: 'https://learngerman.dw.com/de/top-thema/s-55861562',
    module: 'Hören',
    level: 'B2',
    estimatedMinutes: 20,
    task: 'Höre den Beitrag einmal ohne Manuskript. Schreibe 3 Stichpunkte: Thema, Meinung/Problem, Konsequenz. Höre dann mit Manuskript und prüfe.',
    goetheTip: 'Goethe B2 Hören Teil 2/4: Genau diese Reihenfolge (erst global, dann Details) hilft unter Prüfungsdruck. Notiere Schlüsselwörter statt ganzer Sätze.',
    tags: ['Audio', 'Notizen'],
  },
  {
    id: 'dw-top-thema-wortschatz',
    title: 'Top-Thema – Wortschatz-Extraktion',
    url: 'https://learngerman.dw.com/de/top-thema/s-55861562',
    module: 'Wortschatz',
    level: 'B2',
    estimatedMinutes: 15,
    task: 'Lies einen Top-Thema-Artikel und sammle 8–10 Wörter/Chunks (Nomen-Verb-Verbindungen, Konnektoren). Schreibe zu jedem einen eigenen Beispielsatz.',
    goetheTip: 'Goethe B2 Schreiben: Aktiver Wortschatz bringt Punkte bei sprachlicher Bandbreite. Baue mindestens 3 Chunks in einen Mini-Forumsbeitrag (80 Wörter) ein.',
    tags: ['Wortschatz', 'Schreiben'],
  },
  {
    id: 'dw-fortgeschrittene-hoeren',
    title: 'DW Fortgeschrittene – Hörverständnis Beruf & Gesellschaft',
    url: 'https://learngerman.dw.com/de/fortgeschrittene/s-62079033',
    module: 'Hören',
    level: 'B2',
    estimatedMinutes: 25,
    task: 'Wähle eine Lektion zu Gesellschaft/Beruf. Spiele das Audio ab, pausiere nach jedem Abschnitt und fasse mündlich (laut!) in 1–2 Sätzen zusammen.',
    goetheTip: 'Goethe B2 Hören + Sprechen: Lautes Zusammenfassen trainiert zugleich Hörverständnis und freie Sprachproduktion (Teil 1 Präsentation).',
    tags: ['Beruf', 'Zusammenfassen'],
  },
  {
    id: 'dw-fortgeschrittene-lesen',
    title: 'DW Fortgeschrittene – Lesetext mit Aufgaben',
    url: 'https://learngerman.dw.com/de/fortgeschrittene/s-62079033',
    module: 'Lesen',
    level: 'B2',
    estimatedMinutes: 25,
    task: 'Bearbeite eine Lektion komplett: Text lesen, Vokabeln klären, Aufgaben lösen. Notiere 2 Sätze, die du im Goethe-Schreiben verwenden könntest.',
    goetheTip: 'Goethe B2 Lesen/Schreiben: DW-Texte liefern modellhafte Satzstrukturen. Achte auf Argumentationsmuster (zwar..., aber... / einerseits...andererseits).',
    tags: ['Grammatik im Kontext', 'B2'],
  },
];

export function getDWResourcesByModule(module: 'Hören' | 'Lesen'): DWResource[] {
  return DW_RESOURCES.filter((r) => r.module === module || (module === 'Lesen' && r.module === 'Wortschatz'));
}

export function getDWPickForDay(dayIndex: number): DWResource {
  // rotate through listening/reading focused missions for scheduler
  const picks = DW_RESOURCES.filter((r) => r.module === 'Hören' || r.module === 'Lesen');
  return picks[dayIndex % picks.length];
}
