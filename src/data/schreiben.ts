export interface Redemittel {
  category: string;
  items: { de: string; note?: string }[];
}

export interface SchreibenPrompt {
  id: string;
  teil: 1 | 2;
  title: string;
  situation: string;
  taskPoints: string[];
  minWords: number;
  maxWords: number;
  timeMinutes: number;
  checklist: string[];
  modelHints: string[];
}

export const REDEMITTEL: Redemittel[] = [
  {
    category: 'Anrede & Einleitung (Forum)',
    items: [
      { de: 'Hallo zusammen,', note: 'neutral/informell' },
      { de: 'Liebe Forumsmitglieder,', note: 'freundlich' },
      { de: 'ich habe den Beitrag von ... gelesen und möchte dazu meine Meinung äußern.', note: 'Einleitung' },
      { de: 'Das Thema ... beschäftigt mich sehr, deshalb schreibe ich heute diesen Beitrag.', note: 'Einleitung' },
    ],
  },
  {
    category: 'Meinung äußern',
    items: [
      { de: 'Meiner Meinung nach ...', note: '' },
      { de: 'Ich bin der Meinung, dass ...', note: '' },
      { de: 'Ich bin davon überzeugt, dass ...', note: 'stark' },
      { de: 'Aus meiner Sicht ...', note: '' },
      { de: 'Ich stehe dem etwas kritisch gegenüber, weil ...', note: 'kritisch' },
    ],
  },
  {
    category: 'Argumente & Beispiele',
    items: [
      { de: 'Ein wichtiger Grund dafür ist, dass ...', note: '' },
      { de: 'Man sollte auch bedenken, dass ...', note: '' },
      { de: 'Ein gutes Beispiel dafür ist ...', note: '' },
      { de: 'Aus meiner eigenen Erfahrung kann ich sagen, dass ...', note: '' },
      { de: 'Hinzu kommt, dass ...', note: 'Ergänzung' },
    ],
  },
  {
    category: 'Gegensatz & Abwägung',
    items: [
      { de: 'Einerseits ..., andererseits ...', note: 'Konnektor' },
      { de: 'Zwar ..., aber ...', note: 'Konnektor' },
      { de: 'Im Gegensatz dazu ...', note: '' },
      { de: 'Auf der einen Seite ..., auf der anderen Seite ...', note: '' },
      { de: 'Obwohl ..., bin ich der Meinung, dass ...', note: '' },
    ],
  },
  {
    category: 'Vorschlag & Schluss (Forum)',
    items: [
      { de: 'Ich würde vorschlagen, dass ...', note: 'Konjunktiv II' },
      { de: 'Es wäre sinnvoll, wenn ...', note: 'Konjunktiv II' },
      { de: 'Abschließend möchte ich sagen, dass ...', note: '' },
      { de: 'Ich freue mich auf eure Meinungen und Erfahrungen.', note: 'Abschluss' },
      { de: 'Viele Grüße', note: 'Gruß' },
    ],
  },
  {
    category: 'Formell: Anrede & Anlass (Nachricht)',
    items: [
      { de: 'Sehr geehrte Frau ... / Sehr geehrter Herr ...,', note: 'formell' },
      { de: 'Sehr geehrte Damen und Herren,', note: 'wenn Name unbekannt' },
      { de: 'ich schreibe Ihnen, weil ...', note: 'Anlass' },
      { de: 'ich wende mich an Sie, da ...', note: 'Anlass' },
      { de: 'mit Bezug auf ... möchte ich ...', note: 'Bezug' },
    ],
  },
  {
    category: 'Formell: Bitte, Entschuldigung, Vorschlag',
    items: [
      { de: 'Ich möchte mich dafür entschuldigen, dass ...', note: '' },
      { de: 'Leider ist es mir nicht möglich, ...', note: '' },
      { de: 'Wäre es möglich, dass ...?', note: 'höfliche Bitte' },
      { de: 'Ich wäre Ihnen sehr dankbar, wenn ...', note: 'höfliche Bitte' },
      { de: 'Ich schlage vor, dass wir ...', note: 'Vorschlag' },
      { de: 'Könnten wir stattdessen ...?', note: 'Alternative' },
    ],
  },
  {
    category: 'Formell: Schluss',
    items: [
      { de: 'Über eine Rückmeldung würde ich mich freuen.', note: '' },
      { de: 'Vielen Dank im Voraus für Ihr Verständnis.', note: '' },
      { de: 'Für Rückfragen stehe ich Ihnen gerne zur Verfügung.', note: '' },
      { de: 'Mit freundlichen Grüßen', note: 'Gruß' },
    ],
  },
];

