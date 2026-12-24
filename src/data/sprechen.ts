export interface SprechenCard {
  id: string;
  teil: 1 | 2;
  title: string;
  prompt: string;
  points: string[];
  usefulPhrases: { de: string; note?: string }[];
  followUps?: string[];
}

export const SPRECHEN_CARDS: SprechenCard[] = [
  // Teil 1: Presentation topics
  {
    id: 'sprechen-t1-1',
    teil: 1,
    title: 'Sollen Kinder im Haushalt helfen?',
    prompt: 'Halten Sie eine kurze Präsentation zum Thema: „Sollen Kinder im Haushalt helfen?"',
    points: [
      'Einleitung: Thema vorstellen und Relevanz nennen.',
      'Vorteile: Welche Vorteile hat es, wenn Kinder im Haushalt mithelfen?',
      'Nachteile/Probleme: Welche Schwierigkeiten kann es geben?',
      'Eigene Erfahrung: Wie war es bei Ihnen oder in Ihrem Umfeld?',
      'Schluss: Ihre persönliche Meinung und ein Fazit.',
    ],
    usefulPhrases: [
      { de: 'Ich möchte heute über das Thema ... sprechen.', note: 'Einleitung' },
      { de: 'Dieses Thema ist wichtig, weil ...', note: 'Relevanz' },
      { de: 'Ein Vorteil ist, dass ...', note: 'Pro' },
      { de: 'Auf der anderen Seite kann es problematisch sein, wenn ...', note: 'Contra' },
      { de: 'Aus meiner eigenen Erfahrung kann ich berichten, dass ...', note: 'Erfahrung' },
      { de: 'Zusammenfassend bin ich der Meinung, dass ...', note: 'Fazit' },
    ],
  },
  {
    id: 'sprechen-t1-2',
    teil: 1,
    title: 'Ist es besser, in der Stadt oder auf dem Land zu leben?',
    prompt: 'Halten Sie eine kurze Präsentation zum Thema: „Ist es besser, in der Stadt oder auf dem Land zu leben?"',
    points: [
      'Einleitung: Thema und warum viele Menschen darüber nachdenken.',
      'Vorteile des Lebens in der Stadt (oder auf dem Land).',
      'Nachteile / Herausforderungen.',
      'Ihre persönliche Erfahrung oder ein Beispiel.',
      'Fazit: Was würden Sie persönlich bevorzugen und warum?',
    ],
    usefulPhrases: [
      { de: 'Viele Menschen stellen sich die Frage, ob ...', note: 'Einleitung' },
      { de: 'Für das Leben in der Stadt spricht, dass ...', note: 'Pro' },
      { de: 'Dagegen spricht jedoch, dass ...', note: 'Contra' },
      { de: 'Ich selbst habe die Erfahrung gemacht, dass ...', note: 'Erfahrung' },
      { de: 'Alles in allem würde ich ... bevorzugen, weil ...', note: 'Fazit' },
    ],
  },
  {
    id: 'sprechen-t1-3',
    teil: 1,
    title: 'Sollte man während des Studiums im Ausland arbeiten?',
    prompt: 'Halten Sie eine kurze Präsentation zum Thema: „Sollte man während des Studiums oder der Ausbildung im Ausland arbeiten?"',
    points: [
      'Einleitung: Thema vorstellen.',
      'Vorteile (z. B. Sprache, Erfahrung, Unabhängigkeit).',
      'Nachteile (z. B. Kosten, Heimweh, Organisation).',
      'Eigene Erfahrung oder Beispiel aus dem Umfeld.',
      'Fazit mit persönlicher Empfehlung.',
    ],
    usefulPhrases: [
      { de: 'Ein Auslandsaufenthalt bietet die Möglichkeit, ...', note: 'Vorteil' },
      { de: 'Man darf aber nicht vergessen, dass ...', note: 'Contra' },
      { de: 'Hinzu kommt, dass ...', note: 'Ergänzung' },
      { de: 'Wenn ich mich entscheiden müsste, würde ich ...', note: 'Fazit' },
    ],
  },
  {
    id: 'sprechen-t1-4',
    teil: 1,
    title: 'Online-Shopping oder Einkauf im Geschäft?',
    prompt: 'Halten Sie eine kurze Präsentation zum Thema: „Ist Online-Shopping besser als der Einkauf im Geschäft?"',
    points: [
      'Einleitung: Bedeutung des Themas im Alltag.',
      'Vorteile des Online-Shoppings.',
      'Nachteile des Online-Shoppings / Vorteile des Geschäfts.',
      'Eigene Erfahrung.',
      'Fazit: Wie kaufen Sie am liebsten ein?',
    ],
    usefulPhrases: [
      { de: 'Heutzutage bestellen immer mehr Menschen Produkte im Internet.', note: 'Einleitung' },
      { de: 'Der größte Vorteil des Online-Shoppings ist ...', note: 'Pro' },
      { de: 'Andererseits fehlt beim Online-Kauf ..., weil ...', note: 'Contra' },
      { de: 'Ich persönlich kaufe ... lieber, da ...', note: 'Fazit' },
    ],
  },

  // Teil 2: Discussion / planning
  {
    id: 'sprechen-t2-1',
    teil: 2,
    title: 'Diskussion: Einen gemeinsamen Ausflug planen',
    prompt: 'Sie und Ihr Gesprächspartner möchten zusammen einen Wochenendausflug für eine Gruppe von Freunden organisieren. Planen Sie gemeinsam.',
    points: [
      'Wohin soll der Ausflug gehen? (Stadt, Natur, See, ...)',
      'Wie reisen Sie? (Zug, Auto, Fahrrad ...)',
      'Was machen Sie vor Ort?',
      'Wie teilen Sie die Kosten auf?',
      'Wie informieren Sie die Gruppe?',
    ],
    usefulPhrases: [
      { de: 'Was hältst du davon, wenn wir ...?', note: 'Vorschlag' },
      { de: 'Das ist eine gute Idee, aber wir sollten auch bedenken, dass ...', note: 'Einwand' },
      { de: 'Ich bin damit einverstanden. / Da stimme ich dir zu.', note: 'Zustimmung' },
      { de: 'Könnten wir uns vielleicht auf ... einigen?', note: 'Kompromiss' },
      { de: 'Sollen wir das so festhalten?', note: 'Zusammenfassung' },
    ],
    followUps: ['Wer ist verantwortlich für die Buchung?', 'Was machen wir bei schlechtem Wetter?'],
  },
  {
    id: 'sprechen-t2-2',
    teil: 2,
    title: 'Diskussion: Ein Abschiedsgeschenk für eine Kollegin',
    prompt: 'Eine beliebte Kollegin verlässt Ihre Firma. Sie und Ihr Gesprächspartner sollen gemeinsam ein Abschiedsgeschenk organisieren.',
    points: [
      'Welches Geschenk ist passend?',
      'Wie viel Geld soll jeder geben?',
      'Wo und wann übergeben Sie das Geschenk?',
      'Soll es auch eine Abschiedskarte oder eine kleine Feier geben?',
      'Wer übernimmt welche Aufgaben?',
    ],
    usefulPhrases: [
      { de: 'Ich hätte einen Vorschlag: ...', note: 'Vorschlag' },
      { de: 'Das finde ich persönlich nicht so passend, weil ...', note: 'Höflich ablehnen' },
      { de: 'Wie wäre es, wenn wir stattdessen ...?', note: 'Alternative' },
      { de: 'Damit bin ich einverstanden.', note: 'Zustimmung' },
      { de: 'Dann können wir also festhalten, dass ...', note: 'Zusammenfassung' },
    ],
    followUps: ['Was machen wir, wenn jemand nicht zahlen möchte?', 'Soll der Chef auch unterschreiben?'],
  },
  {
    id: 'sprechen-t2-3',
    teil: 2,
    title: 'Diskussion: Sportveranstaltung für Mitarbeiter planen',
    prompt: 'Ihre Firma möchte eine Sportveranstaltung für die Mitarbeiter organisieren. Planen Sie die Veranstaltung gemeinsam.',
    points: [
      'Welche Sportart oder Aktivität passt für alle?',
      'Wann und wo soll die Veranstaltung stattfinden?',
      'Wie motivieren Sie auch weniger sportliche Kollegen?',
      'Was gibt es zu essen und zu trinken?',
      'Wer kümmert sich um die Organisation?',
    ],
    usefulPhrases: [
      { de: 'Wir sollten darauf achten, dass alle mitmachen können.', note: 'Vorschlag' },
      { de: 'Guter Punkt. Ergänzend würde ich sagen, dass ...', note: 'Ergänzung' },
      { de: 'Da bin ich anderer Meinung, denn ...', note: 'Widerspruch' },
      { de: 'Das ist ein fairer Kompromiss.', note: 'Kompromiss' },
      { de: 'Lass uns die wichtigsten Punkte noch einmal zusammenfassen.', note: 'Zusammenfassung' },
    ],
    followUps: ['Brauchen wir einen Plan B bei Regen?', 'Soll es auch Preise geben?'],
  },
];
