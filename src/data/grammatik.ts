export interface GrammarDrill {
  id: string;
  type: 'fill' | 'transform' | 'mc';
  prompt: string;
  answer: string;
  options?: string[];
  explanation: string;
  difficulty: 'easy' | 'exam';
}

export interface GrammarTopic {
  id: string;
  title: string;
  level: 'B2';
  goal: string;
  examUse: string;
  formulaTable: { label: string; pattern: string; note: string }[];
  commonMistakes: { wrong: string; correct: string; why: string }[];
  guidedExamples: { de: string; focus: string; why: string }[];
  drills: GrammarDrill[];
  recap: string[];
  srsSeeds: { front: string; back: string; example?: string }[];
}

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'konjunktiv2',
    title: 'Konjunktiv II (Gegenwart & Vergangenheit)',
    level: 'B2',
    goal: 'Learn to talk about unreal situations, polite requests, wishes, and advice. (Deutsch: Irreales, Höflichkeit, Wünsche, Ratschläge ausdrücken.)',
    examUse: 'Goethe B2 uses this in Schreiben (forum suggestions: “Es wäre sinnvoll, wenn...”), Sprechen (polite discussion/compromises), and Lesen/Hören (hypothetical statements).',
    formulaTable: [
      { label: 'Present unreal', pattern: 'Wenn + Subjekt + ... Konjunktiv II, (würde + Infinitiv / könnte / hätte / wäre)', note: 'Wenn ich mehr Zeit hätte, würde ich mehr lernen.' },
      { label: 'Past unreal', pattern: 'Wenn + Subjekt + ... hätte/wäre + Partizip II, hätte/wäre + Partizip II', note: 'Wenn ich das gewusst hätte, wäre ich früher gekommen.' },
      { label: 'Polite request', pattern: 'Könnten/Würden Sie bitte ...?', note: 'Softer than “Können Sie...?”' },
      { label: 'Advice', pattern: 'An deiner Stelle würde ich ... / Du solltest ...', note: 'Common in speaking and writing.' },
    ],
    commonMistakes: [
      { wrong: 'Wenn ich würde haben mehr Zeit...', correct: 'Wenn ich mehr Zeit hätte,...', why: 'Never use “würde + haben/sein” in the wenn-clause. Use hätte/wäre.' },
      { wrong: 'Wenn ich Zeit habe, würde ich... (mixed real/unreal)', correct: 'Wenn ich Zeit hätte, würde ich...', why: 'Unreal condition needs Konjunktiv II in both logic parts.' },
    ],
    guidedExamples: [
      { de: 'Wenn ich mehr Zeit hätte, würde ich jeden Tag Deutsch üben.', focus: 'hätte / würde ... üben', why: 'Present unreal condition: condition uses “hätte”, result uses “würde + infinitive”.' },
      { de: 'Könnten Sie mir bitte sagen, wo der Raum ist?', focus: 'Könnten Sie', why: 'Polite request in formal context — perfect for B2 Schreiben Teil 2 tone.' },
      { de: 'An deiner Stelle würde ich mich früher bewerben.', focus: 'würde ich ... bewerben', why: 'Advice structure. Very useful in forum responses and speaking.' },
      { de: 'Wenn wir das früher gewusst hätten, hätten wir anders geplant.', focus: 'hätten ... gewusst / hätten ... geplant', why: 'Past unreal: both parts use hätte/wäre + Partizip II.' },
    ],
    drills: [
      { id: 'k2-1', type: 'fill', difficulty: 'easy', prompt: 'Wenn ich mehr Geld ___ (haben), würde ich ein neues Auto kaufen.', answer: 'hätte', options: ['habe', 'hätte', 'würde haben'], explanation: 'Irreal present condition needs Konjunktiv II: haben → hätte. Never “würde haben”.' },
      { id: 'k2-2', type: 'mc', difficulty: 'easy', prompt: 'Wähle die höfliche B2-Form: “___ Sie mir bitte helfen?”', answer: 'Könnten', options: ['Können', 'Könnten', 'Konnten', 'Würdet'], explanation: 'Polite request uses Konjunktiv II: “Könnten Sie...?”' },
      { id: 'k2-3', type: 'fill', difficulty: 'easy', prompt: 'An deiner Stelle ___ ich mich sofort bewerben. (würde / werde)', answer: 'würde', explanation: 'Advice = Konjunktiv II: “An deiner Stelle würde ich...”.' },
      { id: 'k2-4', type: 'transform', difficulty: 'exam', prompt: 'Forme höflicher um: “Schicken Sie mir die Information.”', answer: 'Könnten Sie mir bitte die Information schicken?', explanation: 'In B2 Schreiben, polite Konjunktiv II sounds professional and exam-appropriate.' },
      { id: 'k2-5', type: 'fill', difficulty: 'exam', prompt: 'Wenn wir früher losgefahren ___ (sein), hätten wir den Zug noch erreicht.', answer: 'wären', explanation: 'Past unreal with movement/change of state uses “wäre”: wären losgefahren.' },
    ],
    recap: [
      'Use Konjunktiv II for unreal situations, polite requests, wishes, and advice.',
      'Key forms: hätte, wäre, könnte, würde + Infinitiv. No “würde haben/sein” in the wenn-clause.',
      'B2 exam move: use “Es wäre sinnvoll, wenn...” / “Könnten Sie bitte...?” in Schreiben.',
    ],
    srsSeeds: [
      { front: 'Konjunktiv II: “If I had more time...” (DE)', back: 'Wenn ich mehr Zeit hätte,...', example: 'Wenn ich mehr Zeit hätte, würde ich mehr üben.' },
      { front: 'Polite B2 request: “Could you please...?”', back: 'Könnten Sie bitte ...?', example: 'Könnten Sie mir bitte die Unterlagen schicken?' },
      { front: 'Advice formula (B2)', back: 'An deiner Stelle würde ich ...', example: 'An deiner Stelle würde ich mich früher bewerben.' },
    ],
  },
  {
    id: 'passiv',
    title: 'Passiv & Passiversatzformen',
    level: 'B2',
    goal: 'Learn to focus on the action/result, not who does it. (Deutsch: Handlung/Ergebnis betonen statt Täter.)',
    examUse: 'Common in Lesen (news/reports), Hören (announcements), and Schreiben (formal descriptions/processes). B2 also expects Passiversatz.',
    formulaTable: [
      { label: 'Vorgangspassiv', pattern: 'werden + Partizip II', note: 'Der Vertrag wird unterschrieben.' },
      { label: 'Passiv Präteritum', pattern: 'wurde + Partizip II', note: 'Der Vertrag wurde unterschrieben.' },
      { label: 'Passiv mit Modalverb', pattern: 'Modalverb + Partizip II + werden', note: 'Das muss gemacht werden.' },
      { label: 'Passiversatz', pattern: 'sich lassen + Infinitiv / sein + zu + Infinitiv / man ...', note: 'Das lässt sich lösen. / Das ist zu lösen.' },
    ],
    commonMistakes: [
      { wrong: 'Die Tür ist geöffnet. (= action in progress?)', correct: 'Die Tür wird geöffnet. (action) / Die Tür ist geöffnet. (state)', why: '“wird geöffnet” = process; “ist geöffnet” = result/state (Zustandspassiv).' },
      { wrong: 'Das muss gemacht geworden.', correct: 'Das muss gemacht werden.', why: 'Modal passive uses “werden” at the end, not “geworden”.' },
    ],
    guidedExamples: [
      { de: 'Der Termin wird auf nächste Woche verschoben.', focus: 'wird ... verschoben', why: 'Present process passive. The focus is the appointment, not who moves it.' },
      { de: 'Die Regeln müssen klar erklärt werden.', focus: 'müssen ... erklärt werden', why: 'Modal passive: obligation without naming the actor — common in formal writing.' },
      { de: 'Dieses Problem lässt sich leicht lösen.', focus: 'lässt sich ... lösen', why: 'Passiversatz with “sich lassen + Infinitiv” expresses possibility elegantly (B2 style).' },
      { de: 'Die Unterlagen sind bis Freitag einzureichen.', focus: 'sind ... einzureichen', why: '“sein + zu + Infinitiv” = must/should be done. Very common in instructions.' },
    ],
    drills: [
      { id: 'pas-1', type: 'transform', difficulty: 'easy', prompt: 'Aktiv → Passiv: “Man renoviert das Rathaus.”', answer: 'Das Rathaus wird renoviert.', explanation: 'Object becomes subject; verb becomes “wird + Partizip II”.' },
      { id: 'pas-2', type: 'mc', difficulty: 'easy', prompt: 'Welcher Satz ist korrektes Passiv mit Modalverb?', answer: 'Der Vertrag muss heute unterschrieben werden.', options: ['Der Vertrag muss heute unterschrieben werden.', 'Der Vertrag muss heute werden unterschrieben.', 'Der Vertrag wird heute müssen unterschrieben.'], explanation: 'Formula: modal + Partizip II + werden (at end).' },
      { id: 'pas-3', type: 'mc', difficulty: 'exam', prompt: 'Welche Passiversatzform bedeutet “Man kann das Problem lösen”?', answer: 'Das Problem lässt sich lösen.', options: ['Das Problem ist zu lösen.', 'Das Problem lässt sich lösen.', 'Das Problem ist gelöst.'], explanation: '“lässt sich + Infinitiv” = can be done. “ist zu lösen” means must be solved.' },
      { id: 'pas-4', type: 'fill', difficulty: 'exam', prompt: 'Die Regeln ___ streng ___ (beachten müssen, sein+zu).', answer: 'sind streng zu beachten', explanation: '“sein + zu + Infinitiv” expresses obligation/passive meaning.' },
    ],
    recap: [
      'Vorgangspassiv: werden + Partizip II. Modal passive: modal + Partizip II + werden.',
      'Zustand vs process: ist geöffnet (state) vs wird geöffnet (action).',
      'B2 upgrade: use Passiversatz (lässt sich..., ist zu..., man...).',
    ],
    srsSeeds: [
      { front: 'Passiv mit Modalverb: “must be done” formula', back: 'muss + Partizip II + werden', example: 'Das muss heute gemacht werden.' },
      { front: 'Passiversatz (possibility): “can be solved”', back: 'lässt sich lösen', example: 'Das Problem lässt sich leicht lösen.' },
    ],
  },
  {
    id: 'nomen-verb',
    title: 'Nomen-Verb-Verbindungen (Funktionsverbgefüge)',
    level: 'B2',
    goal: 'Learn fixed verb+noun chunks that make your German sound formal and B2-level. (Deutsch: feste Verbindungen für formellen Stil.)',
    examUse: 'High value in Schreiben (formal tone) and Lesen (journalistic style). They show lexical range in the exam.',
    formulaTable: [
      { label: 'Structure', pattern: 'Verb (grammar) + Nomen (meaning) (+ Präposition)', note: 'eine Entscheidung treffen = entscheiden' },
      { label: 'Tip', pattern: 'Learn as chunks', note: 'Do not translate word by word.' },
    ],
    commonMistakes: [
      { wrong: 'eine Entscheidung machen', correct: 'eine Entscheidung treffen', why: 'Fixed collocation in German.' },
      { wrong: 'Rücksicht nehmen die Kollegen', correct: 'Rücksicht auf die Kollegen nehmen', why: 'The preposition is part of the chunk: Rücksicht nehmen auf + Akk.' },
    ],
    guidedExamples: [
      { de: 'Wir müssen heute eine Entscheidung treffen.', focus: 'eine Entscheidung treffen', why: 'Means “decide”; sounds more formal than “entscheiden” in writing.' },
      { de: 'Viele Einwohner üben Kritik an dem Projekt.', focus: 'Kritik üben an + Dat', why: 'Formal/journalistic alternative to “kritisieren”.' },
      { de: 'Dieses Thema spielt eine wichtige Rolle.', focus: 'eine Rolle spielen', why: 'Common in B2 essays and presentations to signal importance.' },
      { de: 'Für Rückfragen stehe ich Ihnen gerne zur Verfügung.', focus: 'zur Verfügung stehen', why: 'Perfect formal closing phrase for Schreiben Teil 2.' },
    ],
    drills: [
      { id: 'nv-1', type: 'mc', difficulty: 'easy', prompt: 'Welche Verbindung ist korrekt für “entscheiden”?', answer: 'eine Entscheidung treffen', options: ['eine Entscheidung machen', 'eine Entscheidung treffen', 'eine Entscheidung geben'], explanation: 'Fixed chunk: eine Entscheidung treffen.' },
      { id: 'nv-2', type: 'fill', difficulty: 'easy', prompt: 'Dieses Thema ___ eine wichtige Rolle. (spielen/nehmen/machen)', answer: 'spielt', explanation: 'Fixed chunk: eine Rolle spielen.' },
      { id: 'nv-3', type: 'fill', difficulty: 'exam', prompt: 'Wir müssen auf die Bedürfnisse der Kunden Rücksicht ___.', answer: 'nehmen', explanation: 'Rücksicht nehmen auf + Akk.' },
      { id: 'nv-4', type: 'transform', difficulty: 'exam', prompt: 'Formeller: “Der Chef kritisierte den Vorschlag.” (nutze NVV)', answer: 'Der Chef übte Kritik an dem Vorschlag.', explanation: 'kritisieren = Kritik üben an (+ Dativ). Great B2 upgrade.' },
    ],
    recap: [
      'Nomen-Verb-Verbindungen = formal chunks (verb + noun + preposition).',
      'Learn them as full units: treffen, üben, nehmen, spielen, stehen...',
      'Use them in Schreiben to sound more B2/formal.',
    ],
    srsSeeds: [
      { front: 'NVV: to make a decision', back: 'eine Entscheidung treffen', example: 'Wir müssen eine Entscheidung treffen.' },
      { front: 'NVV: to criticize (formal)', back: 'Kritik üben an + Dativ', example: 'Sie übt Kritik an dem Plan.' },
      { front: 'NVV: to be available (formal)', back: 'zur Verfügung stehen', example: 'Ich stehe Ihnen zur Verfügung.' },
    ],
  },
  {
    id: 'konnektoren',
    title: 'Zweiteilige Konnektoren',
    level: 'B2',
    goal: 'Connect ideas precisely and show argument structure. (Deutsch: Argumente klar und logisch verbinden.)',
    examUse: 'Essential for Schreiben Teil 1 (forum arguments) and Sprechen (balanced opinions). Examiners listen/read for these connectors.',
    formulaTable: [
      { label: 'both / and', pattern: 'sowohl ... als auch ...', note: 'Sowohl Kinder als auch Erwachsene ...' },
      { label: 'not only / but also', pattern: 'nicht nur ... sondern auch ...', note: 'Second part emphasized.' },
      { label: 'either / or', pattern: 'entweder ... oder ...', note: 'Alternative.' },
      { label: 'neither / nor', pattern: 'weder ... noch ...', note: 'No extra “nicht”.' },
      { label: 'the more / the more', pattern: 'je ..., desto/umso ...', note: 'je-clause: verb at end; desto-clause: comparative then verb.' },
      { label: 'admittedly / but', pattern: 'zwar ..., aber ...', note: 'Concession = strong B2 move.' },
    ],
    commonMistakes: [
      { wrong: 'Je mehr ich lerne, desto ich werde sicherer.', correct: 'Je mehr ich lerne, desto sicherer werde ich.', why: 'After “desto/umso + comparative”, the verb comes immediately.' },
      { wrong: 'Er hat weder nicht angerufen...', correct: 'Er hat weder angerufen noch geschrieben.', why: '“weder...noch” is already negative. Don’t add “nicht”.' },
    ],
    guidedExamples: [
      { de: 'Zwar ist das Leben in der Stadt teuer, aber es gibt viele Möglichkeiten.', focus: 'Zwar ..., aber ...', why: 'Perfect B2 concession: show both sides, then give your position.' },
      { de: 'Sowohl meine Freunde als auch meine Familie unterstützen mich.', focus: 'sowohl ... als auch ...', why: 'Adds two subjects/ideas cleanly.' },
      { de: 'Je mehr ich übe, desto sicherer werde ich in der Prüfung.', focus: 'Je ..., desto ...', why: 'Shows cause/proportion; remember the special word order.' },
      { de: 'Man kann entweder mit dem Bus fahren oder zu Fuß gehen.', focus: 'entweder ... oder ...', why: 'Clear alternative — useful in planning/discussion tasks.' },
    ],
    drills: [
      { id: 'kon-1', type: 'fill', difficulty: 'easy', prompt: '___ das Wetter schlecht war, ___ sind wir spazieren gegangen. (zwar/aber)', answer: 'Zwar, aber', explanation: 'zwar...aber = concession/contrast.' },
      { id: 'kon-2', type: 'fill', difficulty: 'easy', prompt: 'Je länger ich hier wohne, ___ besser gefällt es mir.', answer: 'desto', explanation: 'je...desto/umso comparative pattern.' },
      { id: 'kon-3', type: 'mc', difficulty: 'exam', prompt: 'Welcher Konnektor passt? “Er ist ___ freundlich ___ kompetent.”', answer: 'sowohl ... als auch', options: ['weder ... noch', 'entweder ... oder', 'sowohl ... als auch', 'zwar ... aber'], explanation: 'Both qualities are true: sowohl...als auch.' },
      { id: 'kon-4', type: 'transform', difficulty: 'exam', prompt: 'Verbinde: “Er kann gut programmieren. Er kann auch gut präsentieren.” (nicht nur...sondern auch)', answer: 'Er kann nicht nur gut programmieren, sondern auch gut präsentieren.', explanation: 'Places extra emphasis on the second skill.' },
    ],
    recap: [
      'Two-part connectors make your argument structure visible to the examiner.',
      'High-value for B2: zwar...aber, einerseits...andererseits, je...desto.',
      'Watch word order: “desto besser werde ich” (verb after comparative).',
    ],
    srsSeeds: [
      { front: 'Connector: admittedly..., but... (DE)', back: 'zwar ..., aber ...', example: 'Zwar ist es teuer, aber es lohnt sich.' },
      { front: 'Connector word order: the more..., the more...', back: 'Je ..., desto ... (desto + Komparativ + Verb)', example: 'Je mehr ich lerne, desto sicherer werde ich.' },
    ],
  },
  {
    id: 'relativsaetze',
    title: 'Relativsätze',
    level: 'B2',
    goal: 'Add information to nouns precisely and avoid short, choppy sentences. (Deutsch: Informationen elegant an ein Nomen anbinden.)',
    examUse: 'Improves writing and speaking complexity. Also common in Lesen texts where you must track references.',
    formulaTable: [
      { label: 'Pronoun gender/number', pattern: 'follows the noun it refers to', note: 'der Mann, der... / die Frau, die... / das Kind, das...' },
      { label: 'Case', pattern: 'follows function INSIDE the relative clause', note: 'Der Mann, dem ich helfe... (helfen + Dativ)' },
      { label: 'Genitive', pattern: 'dessen / deren / dessen / deren', note: 'Die Frau, deren Auto...' },
      { label: 'Preposition', pattern: 'Präposition + Relativpronomen', note: 'das Thema, über das wir gesprochen haben' },
    ],
    commonMistakes: [
      { wrong: 'Der Mann, den ich geholfen habe...', correct: 'Der Mann, dem ich geholfen habe...', why: 'Case comes from verb in the relative clause: helfen + Dativ = dem.' },
      { wrong: 'Die Frau, dessen Auto...', correct: 'Die Frau, deren Auto...', why: 'Genitive feminine/plural = deren.' },
    ],
    guidedExamples: [
      { de: 'Der Kollege, dem ich den Bericht geschickt habe, ist heute krank.', focus: 'dem', why: '“schicken + Dativ (wem?)” → dem. Case is from inside the relative clause.' },
      { de: 'Das ist die Firma, für die ich arbeite.', focus: 'für die', why: 'Preposition + relative pronoun. “Firma” is feminine → die.' },
      { de: 'Die Frau, deren Auto vor der Tür steht, ist meine Nachbarin.', focus: 'deren', why: 'Genitive feminine reference: deren Auto.' },
    ],
    drills: [
      { id: 'rel-1', type: 'fill', difficulty: 'easy', prompt: 'Der Kollege, ___ ich geholfen habe, war sehr dankbar. (Dativ)', answer: 'dem', explanation: 'helfen + Dativ → dem.' },
      { id: 'rel-2', type: 'mc', difficulty: 'easy', prompt: 'Wähle richtig: “Die Frau, ___ Auto vor der Tür steht, ist meine Nachbarin.”', answer: 'deren', options: ['der', 'deren', 'dessen', 'die'], explanation: 'Genitive feminine = deren.' },
      { id: 'rel-3', type: 'fill', difficulty: 'exam', prompt: 'Das ist das Thema, über ___ wir gestern gesprochen haben.', answer: 'das', explanation: 'Thema is neuter; preposition über + Akkusativ → über das.' },
      { id: 'rel-4', type: 'fill', difficulty: 'exam', prompt: 'Die Kinder, mit ___ wir gesprochen haben, kommen aus Berlin.', answer: 'denen', explanation: 'Dativ plural after preposition “mit” = denen.' },
    ],
    recap: [
      'Gender/number from the noun; case from the role inside the relative clause.',
      'Dativ plural = denen. Genitive = dessen/deren.',
      'Preposition stays before the relative pronoun: für die, über das, mit denen.',
    ],
    srsSeeds: [
      { front: 'Relative pronoun: helfen + ___ (der Mann)', back: 'dem (Der Mann, dem ich helfe...)', example: 'Der Mann, dem ich geholfen habe, war dankbar.' },
      { front: 'Relative genitive feminine (die Frau, ___ Auto...)', back: 'deren', example: 'Die Frau, deren Auto da steht, ist meine Nachbarin.' },
    ],
  },
  {
    id: 'indirekte-rede',
    title: 'Indirekte Rede & Konjunktiv I',
    level: 'B2',
    goal: 'Report what someone said in a neutral/formal way. (Deutsch: Aussagen wiedergeben.)',
    examUse: 'Useful in Lesen/Hören (news, statements) and can elevate Schreiben style when reporting opinions.',
    formulaTable: [
      { label: 'Konjunktiv I', pattern: 'Infinitiv stem + e/est/e/en/et/en', note: 'er habe, sie komme, er sei' },
      { label: 'Common forms', pattern: 'sei, habe, könne, werde, komme', note: 'Most frequent in real texts.' },
      { label: 'Fallback', pattern: 'If K I = Indikativ, use K II', note: 'sie haben (ind.) → reported: sie hätten' },
    ],
    commonMistakes: [
      { wrong: 'Er sagte, er hat keine Zeit. (formal context)', correct: 'Er sagte, er habe keine Zeit.', why: 'In B2/formal reporting, Konjunktiv I shows distance/reporting.' },
      { wrong: 'Confuse K I/K II: er käme (KII) vs er komme (KI)', correct: 'Reporting: er komme (K I)', why: 'K I is the default for indirect speech; K II is fallback or hypothetical.' },
    ],
    guidedExamples: [
      { de: 'Der Sprecher erklärte, die Lage sei ernst.', focus: 'sei', why: 'Konjunktiv I of “sein” is “sei” — common in news/reporting.' },
      { de: 'Sie sagte, sie habe den Bericht schon geschickt.', focus: 'habe', why: 'Konjunktiv I of “haben”. Pronoun changed (ich → sie).' },
      { de: 'Er behauptete, sie hätten den Termin vergessen.', focus: 'hätten', why: 'K I “haben” would look like indicative; fallback to K II “hätten”.' },
    ],
    drills: [
      { id: 'ir-1', type: 'fill', difficulty: 'easy', prompt: 'Der Sprecher erklärte, die Lage ___ (sein) ernst.', answer: 'sei', explanation: 'Konjunktiv I of sein = sei.' },
      { id: 'ir-2', type: 'fill', difficulty: 'easy', prompt: 'Er sagte, er ___ (haben) keine Zeit.', answer: 'habe', explanation: 'Konjunktiv I of haben = habe.' },
      { id: 'ir-3', type: 'mc', difficulty: 'exam', prompt: 'Welche Form ist Konjunktiv I von “kommen” (er)?', answer: 'er komme', options: ['er kommt', 'er komme', 'er käme', 'er kam'], explanation: 'Konjunktiv I: komm + e = komme. “käme” is K II.' },
      { id: 'ir-4', type: 'transform', difficulty: 'exam', prompt: 'Indirekte Rede: Die Lehrerin sagt: „Ich bin zufrieden.“', answer: 'Die Lehrerin sagt, sie sei zufrieden.', explanation: 'bin → sei; pronoun ich → sie.' },
    ],
    recap: [
      'Konjunktiv I reports speech neutrally: habe, sei, komme, könne.',
      'If K I looks like indicative, use K II as fallback.',
      'Change pronouns/time references when needed.',
    ],
    srsSeeds: [
      { front: 'Konjunktiv I of sein (er/sie)', back: 'sei', example: 'Er sagte, er sei müde.' },
      { front: 'Konjunktiv I of haben (er/sie)', back: 'habe', example: 'Sie sagte, sie habe keine Zeit.' },
    ],
  },
  {
    id: 'partizipial',
    title: 'Partizipialattribute (erweiterte Partizipien)',
    level: 'B2',
    goal: 'Understand and build compact noun descriptions used in formal texts. (Deutsch: dichte, formelle Nominalgruppen verstehen/bilden.)',
    examUse: 'Mostly in Lesen (newspapers/formal texts). In writing, use sparingly for a B2 style boost; clarity comes first.',
    formulaTable: [
      { label: 'Partizip I (active/ongoing)', pattern: 'der lachende Mann = der Mann, der lacht', note: 'Infinitiv + d + adjective ending' },
      { label: 'Partizip II (passive/completed)', pattern: 'das gekochte Essen = Essen, das gekocht wurde', note: 'Partizip II + adjective ending' },
      { label: 'Extended', pattern: 'die [von der Firma veröffentlichte] Statistik', note: 'Extra info between article and noun.' },
    ],
    commonMistakes: [
      { wrong: 'die veröffentlicht Statistik', correct: 'die veröffentlichte Statistik', why: 'Participle acts like an adjective and needs the right ending.' },
      { wrong: 'Building overly long chains in speaking', correct: 'Use a relative clause in speech', why: 'Partizipialattribute are mainly written/formal.' },
    ],
    guidedExamples: [
      { de: 'Die steigenden Preise belasten viele Haushalte.', focus: 'steigenden', why: 'Partizip I shows ongoing action: prices that are rising.' },
      { de: 'Die gestern veröffentlichte Statistik zeigt einen klaren Trend.', focus: 'veröffentlichte', why: 'Partizip II (completed/passive) + adjective ending.' },
      { de: 'Alle an dem Projekt beteiligten Mitarbeiter wurden eingeladen.', focus: 'beteiligten', why: 'Extended participle phrase gives compact extra info before the noun.' },
    ],
    drills: [
      { id: 'pa-1', type: 'transform', difficulty: 'easy', prompt: 'Relativsatz → Partizip I: “Die Kinder, die im Garten spielen, sind laut.”', answer: 'Die im Garten spielenden Kinder sind laut.', explanation: 'Active/ongoing action becomes Partizip I + adjective ending.' },
      { id: 'pa-2', type: 'transform', difficulty: 'exam', prompt: 'Relativsatz → Partizip II: “Die E-Mail, die gestern geschickt wurde, ist wichtig.”', answer: 'Die gestern geschickte E-Mail ist wichtig.', explanation: 'Passive/completed action becomes Partizip II with adjective ending.' },
      { id: 'pa-3', type: 'mc', difficulty: 'exam', prompt: 'Welche Form passt? “Die ___ (steigen) Mieten sind ein Problem.”', answer: 'steigenden', options: ['steigende', 'steigenden', 'gestiegenen', 'gesteigte'], explanation: 'Plural adjective ending after “die”: steigenden.' },
    ],
    recap: [
      'Partizip I = active/ongoing; Partizip II = passive/completed.',
      'Participle takes adjective endings (like any adjective before a noun).',
      'Read them confidently in B2 Lesen; use simple ones in writing for style.',
    ],
    srsSeeds: [
      { front: 'Partizip I means... / Partizip II means...', back: 'Partizip I = active/ongoing. Partizip II = passive/completed.', example: 'die steigenden Preise / die veröffentlichte Statistik' },
    ],
  },
];