export const SCHREIBEN_PROMPTS: SchreibenPrompt[] = [
  {
    id: 'schreiben-t1-1',
    teil: 1,
    title: 'Forum: Arbeiten im Homeoffice',
    situation: 'Sie haben in einem Online-Magazin einen Artikel mit dem Titel „Homeoffice – Fluch oder Segen?" gelesen. Im Forum dazu schreiben Leserinnen und Leser ihre Meinung. Schreiben Sie einen Forumsbeitrag.',
    taskPoints: [
      'Äußern Sie Ihre Meinung zum Arbeiten im Homeoffice.',
      'Nennen Sie Vorteile aus Ihrer eigenen Erfahrung oder Beobachtung.',
      'Nennen Sie Nachteile oder Schwierigkeiten.',
      'Machen Sie einen Vorschlag, wie Arbeitgeber Homeoffice gut regeln können.',
    ],
    minWords: 120,
    maxWords: 180,
    timeMinutes: 40,
    checklist: [
      'Alle 4 Inhaltspunkte sind behandelt.',
      'Der Text hat eine passende Anrede und einen Schluss.',
      'Meine Meinung ist klar erkennbar.',
      'Ich habe mindestens ein Beispiel oder eine Erfahrung genannt.',
      'Ich habe einen konkreten Vorschlag gemacht.',
      'Ich habe Konnektoren verwendet (weil, obwohl, einerseits/andererseits, deshalb ...).',
      'Der Text hat ca. 150 Wörter (nicht zu kurz, nicht zu lang).',
      'Rechtschreibung und Satzbau sind überprüft.',
    ],
    modelHints: [
      'Struktur: Anrede → Meinung → Vorteil (Beispiel) → Nachteil → Vorschlag → Schluss/Gruß.',
      'Verwenden Sie Konjunktiv II für den Vorschlag („Arbeitgeber sollten... / Es wäre sinnvoll, wenn...").',
    ],
  },
  {
    id: 'schreiben-t1-2',
    teil: 1,
    title: 'Forum: Sollten Kinder früh ein Smartphone bekommen?',
    situation: 'In einer Elternzeitschrift diskutieren Leser, ob Kinder schon in der Grundschule ein eigenes Smartphone haben sollten. Schreiben Sie einen Beitrag in das Forum der Zeitschrift.',
    taskPoints: [
      'Äußern Sie Ihre Meinung zu Smartphones für Grundschulkinder.',
      'Nennen Sie mögliche Vorteile.',
      'Nennen Sie mögliche Risiken.',
      'Machen Sie einen Vorschlag, wie Eltern den Umgang mit dem Smartphone regeln können.',
    ],
    minWords: 120,
    maxWords: 180,
    timeMinutes: 40,
    checklist: [
      'Alle 4 Inhaltspunkte sind behandelt.',
      'Anrede und Schluss passen zum Forum.',
      'Meine Meinung ist deutlich (z. B. eher dafür/dagegen/mit Bedingungen).',
      'Vorteile und Risiken sind klar getrennt (z. B. einerseits/andererseits).',
      'Ich habe einen konkreten, realistischen Vorschlag formuliert.',
      'Konnektoren und gute Satzverbindungen sind vorhanden.',
      'Wortanzahl passt ungefähr (ca. 150 Wörter).',
      'Verb-Endstellung in Nebensätzen geprüft.',
    ],
    modelHints: [
      'Zeigen Sie Abwägung: nicht nur schwarz-weiß. B2 erwartet differenzierte Argumentation.',
      'Beispiel für Risiko: Konzentration, soziale Medien, Schlaf. Vorteil: Erreichbarkeit, Notfälle.',
    ],
  },
  {
    id: 'schreiben-t2-1',
    teil: 2,
    title: 'Formelle Nachricht: Termin beim Kunden verschieben',
    situation: 'Sie arbeiten in einer Firma und haben nächste Woche einen wichtigen Termin mit einem Kunden, Herrn Bergmann. Wegen einer dringenden internen Besprechung können Sie den Termin nicht wahrnehmen. Schreiben Sie eine Nachricht an Herrn Bergmann.',
    taskPoints: [
      'Entschuldigen Sie sich, dass Sie den Termin absagen müssen.',
      'Erklären Sie kurz den Grund (ohne zu privat zu werden).',
      'Machen Sie einen Vorschlag für einen neuen Termin.',
      'Bitten Sie um eine kurze Bestätigung.',
    ],
    minWords: 80,
    maxWords: 120,
    timeMinutes: 25,
    checklist: [
      'Alle 4 Inhaltspunkte sind behandelt.',
      'Formelle Anrede und formeller Gruß sind vorhanden.',
      'Der Ton ist höflich und professionell (kein Umgangssprache).',
      'Die Entschuldigung ist klar formuliert.',
      'Der neue Terminvorschlag ist konkret (Tag/Uhrzeit).',
      'Bitte um Bestätigung ist enthalten.',
      'Wortanzahl passt (ca. 100 Wörter).',
      'Keine privaten Details, sachlicher Grund.',
    ],
    modelHints: [
      'Struktur: Anrede → Anlass/Entschuldigung → Grund → Terminvorschlag → Bitte um Bestätigung → Gruß.',
      'Nutzen Sie Formulierungen wie „Leider ist es mir nicht möglich..." / „Wäre es Ihnen möglich...?"',
    ],
  },
  {
    id: 'schreiben-t2-2',
    teil: 2,
    title: 'Formelle Nachricht: Beschwerde über einen Lieferfehler',
    situation: 'Sie haben für Ihre Abteilung bei der Firma OfficePlus Büromaterial bestellt. Die Lieferung ist heute angekommen, aber es fehlen 10 Druckerpatronen und einige Ordner sind beschädigt. Schreiben Sie eine Nachricht an die Firma OfficePlus.',
    taskPoints: [
      'Nennen Sie den Grund für Ihre Nachricht (Bestellung/Lieferung).',
      'Beschreiben Sie das Problem genau (fehlende/beschädigte Ware).',
      'Erklären Sie, was Sie erwarten (Ersatz/Nachlieferung).',
      'Bitten Sie um eine baldige Antwort.',
    ],
    minWords: 80,
    maxWords: 120,
    timeMinutes: 25,
    checklist: [
      'Alle 4 Inhaltspunkte sind behandelt.',
      'Formell und sachlich formuliert (nicht aggressiv).',
      'Das Problem ist konkret beschrieben (was fehlt, was beschädigt ist).',
      'Die Forderung ist klar (Nachlieferung/Ersatz).',
      'Bitte um zeitnahe Antwort vorhanden.',
      'Anrede und Gruß passend.',
      'Wortanzahl passt (ca. 100 Wörter).',
      'Höflich aber bestimmt (z. B. „Ich bitte Sie, ...").',
    ],
    modelHints: [
      'Nennen Sie wenn möglich eine Bestellnummer (im Test können Sie eine erfinden, z. B. Bestellnr. 47291).',
      'Bleiben Sie sachlich: Beschreiben statt beschuldigen.',
    ],
  },
];
