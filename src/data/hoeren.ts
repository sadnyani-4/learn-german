export type HoerenTeil = 1 | 2 | 3 | 4;

export interface HoerenOption { id: string; text: string; }
export interface HoerenQuestion {
  id: string;
  prompt: string;
  options: HoerenOption[];
  correct: string;
  explanation: string;
}

export interface HoerenSet {
  id: string;
  teil: HoerenTeil;
  title: string;
  instruction: string;
  audioText: string; // spoken via Web Speech API
  transcript: string;
  playLimit: number | null; // null = unlimited, 1 or 2 = exam-like
  questions: HoerenQuestion[];
  vocabulary: { word: string; meaning: string }[];
}

export const HOEREN_SETS: HoerenSet[] = [
  // Teil 1: short opinion/statements - 5 speakers (often like Teil 1)
  {
    id: 'hoeren-t1-s1',
    teil: 1,
    title: 'Teil 1: Fünf Meinungen – Stadt oder Land?',
    instruction: 'Sie hören fünf kurze Aussagen. Sie hören jeden Text nur einmal. Wählen Sie zu jeder Aussage die passende Überschrift.',
    playLimit: 1,
    audioText: `Aussage eins. Ich bin vor zwei Jahren aufs Land gezogen, und ich bereue es keine Sekunde. Morgens höre ich Vögel statt Verkehr. Klar, der nächste Supermarkt ist weiter weg, aber dafür kenne ich meine Nachbarn persönlich. In der Stadt war ich oft einsam, obwohl ständig Menschen um mich herum waren.
Aussage zwei. Für mich kommt nur die Stadt infrage. Ich arbeite im Theater und brauche das kulturelle Angebot. Auf dem Land hätte ich das Gefühl, etwas zu verpassen. Außerdem bin ich froh, dass ich kein Auto brauche.
Aussage drei. Ich finde die Diskussion sinnlos. Wichtig ist doch nicht, wo man wohnt, sondern wie man lebt. Man kann auch in der Stadt im Grünen wohnen oder auf dem Land online arbeiten. Die Gegensätze werden oft übertrieben.
Aussage vier. Als meine Kinder klein waren, war das Dorf perfekt. Jetzt, wo sie ausgezogen sind, fühle ich mich dort isoliert. Der Bus fährt nur zweimal am Tag. Deshalb denke ich darüber nach, wieder in die Stadt zu ziehen.
Aussage fünf. Ich pendle jeden Tag eine Stunde zur Arbeit in die Stadt. Das ist anstrengend, aber meine Familie wollte unbedingt ein Haus mit Garten. Am Wochenende genieße ich die Ruhe hier sehr. Unter der Woche frage ich mich manchmal, ob es die richtige Entscheidung war.`,
    transcript: `1: Aufs Land gezogen, keine Sekunde bereut; Vögel statt Verkehr; kennt Nachbarn; in der Stadt trotz Menschen einsam.
2: Nur Stadt infrage; arbeitet im Theater, braucht Kultur; auf dem Land würde etwas fehlen; kein Auto nötig.
3: Diskussion sinnlos; wichtig ist wie man lebt, nicht wo; Gegensätze übertrieben.
4: Dorf war mit kleinen Kindern perfekt; jetzt isoliert, Bus nur zweimal täglich; denkt an Umzug in die Stadt.
5: Pendelt täglich eine Stunde; Haus mit Garten für Familie; am Wochenende Ruhe genießen, unter der Woche Zweifel.`,
    vocabulary: [
      { word: 'bereuen', meaning: 'to regret' },
      { word: 'das kulturelle Angebot', meaning: 'cultural offerings' },
      { word: 'pendeln', meaning: 'to commute' },
      { word: 'isoliert', meaning: 'isolated' },
    ],
    questions: [
      { id: 'h1s1q1', prompt: 'Aussage 1 passt zu:', options: [
        { id: 'a', text: 'Auf dem Land habe ich mehr Lebensqualität gefunden.' },
        { id: 'b', text: 'Ohne Auto ist das Landleben unmöglich.' },
        { id: 'c', text: 'Ich vermisse die Anonymität der Stadt.' },
      ], correct: 'a', explanation: 'Sprecherin 1 betont Ruhe, Nachbarschaft und weniger Einsamkeit – klar mehr Lebensqualität auf dem Land.' },
      { id: 'h1s1q2', prompt: 'Aussage 2 passt zu:', options: [
        { id: 'a', text: 'Das Stadtleben ist mir zu hektisch.' },
        { id: 'b', text: 'Die Stadt passt besser zu meinem Lebensstil.' },
        { id: 'c', text: 'Ich möchte später aufs Land ziehen.' },
      ], correct: 'b', explanation: 'Theater, Kultur, kein Auto – die Stadt passt zu ihrem Lebensstil.' },
      { id: 'h1s1q3', prompt: 'Aussage 3 passt zu:', options: [
        { id: 'a', text: 'Der Wohnort ist weniger wichtig als die Lebensweise.' },
        { id: 'b', text: 'Man sollte in der Stadt und auf dem Land wohnen.' },
        { id: 'c', text: 'Die Stadt bietet heute auch viel Grün.' },
      ], correct: 'a', explanation: 'Er sagt: nicht wo man wohnt, sondern wie man lebt. Gegensätze übertrieben.' },
      { id: 'h1s1q4', prompt: 'Aussage 4 passt zu:', options: [
        { id: 'a', text: 'Das Dorf ist ideal für ältere Menschen.' },
        { id: 'b', text: 'Meine Lebenssituation hat sich verändert.' },
        { id: 'c', text: 'Gute Busverbindungen sind auf dem Land wichtig.' },
      ], correct: 'b', explanation: 'Früher mit Kindern perfekt, jetzt isoliert – die Lebenssituation hat sich geändert; deshalb Umzugswunsch.' },
      { id: 'h1s1q5', prompt: 'Aussage 5 passt zu:', options: [
        { id: 'a', text: 'Ich bin mit meiner Wohnentscheidung hin- und hergerissen.' },
        { id: 'b', text: 'Meine Familie möchte zurück in die Stadt.' },
        { id: 'c', text: 'Am Wochenende arbeite ich meistens.' },
      ], correct: 'a', explanation: 'Er genießt am Wochenende die Ruhe, zweifelt aber unter der Woche wegen des Pendelns – hin- und hergerissen.' },
    ],
  },
  {
    id: 'hoeren-t1-s2',
    teil: 1,
    title: 'Teil 1: Kurze Meldungen im Radio',
    instruction: 'Sie hören fünf kurze Radiomeldungen. Sie hören jeden Text nur einmal. Wählen Sie die richtige Aussage.',
    playLimit: 1,
    audioText: `Meldung eins. Die Stadtbibliothek bleibt wegen Renovierungsarbeiten ab kommenden Montag für zwei Wochen geschlossen. Bereits ausgeliehene Medien können in dieser Zeit in der Zweigstelle Nord zurückgegeben werden. Der Online-Katalog ist weiterhin erreichbar.
Meldung zwei. Wegen eines Streiks im Nahverkehr fahren am Freitag keine Stadtbusse. Die S-Bahn verkehrt nach einem Sonderfahrplan. Fahrgäste werden gebeten, auf das Fahrrad oder Fahrgemeinschaften auszuweichen.
Meldung drei. Am Samstag findet im Stadtpark das jährliche Sommerfest statt. Bei Regen wird die Veranstaltung in die Bürgerhalle verlegt. Der Eintritt ist frei, für Getränke und Essen wird eine kleine Gebühr erhoben.
Meldung vier. Die Volkshochschule erweitert ihr Herbstprogramm um Kurse zur künstlichen Intelligenz. Anmeldungen sind ab sofort online möglich. Da die Plätze begrenzt sind, wird eine frühe Anmeldung empfohlen.
Meldung fünf. Auf der A7 kommt es zwischen Hannover und Hamburg wegen einer Baustelle in beiden Richtungen zu erheblichen Verzögerungen. Autofahrer sollten mindestens dreißig Minuten mehr einplanen oder auf die A27 ausweichen.`,
    transcript: `1: Stadtbibliothek ab Montag 2 Wochen geschlossen (Renovierung); Rückgabe in Zweigstelle Nord; Online-Katalog erreichbar.
2: Freitag Streik im Nahverkehr, keine Stadtbusse; S-Bahn Sonderfahrplan; Ausweichen auf Fahrrad/Fahrgemeinschaften.
3: Samstag Sommerfest im Stadtpark; bei Regen in Bürgerhalle; Eintritt frei, Essen/Getränke gegen Gebühr.
4: VHS erweitert Herbstprogramm um KI-Kurse; Anmeldung ab sofort online; Plätze begrenzt.
5: A7 Hannover-Hamburg Baustelle, erhebliche Verzögerungen beide Richtungen; 30 Minuten mehr einplanen oder A27.`,
    vocabulary: [
      { word: 'ausweichen auf', meaning: 'to switch to / use as alternative' },
      { word: 'erheblich', meaning: 'considerable/significant' },
      { word: 'verlegen', meaning: 'to relocate (an event)' },
    ],
    questions: [
      { id: 'h1s2q1', prompt: 'Meldung 1: Was ist richtig?', options: [
        { id: 'a', text: 'Die Bibliothek ist zwei Wochen nicht nutzbar.' },
        { id: 'b', text: 'Medien können in der Zweigstelle Nord abgegeben werden.' },
        { id: 'c', text: 'Der Online-Katalog ist während der Renovierung gesperrt.' },
      ], correct: 'b', explanation: 'Rückgabe in Zweigstelle Nord ist möglich. Die Bibliothek selbst ist geschlossen, aber nicht „nicht nutzbar" insgesamt (Online-Katalog geht).' },
      { id: 'h1s2q2', prompt: 'Meldung 2: Was ist richtig?', options: [
        { id: 'a', text: 'Am Freitag fahren keine öffentlichen Verkehrsmittel.' },
        { id: 'b', text: 'Die S-Bahn fährt normal.' },
        { id: 'c', text: 'Fahrgäste sollen alternative Wege nutzen.' },
      ], correct: 'c', explanation: 'S-Bahn fährt (Sonderfahrplan), also (a) falsch. (b) falsch (Sonderfahrplan). (c) entspricht „auf Fahrrad oder Fahrgemeinschaften ausweichen".' },
      { id: 'h1s2q3', prompt: 'Meldung 3: Was ist richtig?', options: [
        { id: 'a', text: 'Das Fest fällt bei Regen aus.' },
        { id: 'b', text: 'Man muss keinen Eintritt bezahlen.' },
        { id: 'c', text: 'Essen und Getränke sind kostenlos.' },
      ], correct: 'b', explanation: 'Eintritt frei. Bei Regen wird verlegt (nicht abgesagt). Essen/Getränke kosten etwas.' },
      { id: 'h1s2q4', prompt: 'Meldung 4: Was ist richtig?', options: [
        { id: 'a', text: 'Man kann sich nur persönlich anmelden.' },
        { id: 'b', text: 'Die KI-Kurse sind neu im Programm.' },
        { id: 'c', text: 'Es gibt genug Plätze für alle Interessierten.' },
      ], correct: 'b', explanation: '„Erweitert ihr Herbstprogramm um Kurse zur künstlichen Intelligenz" = neu. Anmeldung online, Plätze begrenzt.' },
      { id: 'h1s2q5', prompt: 'Meldung 5: Was ist richtig?', options: [
        { id: 'a', text: 'Die Störung betrifft nur die Fahrtrichtung Hamburg.' },
        { id: 'b', text: 'Autofahrer sollten mehr Zeit einplanen.' },
        { id: 'c', text: 'Die A27 ist ebenfalls gesperrt.' },
      ], correct: 'b', explanation: '„Mindestens dreißig Minuten mehr einplanen" = mehr Zeit. Beide Richtungen betroffen, A27 als Ausweichroute empfohlen.' },
    ],
  },

  // Teil 2: one longer interview/monologue (detail understanding)
  {
    id: 'hoeren-t2-s1',
    teil: 2,
    title: 'Teil 2: Interview – Der Beruf Tierpflegerin',
    instruction: 'Sie hören ein Interview. Sie hören den Text einmal. Wählen Sie die richtige Lösung (a, b oder c).',
    playLimit: 1,
    audioText: `Moderator: Heute bei uns im Studio ist Lara König. Sie arbeitet seit acht Jahren als Tierpflegerin im Zoo. Frau König, wie sind Sie zu diesem Beruf gekommen?
Lara König: Eigentlich durch ein Praktikum in der Schulzeit. Ich wollte immer mit Tieren arbeiten, aber Tierärztin war mir zu theoretisch. Mir war wichtig, jeden Tag direkt mit den Tieren zu tun zu haben.
Moderator: Was ist das Schönste an Ihrem Beruf?
Lara König: Die Beziehung zu den Tieren. Man merkt genau, wenn ein Tier Vertrauen fasst. Das dauert manchmal Monate. Wenn es dann klappt, ist das ein wunderbares Gefühl.
Moderator: Und was ist schwierig?
Lara König: Die körperliche Arbeit wird oft unterschätzt. Wir heben schwere Futterkisten, reinigen Gehege bei jedem Wetter und arbeiten auch an Wochenenden und Feiertagen. Romantisch ist das nicht immer.
Moderator: Viele junge Menschen träumen von diesem Beruf. Was raten Sie ihnen?
Lara König: Macht unbedingt ein Praktikum, bevor ihr euch entscheidet. Der Beruf ist schön, aber er ist kein Streichelzoo. Man braucht Geduld, körperliche Belastbarkeit und muss auch mit unangenehmen Aufgaben klarkommen.`,
    transcript: `Lara König, seit 8 Jahren Tierpflegerin im Zoo. Zum Beruf über Praktikum in Schulzeit; wollte direkt mit Tieren arbeiten, Tierärztin war ihr zu theoretisch. Schönstes: Beziehung/Vertrauen der Tiere, dauert manchmal Monate. Schwierig: körperliche Arbeit unterschätzt, schwere Kisten, Gehege reinigen bei jedem Wetter, Wochenenden/Feiertage. Rat: Praktikum machen; Beruf kein Streichelzoo; braucht Geduld, körperliche Belastbarkeit, Umgang mit unangenehmen Aufgaben.`,
    vocabulary: [
      { word: 'das Gehege', meaning: 'enclosure (for animals)' },
      { word: 'unterschätzen', meaning: 'to underestimate' },
      { word: 'die Belastbarkeit', meaning: 'resilience / ability to cope with strain' },
    ],
    questions: [
      { id: 'h2s1q1', prompt: 'Warum wurde Lara König Tierpflegerin und nicht Tierärztin?', options: [
        { id: 'a', text: 'Das Studium war ihr zu teuer.' },
        { id: 'b', text: 'Sie wollte praktisch mit Tieren arbeiten.' },
        { id: 'c', text: 'Sie hat kein gutes Abitur gemacht.' },
      ], correct: 'b', explanation: 'Sie sagt: Tierärztin war ihr zu theoretisch, sie wollte jeden Tag direkt mit Tieren zu tun haben.' },
      { id: 'h2s1q2', prompt: 'Was beschreibt sie als besonders schön?', options: [
        { id: 'a', text: 'Dass die Tiere ihr schnell vertrauen.' },
        { id: 'b', text: 'Dass sie im Zoo viel über Tiere lernt.' },
        { id: 'c', text: 'Wenn ein Tier nach einiger Zeit Vertrauen aufbaut.' },
      ], correct: 'c', explanation: '„Das dauert manchmal Monate. Wenn es dann klappt..." – Vertrauen baut sich langsam auf.' },
      { id: 'h2s1q3', prompt: 'Welche Schwierigkeit nennt sie?', options: [
        { id: 'a', text: 'Der Beruf ist körperlich anstrengend und die Arbeitszeiten sind ungünstig.' },
        { id: 'b', text: 'Die Tiere sind oft gefährlich.' },
        { id: 'c', text: 'Das Gehalt ist zu niedrig.' },
      ], correct: 'a', explanation: 'Sie nennt schwere körperliche Arbeit, Wetter, Wochenenden/Feiertage. Keine Gefahr oder Gehalt erwähnt.' },
      { id: 'h2s1q4', prompt: 'Welchen Rat gibt sie?', options: [
        { id: 'a', text: 'Man sollte zuerst Biologie studieren.' },
        { id: 'b', text: 'Man sollte den Beruf vorher durch ein Praktikum kennenlernen.' },
        { id: 'c', text: 'Man sollte nur in kleinen Zoos arbeiten.' },
      ], correct: 'b', explanation: '„Macht unbedingt ein Praktikum, bevor ihr euch entscheidet."' },
    ],
  },
  {
    id: 'hoeren-t2-s2',
    teil: 2,
    title: 'Teil 2: Radiobeitrag – Carsharing',
    instruction: 'Sie hören einen Radiobeitrag. Sie hören den Text einmal. Wählen Sie die richtige Lösung (a, b oder c).',
    playLimit: 1,
    audioText: `Sprecherin: Immer mehr Menschen in deutschen Städten verzichten auf ein eigenes Auto. Stattdessen nutzen sie Carsharing. Aber lohnt sich das wirklich? Wir haben nachgefragt.

Herr Berger aus Köln erzählt: Früher stand mein Auto die meiste Zeit nur herum. Trotzdem musste ich Versicherung, Steuer und Reparaturen bezahlen. Seit ich Carsharing nutze, buche ich ein Auto nur, wenn ich es wirklich brauche. Für meinen Alltag in der Stadt reicht das Fahrrad.

Auch aus Umweltsicht hat Carsharing Vorteile. Studien zeigen, dass Menschen, die Carsharing nutzen, insgesamt weniger Auto fahren. Allerdings gibt es auch Kritik: In ländlichen Regionen funktioniert das Angebot oft schlecht, weil es zu wenige Fahrzeuge gibt. Und wer täglich pendeln muss, ist mit einem eigenen Auto meist flexibler und günstiger unterwegs.

Fazit der Expertin: Carsharing ist vor allem für Stadtbewohner sinnvoll, die nur gelegentlich ein Auto brauchen. Wer täglich lange Strecken fährt, sollte genau rechnen.`,
    transcript: `Mehr Menschen verzichten auf eigenes Auto, nutzen Carsharing. Berger (Köln): Auto stand meist herum, trotzdem Kosten (Versicherung, Steuer, Reparaturen). Jetzt bucht er nur bei Bedarf, im Alltag reicht Fahrrad. Umweltvorteil: Carsharing-Nutzer fahren insgesamt weniger Auto. Kritik: auf dem Land zu wenige Fahrzeuge; tägliche Pendler mit eigenem Auto flexibler/günstiger. Fazit: sinnvoll für Stadtbewohner, die nur gelegentlich Auto brauchen; tägliche lange Strecken -> genau rechnen.`,
    vocabulary: [
      { word: 'gelegentlich', meaning: 'occasionally' },
      { word: 'sich lohnen', meaning: 'to be worth it' },
      { word: 'verzichten auf', meaning: 'to do without / give up' },
    ],
    questions: [
      { id: 'h2s2q1', prompt: 'Warum nutzt Herr Berger Carsharing?', options: [
        { id: 'a', text: 'Weil er kein Fahrrad besitzt.' },
        { id: 'b', text: 'Weil ihm ein eigenes Auto zu teuer und unnötig war.' },
        { id: 'c', text: 'Weil es auf dem Land keine Busse gibt.' },
      ], correct: 'b', explanation: 'Sein Auto stand meistens herum, er zahlte trotzdem fix Kosten. Jetzt bucht er nur bei Bedarf.' },
      { id: 'h2s2q2', prompt: 'Welcher Umweltvorteil wird genannt?', options: [
        { id: 'a', text: 'Carsharing-Autos verbrauchen keinen Benzin.' },
        { id: 'b', text: 'Nutzer fahren insgesamt seltener Auto.' },
        { id: 'c', text: 'Es gibt mehr Elektroautos in der Stadt.' },
      ], correct: 'b', explanation: 'Studien zeigen: Carsharing-Nutzer fahren insgesamt weniger Auto. (a) und (c) werden nicht gesagt.' },
      { id: 'h2s2q3', prompt: 'Wann ist Carsharing weniger geeignet?', options: [
        { id: 'a', text: 'Wenn man täglich lange Strecken pendeln muss.' },
        { id: 'b', text: 'Wenn man in der Stadt wohnt.' },
        { id: 'c', text: 'Wenn man nur am Wochenende fährt.' },
      ], correct: 'a', explanation: 'Tägliche Pendler sind mit eigenem Auto meist flexibler und günstiger. Ländliche Region auch problematisch, aber Option (a) trifft die Kernaussage.' },
      { id: 'h2s2q4', prompt: 'Was ist das Fazit der Expertin?', options: [
        { id: 'a', text: 'Carsharing ist für alle die beste Lösung.' },
        { id: 'b', text: 'Carsharing passt besonders für gelegentliche Nutzung in der Stadt.' },
        { id: 'c', text: 'Man sollte grundsätzlich kein Auto besitzen.' },
      ], correct: 'b', explanation: '„Vor allem für Stadtbewohner sinnvoll, die nur gelegentlich ein Auto brauchen."' },
    ],
  },

  // Teil 3: short discussion/talk - true/false or choice
  {
    id: 'hoeren-t3-s1',
    teil: 3,
    title: 'Teil 3: Gespräch – Weiterbilden neben dem Beruf',
    instruction: 'Sie hören ein Gespräch. Sie hören den Text einmal. Entscheiden Sie: Welche Aussage ist richtig?',
    playLimit: 1,
    audioText: `Frau Schmitt: Herr Alvarez, Sie machen gerade einen berufsbegleitenden Kurs in Projektmanagement. Wie schaffen Sie das neben der Arbeit?
Herr Alvarez: Ehrlich gesagt ist es hart. Zweimal pro Woche habe ich abends Unterricht, und am Wochenende muss ich lernen. Meine Freundin unterstützt mich zum Glück.
Frau Schmitt: Hat Ihr Arbeitgeber das gefördert?
Herr Alvarez: Teilweise. Die Firma übernimmt die Hälfte der Kursgebühren, aber die Zeit muss ich selbst organisieren. Ich habe mir dafür einen freien Freitagnachmittag ausgehandelt.
Frau Schmitt: Würden Sie es wieder machen?
Herr Alvarez: Auf jeden Fall. Ich habe schon jetzt mehr Verantwortung im Team bekommen. Ohne den Kurs wäre das nicht passiert.`,
    transcript: `Alvarez macht berufsbegleitenden Kurs Projektmanagement. Hart: 2 Abende Unterricht/Woche + Wochenende lernen. Freundin unterstützt. Arbeitgeber übernimmt Hälfte der Kursgebühren, Zeit muss er selbst organisieren; hat freien Freitagnachmittag ausgehandelt. Würde es wieder machen: hat schon mehr Verantwortung im Team, ohne Kurs nicht passiert.`,
    vocabulary: [
      { word: 'berufsbegleitend', meaning: 'alongside work / part-time while working' },
      { word: 'aushandeln', meaning: 'to negotiate' },
      { word: 'übernehmen', meaning: 'to cover (costs)' },
    ],
    questions: [
      { id: 'h3s1q1', prompt: 'Wie organisiert Herr Alvarez den Kurs?', options: [
        { id: 'a', text: 'Er lernt nur am Wochenende.' },
        { id: 'b', text: 'Er hat Unterricht unter der Woche und lernt zusätzlich am Wochenende.' },
        { id: 'c', text: 'Er hat den Kurs während der Arbeitszeit.' },
      ], correct: 'b', explanation: 'Zweimal pro Woche abends Unterricht + am Wochenende lernen.' },
      { id: 'h3s1q2', prompt: 'Wie unterstützt der Arbeitgeber?', options: [
        { id: 'a', text: 'Er bezahlt den ganzen Kurs.' },
        { id: 'b', text: 'Er bezahlt die Hälfte der Kosten.' },
        { id: 'c', text: 'Er gibt ihm jede Woche zwei freie Tage.' },
      ], correct: 'b', explanation: '„Die Firma übernimmt die Hälfte der Kursgebühren..." Den Freitagnachmittag hat er ausgehandelt, nicht als generelle zwei freie Tage.' },
      { id: 'h3s1q3', prompt: 'Welches Ergebnis hat der Kurs schon gebracht?', options: [
        { id: 'a', text: 'Er hat ein höheres Gehalt.' },
        { id: 'b', text: 'Er hat mehr Verantwortung im Team.' },
        { id: 'c', text: 'Er hat eine neue Stelle gefunden.' },
      ], correct: 'b', explanation: '„Ich habe schon jetzt mehr Verantwortung im Team bekommen."' },
    ],
  },
  {
    id: 'hoeren-t3-s2',
    teil: 3,
    title: 'Teil 3: Gespräch – Eine Wohnung mieten',
    instruction: 'Sie hören ein Gespräch. Sie hören den Text einmal. Entscheiden Sie: Welche Aussage ist richtig?',
    playLimit: 1,
    audioText: `Maklerin: Guten Tag, Herr Demir. Sie interessieren sich für die Dreizimmerwohnung in der Lindenstraße?
Herr Demir: Ja. Die Lage gefällt mir, aber die Miete ist ziemlich hoch.
Maklerin: Das stimmt, die Lage ist sehr zentral. Dafür ist die monatliche Kaltmiete von 980 Euro im Vergleich zu ähnlichen Wohnungen angemessen. Die Nebenkosten liegen bei etwa 220 Euro.
Herr Demir: Gibt es einen Aufzug? Meine Mutter würde mich öfter besuchen, und sie kann schlecht Treppen steigen.
Maklerin: Leider nein, die Wohnung liegt im dritten Stock ohne Aufzug. Dafür hat sie einen Balkon nach Süden und wurde letztes Jahr komplett renoviert.
Herr Demir: Hm. Darf ich Haustiere halten? Ich habe eine Katze.
Maklerin: Kleine Haustiere sind laut Hausordnung erlaubt. Ein Hund wäre problematisch, aber eine Katze ist in Ordnung.
Herr Demir: Gut, dann würde ich gern einen Besichtigungstermin vereinbaren.`,
    transcript: `Demir interessiert sich für 3-Zimmer-Wohnung Lindenstraße. Lage gut, Miete hoch. Kaltmiete 980 Euro, Nebenkosten ca. 220 Euro, laut Maklerin angemessen. Kein Aufzug, 3. Stock (Problem für Mutter). Balkon nach Süden, letztes Jahr komplett renoviert. Kleine Haustiere erlaubt (Katze ok, Hund problematisch). Demir will Besichtigungstermin.`,
    vocabulary: [
      { word: 'die Kaltmiete', meaning: 'rent excluding utilities' },
      { word: 'die Nebenkosten', meaning: 'utilities/additional costs' },
      { word: 'angemessen', meaning: 'reasonable/appropriate' },
    ],
    questions: [
      { id: 'h3s2q1', prompt: 'Was ist ein Nachteil der Wohnung?', options: [
        { id: 'a', text: 'Sie hat keinen Balkon.' },
        { id: 'b', text: 'Sie liegt im dritten Stock ohne Aufzug.' },
        { id: 'c', text: 'Sie wurde lange nicht renoviert.' },
      ], correct: 'b', explanation: 'Kein Aufzug, dritter Stock. Sie hat einen Südbalkon und wurde letztes Jahr renoviert.' },
      { id: 'h3s2q2', prompt: 'Wie hoch ist die Kaltmiete?', options: [
        { id: 'a', text: '220 Euro' },
        { id: 'b', text: '980 Euro' },
        { id: 'c', text: '1200 Euro' },
      ], correct: 'b', explanation: 'Kaltmiete 980 Euro, Nebenkosten 220 Euro.' },
      { id: 'h3s2q3', prompt: 'Was erfährt Herr Demir über Haustiere?', options: [
        { id: 'a', text: 'Haustiere sind generell verboten.' },
        { id: 'b', text: 'Eine Katze ist erlaubt.' },
        { id: 'c', text: 'Nur Hunde sind erlaubt.' },
      ], correct: 'b', explanation: 'Kleine Haustiere erlaubt, Hund problematisch, Katze in Ordnung.' },
    ],
  },

  // Teil 4: lecture/talk - global/detail understanding
  {
    id: 'hoeren-t4-s1',
    teil: 4,
    title: 'Teil 4: Vortrag – Stress am Arbeitsplatz',
    instruction: 'Sie hören einen kurzen Vortrag. Sie hören den Text einmal. Wählen Sie die richtige Lösung (a, b oder c).',
    playLimit: 1,
    audioText: `Guten Abend, meine Damen und Herren. Ich möchte heute über Stress am Arbeitsplatz sprechen. Stress ist nicht grundsätzlich negativ. Kurzfristiger Stress kann uns sogar helfen, konzentriert zu arbeiten. Problematisch wird es, wenn der Stress dauerhaft anhält.
Viele Beschäftigte berichten, dass nicht die Menge der Arbeit das größte Problem ist, sondern fehlende Kontrolle. Wer ständig unterbrochen wird, unklare Aufgaben bekommt oder keine Pausen machen kann, leidet stärker.
Was hilft? Wichtig sind klare Prioritäten, realistische Ziele und regelmäßige Pausen. Auch Führungskräfte spielen eine Rolle: Wer Mitarbeitende ernst nimmt und offen kommuniziert, senkt das Stressniveau im Team. Am Ende profitieren davon nicht nur die Beschäftigten, sondern auch das Unternehmen.`,
    transcript: `Stress am Arbeitsplatz. Kurzfristiger Stress kann helfen, konzentriert zu arbeiten; problematisch wenn dauerhaft. Größtes Problem oft nicht Menge der Arbeit, sondern fehlende Kontrolle (Unterbrechungen, unklare Aufgaben, keine Pausen). Hilft: klare Prioritäten, realistische Ziele, regelmäßige Pausen. Führungskräfte: ernst nehmen, offen kommunizieren -> senkt Stressniveau. Profitiert: Beschäftigte und Unternehmen.`,
    vocabulary: [
      { word: 'dauerhaft', meaning: 'permanently / long-term' },
      { word: 'die Führungskraft', meaning: 'manager / leader' },
      { word: 'das Stressniveau', meaning: 'stress level' },
    ],
    questions: [
      { id: 'h4s1q1', prompt: 'Was sagt die Sprecherin über Stress?', options: [
        { id: 'a', text: 'Stress ist immer schädlich.' },
        { id: 'b', text: 'Kurzfristiger Stress kann auch positiv wirken.' },
        { id: 'c', text: 'Nur körperliche Arbeit verursacht Stress.' },
      ], correct: 'b', explanation: '„Stress ist nicht grundsätzlich negativ. Kurzfristiger Stress kann uns sogar helfen..."' },
      { id: 'h4s1q2', prompt: 'Was belastet viele Beschäftigte besonders?', options: [
        { id: 'a', text: 'Zu wenig Arbeit zu haben.' },
        { id: 'b', text: 'Dass sie keine Kontrolle über ihre Arbeitssituation haben.' },
        { id: 'c', text: 'Dass sie zu viele Pausen machen müssen.' },
      ], correct: 'b', explanation: '„nicht die Menge der Arbeit... sondern fehlende Kontrolle" (Unterbrechungen, unklare Aufgaben, keine Pausen).' },
      { id: 'h4s1q3', prompt: 'Welche Rolle haben Führungskräfte?', options: [
        { id: 'a', text: 'Sie sollten mehr Kontrolle ausüben.' },
        { id: 'b', text: 'Sie können durch gute Kommunikation Stress reduzieren.' },
        { id: 'c', text: 'Sie sind selbst nie von Stress betroffen.' },
      ], correct: 'b', explanation: 'Offen kommunizieren und Mitarbeitende ernst nehmen senkt Stressniveau.' },
    ],
  },
  {
    id: 'hoeren-t4-s2',
    teil: 4,
    title: 'Teil 4: Vortrag – Plastik im Alltag',
    instruction: 'Sie hören einen kurzen Vortrag. Sie hören den Text einmal. Wählen Sie die richtige Lösung (a, b oder c).',
    playLimit: 1,
    audioText: `Liebe Zuhörerinnen und Zuhörer. Plastik ist praktisch, leicht und billig. Genau deshalb ist es überall. Das Problem beginnt dort, wo Plastik nur kurz benutzt und dann weggeworfen wird. Eine Plastiktüte wird im Durchschnitt nur etwa fünfundzwanzig Minuten verwendet, kann aber hunderte Jahre in der Umwelt bleiben.
Besonders gefährlich ist Mikroplastik. Das sind winzige Kunststoffteilchen, die ins Wasser, in den Boden und sogar in die Nahrungskette gelangen. Wir wissen noch nicht genau, welche Folgen das für die Gesundheit hat, aber die Forschung ist besorgt.
Was können wir tun? Im Alltag helfen kleine Schritte: wiederverwendbare Flaschen, Stofftaschen und der Verzicht auf unnötige Verpackungen. Noch wichtiger ist jedoch, dass Unternehmen und Politik Rahmenbedingungen schaffen, damit weniger Plastik produziert wird. Die Verantwortung liegt nicht nur beim einzelnen Verbraucher.`,
    transcript: `Plastik praktisch/billig, überall. Problem: kurz benutzt, dann weggeworfen. Plastiktüte: ca. 25 Minuten genutzt, aber hunderte Jahre in Umwelt. Mikroplastik: winzige Teilchen in Wasser, Boden, Nahrungskette; Folgen für Gesundheit unklar, Forschung besorgt. Was tun: kleine Schritte (wiederverwendbare Flaschen, Stofftaschen, Verzicht auf unnötige Verpackungen). Noch wichtiger: Unternehmen/Politik schaffen Rahmenbedingungen, weniger Produktion. Verantwortung nicht nur beim Verbraucher.`,
    vocabulary: [
      { word: 'die Nahrungskette', meaning: 'food chain' },
      { word: 'wiederverwendbar', meaning: 'reusable' },
      { word: 'die Rahmenbedingungen', meaning: 'framework conditions' },
    ],
    questions: [
      { id: 'h4s2q1', prompt: 'Was ist das Hauptproblem bei Plastik laut Vortrag?', options: [
        { id: 'a', text: 'Plastik ist zu teuer in der Herstellung.' },
        { id: 'b', text: 'Plastik wird oft nur kurz genutzt, bleibt aber sehr lange in der Umwelt.' },
        { id: 'c', text: 'Plastik kann man nicht recyceln.' },
      ], correct: 'b', explanation: 'Plastiktüte: 25 Minuten Nutzung, hunderte Jahre in der Umwelt – kurzer Gebrauch, lange Wirkung.' },
      { id: 'h4s2q2', prompt: 'Was wird über Mikroplastik gesagt?', options: [
        { id: 'a', text: 'Seine gesundheitlichen Folgen sind noch nicht vollständig geklärt.' },
        { id: 'b', text: 'Es ist ungefährlich für Menschen.' },
        { id: 'c', text: 'Es kommt nur im Meer vor.' },
      ], correct: 'a', explanation: '„Wir wissen noch nicht genau, welche Folgen das für die Gesundheit hat..." Also unklar. Es kommt in Wasser, Boden, Nahrungskette vor.' },
      { id: 'h4s2q3', prompt: 'Was betont die Sprecherin am Ende?', options: [
        { id: 'a', text: 'Verbraucher müssen allein handeln.' },
        { id: 'b', text: 'Kleine Schritte sind nutzlos.' },
        { id: 'c', text: 'Auch Politik und Unternehmen tragen Verantwortung.' },
      ], correct: 'c', explanation: '„Noch wichtiger ist jedoch, dass Unternehmen und Politik..." / „Die Verantwortung liegt nicht nur beim einzelnen Verbraucher."' },
    ],
  },
];
