export type LesenTeil = 1 | 2 | 3 | 4 | 5;

export interface LesenOption { id: string; text: string; }
export interface LesenQuestion {
  id: string;
  prompt: string; // the question/statement/gap
  options: LesenOption[];
  correct: string; // option id
  explanation: string;
}

export interface LesenSet {
  id: string;
  teil: LesenTeil;
  title: string;
  instruction: string;
  // For text-heavy parts
  text?: string;
  source?: string;
  questions: LesenQuestion[];
  // For part 1/4 style matching where options are shared texts
  sharedOptions?: LesenOption[];
}

export const LESEN_SETS: LesenSet[] = [
  // TEIL 1: Opinion matching (5 people, 6 opinions/texts, match who says what) - 2 sets
  {
    id: 'lesen-t1-s1',
    teil: 1,
    title: 'Teil 1: Meinungen zum Thema Homeoffice',
    instruction: 'Lesen Sie die Aussagen von fünf Personen (1–5) zum Thema Homeoffice. Ordnen Sie jeder Person die passende Überschrift (A–G) zu. Eine Überschrift passt nicht.',
    questions: [
      { id: 't1s1q1', prompt: 'Person 1: Jonas, 34, Softwareentwickler', options: [], correct: 'B', explanation: 'Jonas betont die höhere Produktivität und die gesparte Pendelzeit. Überschrift B („Weniger Stress, mehr Leistung") passt, weil er Vorteile für Konzentration und Zeit nennt.' },
      { id: 't1s1q2', prompt: 'Person 2: Martina, 52, Teamleiterin', options: [], correct: 'E', explanation: 'Martina sieht den Verlust des persönlichen Austauschs als größtes Problem. Überschrift E („Der direkte Kontakt fehlt mir") trifft ihre Sorge genau.' },
      { id: 't1s1q3', prompt: 'Person 3: Ali, 28, Grafikdesigner', options: [], correct: 'A', explanation: 'Ali fordert klare Regeln von der Firma, sonst verschwimmen Grenzen. A („Klare Grenzen sind notwendig") entspricht seiner Forderung nach verbindlichen Rahmenbedingungen.' },
      { id: 't1s1q4', prompt: 'Person 4: Sabine, 41, Buchhalterin', options: [], correct: 'G', explanation: 'Sabine beschreibt das Hybridmodell als ideale Lösung. G („Die Mischung macht es aus") fasst ihre Position zusammen.' },
      { id: 't1s1q5', prompt: 'Person 5: Thomas, 60, Vertriebsmitarbeiter', options: [], correct: 'D', explanation: 'Thomas fürchtet um den Zusammenhalt und die Sichtbarkeit im Team. D („Ich habe Angst, den Anschluss zu verlieren") passt zu seiner Sorge, übersehen zu werden.' },
    ],
    sharedOptions: [
      { id: 'A', text: 'Klare Grenzen sind notwendig' },
      { id: 'B', text: 'Weniger Stress, mehr Leistung' },
      { id: 'C', text: 'Zu Hause fehlen mir die technischen Möglichkeiten' },
      { id: 'D', text: 'Ich habe Angst, den Anschluss zu verlieren' },
      { id: 'E', text: 'Der direkte Kontakt fehlt mir' },
      { id: 'F', text: 'Nur im Büro kann man kreativ sein' },
      { id: 'G', text: 'Die Mischung macht es aus' },
    ],
    text: `Person 1 (Jonas): „Seit ich drei Tage pro Woche von zu Hause arbeite, bin ich deutlich konzentrierter. Der Weg ins Büro hat mich täglich fast zwei Stunden gekostet. Diese Zeit investiere ich jetzt in die Arbeit oder in meine Familie. Natürlich muss man diszipliniert sein, aber für mich überwiegen die Vorteile klar."

Person 2 (Martina): „Als Teamleiterin merke ich, wie schwer es ist, ein Teamgefühl aufzubauen, wenn alle nur per Video zugeschaltet sind. Die kurzen Gespräche in der Kaffeeküche, das spontane Lachen – das alles fehlt. Konflikte lassen sich per E-Mail viel schlechter lösen als im direkten Gespräch."

Person 3 (Ali): „Ich arbeite gern zu Hause, aber am Anfang habe ich oft bis spät abends noch Mails beantwortet. Irgendwann war ich total erschöpft. Jetzt habe ich mit meinem Chef feste Erreichbarkeitszeiten vereinbart. Ohne solche Absprachen funktioniert das auf Dauer nicht."

Person 4 (Sabine): „Für mich ist das Modell ideal, zwei Tage im Büro und drei zu Hause zu sein. Im Büro kann ich mich mit Kollegen austauschen und Termine mit Kunden wahrnehmen. Zu Hause erledige ich konzentriert die Zahlen. Beides allein wäre nichts für mich."

Person 5 (Thomas): „Ich gehöre einer älteren Generation an. Mir fällt die digitale Zusammenarbeit schwerer, und ich habe das Gefühl, dass jüngere Kollegen mich kaum noch wahrnehmen, wenn ich nicht vor Ort bin. Ich brauche das Büro, um dazuzugehören."`,
  },
  {
    id: 'lesen-t1-s2',
    teil: 1,
    title: 'Teil 1: Meinungen zum Thema Ehrenamt',
    instruction: 'Lesen Sie die Aussagen von fünf Personen (1–5) zum Thema Ehrenamt. Ordnen Sie jeder Person die passende Überschrift (A–G) zu. Eine Überschrift passt nicht.',
    questions: [
      { id: 't1s2q1', prompt: 'Person 1: Lena, 23, Studentin', options: [], correct: 'C', explanation: 'Lena berichtet, dass ihr das Ehrenamt beruflich Türen geöffnet hat. C („Eine Investition in die eigene Zukunft") passt, da sie den praktischen Nutzen für den Lebenslauf betont.' },
      { id: 't1s2q2', prompt: 'Person 2: Herr Yilmaz, 67, Rentner', options: [], correct: 'F', explanation: 'Er engagiert sich, weil er gebraucht werden möchte und Struktur sucht. F („Endlich wieder gebraucht werden") beschreibt seine Motivation.' },
      { id: 't1s2q3', prompt: 'Person 3: Priya, 38, Ärztin', options: [], correct: 'A', explanation: 'Priya will etwas zurückgeben, fühlt sich aber zeitlich überlastet. A („Guter Wille, wenig Zeit") trifft den Konflikt exakt.' },
      { id: 't1s2q4', prompt: 'Person 4: Marko, 45, Handwerker', options: [], correct: 'B', explanation: 'Marko kritisiert, dass Ehrenamt professionelle Arbeit ersetzt. B („Freiwillige Arbeit darf feste Stellen nicht ersetzen") ist seine klare Position.' },
      { id: 't1s2q5', prompt: 'Person 5: Claudia, 31, Mutter', options: [], correct: 'E', explanation: 'Claudia betont den sozialen Aspekt und neue Freundschaften. E („Dabei habe ich tolle Menschen kennengelernt") passt am besten.' },
    ],
    sharedOptions: [
      { id: 'A', text: 'Guter Wille, wenig Zeit' },
      { id: 'B', text: 'Freiwillige Arbeit darf feste Stellen nicht ersetzen' },
      { id: 'C', text: 'Eine Investition in die eigene Zukunft' },
      { id: 'D', text: 'Ohne finanzielle Anerkennung mache ich nicht mit' },
      { id: 'E', text: 'Dabei habe ich tolle Menschen kennengelernt' },
      { id: 'F', text: 'Endlich wieder gebraucht werden' },
      { id: 'G', text: 'Politik sollte sich mehr engagieren' },
    ],
    text: `Person 1 (Lena): „Ich helfe seit zwei Jahren einmal pro Woche in einer Flüchtlingsberatung. Anfangs wollte ich einfach etwas Sinnvolles tun. Inzwischen habe ich gemerkt, dass mir die Erfahrung auch im Studium und bei Bewerbungen sehr hilft. Arbeitgeber finden soziales Engagement beeindruckend."

Person 2 (Herr Yilmaz): „Nach 40 Jahren Berufstätigkeit wusste ich nach der Rente erst nicht, was ich mit mir anfangen soll. Jetzt betreue ich im Sportverein die Jugendmannschaft. Das gibt meinem Alltag einen Rhythmus, und ich habe das Gefühl, dass meine Erfahrung noch zählt."

Person 3 (Priya): „Als Ärztin sehe ich täglich, wo Hilfe fehlt. Deshalb behandle ich zweimal im Monat kostenlos Patienten in einer Obdachlosenpraxis. Ich würde gern öfter kommen, aber mein Beruf und meine Familie lassen einfach nicht mehr zu."

Person 4 (Marko): „Ich repariere ehrenamtlich Fahrräder für Bedürftige. Das mache ich gern. Aber wenn ich sehe, dass die Stadt immer mehr Aufgaben an Vereine abgibt, statt Personal einzustellen, ärgert mich das. Freiwilligkeit ist gut, aber sie ist kein Ersatz für bezahlte Arbeitsplätze."

Person 5 (Claudia): „Als ich mit meinem Kind neu in die Stadt gezogen bin, kannte ich niemanden. Über das Ehrenamt in der Schulbibliothek habe ich andere Eltern getroffen und richtige Freundschaften aufgebaut. Die Arbeit selbst macht Spaß, aber die Gemeinschaft bedeutet mir am meisten."`,
  },

  // TEIL 2: Text with sentence gap-fill (6 gaps, 4 options each typical) - 2 sets
  {
    id: 'lesen-t2-s1',
    teil: 2,
    title: 'Teil 2: Textlücke – Warum wir Schlaf brauchen',
    instruction: 'Lesen Sie den Text. Wählen Sie für jede Lücke (1–4) die richtige Lösung (a, b oder c).',
    text: `Warum wir Schlaf brauchen

Viele Menschen betrachten Schlaf als verlorene Zeit. Dabei ist er für Körper und Geist unverzichtbar. Während wir schlafen, verarbeitet das Gehirn die Eindrücke des Tages. (1) ___ Besonders wichtig ist der Schlaf auch für das Immunsystem: Wer dauerhaft zu wenig schläft, wird nachweislich häufiger krank.

Trotz dieses Wissens schlafen Erwachsene in Deutschland im Durchschnitt weniger als noch vor zwanzig Jahren. Experten sehen einen Grund dafür in der ständigen Erreichbarkeit durch Smartphones. (2) ___ Das blaue Licht der Bildschirme signalisiert dem Körper außerdem, dass es noch Tag sei.

Was kann man tun? Schlafmediziner empfehlen, feste Zeiten einzuhalten und das Schlafzimmer kühl und dunkel zu halten. (3) ___ Schon kleine Veränderungen im Alltag können die Schlafqualität deutlich verbessern.

Wer trotz guter Gewohnheiten langfristig schlecht schläft, sollte ärztlichen Rat suchen. (4) ___ Denn gesunder Schlaf ist keine Nebensache, sondern eine Grundlage für Lebensqualität.`,
    questions: [
      { id: 't2s1q1', prompt: 'Lücke (1)', options: [
        { id: 'a', text: 'Deshalb sollte man tagsüber möglichst viele Nickerchen machen.' },
        { id: 'b', text: 'So werden neue Informationen im Gedächtnis gespeichert und Gelerntes gefestigt.' },
        { id: 'c', text: 'Aus diesem Grund träumen manche Menschen besonders intensiv.' },
      ], correct: 'b', explanation: 'Der Satz davor nennt die Verarbeitung von Eindrücken; (b) führt diesen Gedanken logisch fort (Speicherung im Gedächtnis). (a) ist ein nicht belegter Ratschlag, (c) wechselt das Thema auf Träume.' },
      { id: 't2s1q2', prompt: 'Lücke (2)', options: [
        { id: 'a', text: 'Viele Menschen nutzen das Gerät sogar, um ihre Schlafdauer zu messen.' },
        { id: 'b', text: 'Daher kaufen immer mehr Menschen teure Matratzen.' },
        { id: 'c', text: 'Viele checken noch kurz vor dem Einschlafen Nachrichten und Mails.' },
      ], correct: 'c', explanation: 'Die ständige Erreichbarkeit wird durch (c) konkretisiert (Nachrichten vor dem Schlafen). Der folgende Satz über blaues Licht passt direkt dazu. (a) widerspricht dem Problem nicht logisch, passt aber nicht zur Licht-Argumentation; (b) ist thematisch fern.' },
      { id: 't2s1q3', prompt: 'Lücke (3)', options: [
        { id: 'a', text: 'Auch auf Koffein am Abend und schwere Mahlzeiten sollte man verzichten.' },
        { id: 'b', text: 'Im Urlaub schlafen die meisten Menschen ohnehin besser.' },
        { id: 'c', text: 'Morgenmenschen haben im Beruf oft deutliche Vorteile.' },
      ], correct: 'a', explanation: '(a) ergänzt die Reihe konkreter Empfehlungen (feste Zeiten, kühles Zimmer + Koffein/ Mahlzeiten vermeiden). (b) und (c) führen neue, irrelevante Themen ein.' },
      { id: 't2s1q4', prompt: 'Lücke (4)', options: [
        { id: 'a', text: 'Schlaftabletten sind in der Apotheke rezeptfrei erhältlich.' },
        { id: 'b', text: 'Hinter Schlafproblemen können nämlich auch gesundheitliche Ursachen stecken.' },
        { id: 'c', text: 'Früher haben die Menschen deutlich länger geschlafen als heute.' },
      ], correct: 'b', explanation: 'Die Empfehlung, ärztlichen Rat zu suchen, wird durch (b) begründet (mögliche gesundheitliche Ursachen). (a) ist ein riskanter Kurzschluss, (c) wiederholt den Einleitungsgedanken ohne Bezug zum Arztbesuch.' },
    ],
  },
  {
    id: 'lesen-t2-s2',
    teil: 2,
    title: 'Teil 2: Textlücke – Lebensmittelverschwendung',
    instruction: 'Lesen Sie den Text. Wählen Sie für jede Lücke (1–4) die richtige Lösung (a, b oder c).',
    text: `Lebensmittelverschwendung – ein vermeidbares Problem

In Deutschland landen jedes Jahr Millionen Tonnen Lebensmittel im Müll. Ein großer Teil davon wäre noch genießbar gewesen. (1) ___ Besonders häufig werden Brot, Obst und Gemüse weggeworfen.

Die Gründe sind vielfältig. Viele Verbraucher kaufen mehr ein, als sie tatsächlich brauchen. (2) ___ Außerdem werden Produkte oft aussortiert, nur weil sie nicht perfekt aussehen oder das Mindesthaltbarkeitsdatum erreicht ist.

Dabei bedeutet das Mindesthaltbarkeitsdatum nicht, dass ein Lebensmittel ab diesem Tag verdorben ist. (3) ___ Ein einfacher Geruchs- und Geschmackstest hilft oft weiter.

Jeder kann einen Beitrag leisten: mit einem Einkaufszettel, einer realistischen Planung und kreativer Resteverwertung. (4) ___ So spart man nicht nur Geld, sondern schont auch die Umwelt.`,
    questions: [
      { id: 't2s1q1', prompt: 'Lücke (1)', options: [
        { id: 'a', text: 'Das betrifft nicht nur Privathaushalte, sondern auch Supermärkte und Restaurants.' },
        { id: 'b', text: 'Deshalb essen viele Menschen lieber in der Kantine.' },
        { id: 'c', text: 'In anderen Ländern ist das Problem längst gelöst.' },
      ], correct: 'a', explanation: '(a) erweitert die Perspektive sinnvoll (nicht nur Haushalte) und passt zum allgemeinen Ton. (b) ist unlogisch, (c) ist eine unbelegte Behauptung, die nicht passt.' },
      { id: 't2s1q2', prompt: 'Lücke (2)', options: [
        { id: 'a', text: 'Supermärkte haben deshalb kürzere Öffnungszeiten eingeführt.' },
        { id: 'b', text: 'Große Angebots packungen verleiten dazu, mehr mitzunehmen, als man verbrauchen kann.' },
        { id: 'c', text: 'Bioprodukte sind vielen Kunden zu teuer.' },
      ], correct: 'b', explanation: '(b) gibt eine konkrete Ursache für Überkäufe an und passt perfekt zum Satz davor. (a) ist erfunden, (c) wechselt das Thema zum Preis.' },
      { id: 't2s1q3', prompt: 'Lücke (3)', options: [
        { id: 'a', text: 'Es gibt lediglich an, bis wann der Hersteller die beste Qualität garantiert.' },
        { id: 'b', text: 'Seitdem kaufen die Menschen bewusst weniger ein.' },
        { id: 'c', text: 'Deshalb sollte man grundsätzlich nur frische Produkte kaufen.' },
      ], correct: 'a', explanation: '(a) erklärt die Bedeutung des Mindesthaltbarkeitsdatums präzise – genau das, was der Kontext verlangt. (b) zieht eine falsche Folge, (c) widerspricht der Aussage des Absatzes.' },
      { id: 't2s1q4', prompt: 'Lücke (4)', options: [
        { id: 'a', text: 'Lebensmittel sollten grundsätzlich im Kühlschrank aufbewahrt werden.' },
        { id: 'b', text: 'Viele Restaurants bieten inzwischen kleinere Portionen an.' },
        { id: 'c', text: 'Aus Gemüseresten lässt sich zum Beispiel noch eine Suppe kochen.' },
      ], correct: 'c', explanation: '(c) ist ein konkretes Beispiel für „kreative Resteverwertung“, die im Satz davor genannt wird. (a) ist zu allgemein, (b) wechselt zur Restaurant-Perspektive.' },
    ],
  },

  // TEIL 3: Multiple choice on a longer article (6 questions) - 2 sets
  {
    id: 'lesen-t3-s1',
    teil: 3,
    title: 'Teil 3: Artikel – Das Mehrgenerationenhaus',
    instruction: 'Lesen Sie den Artikel. Wählen Sie bei jeder Aufgabe (1–5) die richtige Lösung (a, b oder c).',
    text: `Zusammen leben, voneinander lernen

In einem unscheinbaren Haus am Rand von Leipzig wohnen Menschen, die sich sonst vielleicht nie begegnet wären: die 78-jährige ehemalige Lehrerin Helga, der 29-jährige Informatiker Ben, die alleinerziehende Mutter Sara mit ihrer Tochter sowie ein junges Paar aus Syrien. Sie alle leben in einem sogenannten Mehrgenerationenhaus.

Die Idee ist einfach: Unterschiedliche Generationen und Lebenswelten teilen sich nicht nur ein Gebäude, sondern auch den Alltag. Die Bewohner haben eigene Wohnungen, aber es gibt eine große Gemeinschaftsküche, einen Garten und einen gemeinsamen Raum für Feste oder Hausversammlungen. „Man muss nichts zusammen machen", erklärt die Haussprecherin. „Aber man kann. Und genau das macht den Unterschied."

Helga schätzt vor allem die Sicherheit. Als sie nach einer Operation vorübergehend Hilfe brauchte, war sofort jemand da. Ben wiederum genießt es, nach der Arbeit nicht allein vor dem Bildschirm zu sitzen. Er hilft Helga beim Online-Banking, sie backt ihm dafür gelegentlich einen Kuchen. Solche kleinen Absprachen entstehen spontan.

Nicht immer läuft alles harmonisch. Am Anfang gab es Streit über Lautstärke und die Nutzung der Waschmaschine. „Wir mussten erst lernen, offen zu sprechen, ohne den anderen zu verletzen", sagt Sara. Heute gibt es klare Regeln, die alle gemeinsam beschlossen haben. Einmal im Monat trifft sich die Hausgemeinschaft, um Probleme zu besprechen.

Das Projekt wird teilweise von der Stadt gefördert. Trotzdem ist die Miete nicht niedriger als anderswo. Was die Bewohner hält, ist nicht der Preis, sondern das Gefühl, Teil einer Gemeinschaft zu sein. „Ich kenne hier mehr Menschen als in meinem alten Viertel nach zehn Jahren", sagt Ben.`,
    questions: [
      { id: 't3s1q1', prompt: '1. Im Mehrgenerationenhaus ...', options: [
        { id: 'a', text: 'teilen sich alle Bewohner eine einzige große Wohnung.' },
        { id: 'b', text: 'leben Menschen aus unterschiedlichen Lebenssituationen zusammen.' },
        { id: 'c', text: 'dürfen nur Familien mit Kindern einziehen.' },
      ], correct: 'b', explanation: 'Der erste Absatz zeigt die Vielfalt (Rentnerin, Informatiker, alleinerziehende Mutter, junges Paar). (a) ist falsch: sie haben eigene Wohnungen. (c) widerspricht dem Text.' },
      { id: 't3s1q2', prompt: '2. Die Haussprecherin betont, dass ...', options: [
        { id: 'a', text: 'gemeinsame Aktivitäten freiwillig sind.' },
        { id: 'b', text: 'alle Bewohner an festen Terminen teilnehmen müssen.' },
        { id: 'c', text: 'die Gemeinschaftsküche der wichtigste Raum ist.' },
      ], correct: 'a', explanation: 'Zitat: „Man muss nichts zusammen machen. Aber man kann." Das betont die Freiwilligkeit. (b) widerspricht direkt, (c) wird nicht gesagt.' },
      { id: 't3s1q3', prompt: '3. Das Beispiel von Helga und Ben zeigt, dass ...', options: [
        { id: 'a', text: 'ältere Menschen junge Menschen finanziell unterstützen.' },
        { id: 'b', text: 'die Bewohner sich gegenseitig im Alltag helfen.' },
        { id: 'c', text: 'technische Probleme im Haus häufig sind.' },
      ], correct: 'b', explanation: 'Ben hilft bei Online-Banking, Helga backt Kuchen – gegenseitige, spontane Hilfe. (a) und (c) sind nicht im Text belegt.' },
      { id: 't3s1q4', prompt: '4. Konflikte im Haus ...', options: [
        { id: 'a', text: 'wurden durch klare, gemeinsam beschlossene Regeln reduziert.' },
        { id: 'b', text: 'führten dazu, dass einige Bewohner ausgezogen sind.' },
        { id: 'c', text: 'gibt es heute nicht mehr, weil alle sich gut verstehen.' },
      ], correct: 'a', explanation: 'Der Text nennt Anfangsstreit und erklärt die Lösung: gemeinsam beschlossene Regeln + monatliches Treffen. (b) wird nie erwähnt, (c) ist zu absolut („laufen nicht immer harmonisch").' },
      { id: 't3s1q5', prompt: '5. Die Bewohner bleiben vor allem wegen ...', options: [
        { id: 'a', text: 'der niedrigen Miete im Haus.' },
        { id: 'b', text: 'der Unterstützung durch die Stadt.' },
        { id: 'c', text: 'des Gemeinschaftsgefühls.' },
      ], correct: 'c', explanation: 'Letzter Absatz: „Was die Bewohner hält, ist nicht der Preis, sondern das Gefühl, Teil einer Gemeinschaft zu sein." (a) wird explizit verneint, (b) ist nur Nebeninfo.' },
    ],
  },
  {
    id: 'lesen-t3-s2',
    teil: 3,
    title: 'Teil 3: Artikel – Lernen im Erwachsenenalter',
    instruction: 'Lesen Sie den Artikel. Wählen Sie bei jeder Aufgabe (1–5) die richtige Lösung (a, b oder c).',
    text: `Es ist nie zu spät

Viele Erwachsene glauben, dass man nach der Schule oder Ausbildung „fertig" mit dem Lernen ist. Doch der Arbeitsmarkt verändert sich schnell: Neue Technologien, andere Arbeitsformen und steigende Anforderungen machen lebenslanges Lernen zur Notwendigkeit.

Die Volkshochschule in Hannover hat darauf reagiert. Neben klassischen Sprachkursen bietet sie inzwischen auch Kurse zu digitaler Kompetenz, Bewerbungstraining und sogar Programmieren für Anfänger an. Besonders gefragt sind Abendkurse, weil sie sich gut mit dem Beruf vereinbaren lassen. „Unsere Teilnehmenden sind zwischen 25 und 70 Jahre alt", berichtet Kursleiterin Monika Schreiber. „Was sie verbindet, ist die Motivation, etwas Neues anzufangen."

Allerdings gibt es auch Hindernisse. Viele Berufstätige sind nach einem langen Arbeitstag erschöpft. Andere zweifeln an sich selbst und fragen sich, ob sie mit jüngeren Teilnehmenden mithalten können. Monika Schreiber kennt diese Sorgen: „In der Praxis zeigt sich aber, dass ältere Lernende oft disziplinierter sind und ihre Erfahrung ein großer Vorteil ist."

Auch Unternehmen haben den Wert erkannt. Einige Firmen geben ihren Mitarbeitenden bezahlte Lernzeit oder übernehmen Kursgebühren. Das ist nicht nur großzügig, sondern auch wirtschaftlich sinnvoll: Wer sich weiterbildet, arbeitet sicherer und bleibt motiviert. Trotzdem profitieren längst nicht alle Beschäftigten von solchen Angeboten.

Für Monika Schreiber ist die wichtigste Botschaft: Lernen hat kein Verfallsdatum. „Entscheidend ist nicht das Alter, sondern der erste Schritt."`,
    questions: [
      { id: 't3s2q1', prompt: '1. Laut Text ist lebenslanges Lernen wichtig, weil ...', options: [
        { id: 'a', text: 'der Arbeitsmarkt sich ständig verändert.' },
        { id: 'b', text: 'die Schule die Schüler nicht gut genug vorbereitet.' },
        { id: 'c', text: 'Arbeitgeber nur noch junge Menschen einstellen.' },
      ], correct: 'a', explanation: 'Der erste Absatz nennt explizit neue Technologien, andere Arbeitsformen, steigende Anforderungen. (b) und (c) werden nicht behauptet.' },
      { id: 't3s2q2', prompt: '2. Die Volkshochschule in Hannover ...', options: [
        { id: 'a', text: 'bietet nur noch digitale Kurse an.' },
        { id: 'b', text: 'hat ihr Angebot an die Bedürfnisse Erwachsener angepasst.' },
        { id: 'c', text: 'richtet sich hauptsächlich an Menschen über 60.' },
      ], correct: 'b', explanation: 'Sie bietet neben Sprachkursen auch digitale Kompetenz, Bewerbungstraining, Programmieren an; Abendkurse passen zu Berufstätigen. (a) „nur noch digital" ist falsch, (c) widerspricht „25 bis 70".' },
      { id: 't3s2q3', prompt: '3. Welche Schwierigkeit wird im Text genannt?', options: [
        { id: 'a', text: 'Die Kurse der Volkshochschule sind zu teuer.' },
        { id: 'b', text: 'Manche Erwachsene trauen sich das Lernen nicht zu.' },
        { id: 'c', text: 'Es gibt zu wenige Kursleiterinnen.' },
      ], correct: 'b', explanation: 'Der dritte Absatz nennt Zweifel am eigenen Können („ob sie mit jüngeren Teilnehmenden mithalten können"). (a) und (c) kommen nicht vor.' },
      { id: 't3s2q4', prompt: '4. Laut Monika Schreiber haben ältere Lernende ...', options: [
        { id: 'a', text: 'Schwierigkeiten mit der Disziplin.' },
        { id: 'b', text: 'oft Vorteile durch Erfahrung und Disziplin.' },
        { id: 'c', text: 'weniger Motivation als jüngere.' },
      ], correct: 'b', explanation: 'Zitat: „ältere Lernende oft disziplinierter sind und ihre Erfahrung ein großer Vorteil ist." (a) und (c) sind das Gegenteil.' },
      { id: 't3s2q5', prompt: '5. Unternehmen unterstützen Weiterbildung, weil ...', options: [
        { id: 'a', text: 'sie gesetzlich dazu verpflichtet sind.' },
        { id: 'b', text: 'sie damit Kosten sparen wollen, ohne Kurse zu bezahlen.' },
        { id: 'c', text: 'weitergebildete Mitarbeitende motivierter und sicherer arbeiten.' },
      ], correct: 'c', explanation: 'Text: „nicht nur großzügig, sondern auch wirtschaftlich sinnvoll: Wer sich weiterbildet, arbeitet sicherer und bleibt motiviert." (a) nicht genannt, (b) widerspricht (manche übernehmen Kursgebühren).' },
    ],
  },
];
