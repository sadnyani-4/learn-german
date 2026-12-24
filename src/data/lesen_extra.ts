import { LesenSet } from './lesen';

export const LESEN_SETS_EXTRA: LesenSet[] = [
  // TEIL 4: Comment matching - which person says yes/no to a question (like reader comments)
  {
    id: 'lesen-t4-s1',
    teil: 4,
    title: 'Teil 4: Leserkommentare – Soll Bargeld abgeschafft werden?',
    instruction: 'Lesen Sie die Frage und die Kommentare (A–F). Wer ist dafür (Ja) und wer dagegen (Nein)? Ordnen Sie zu. Zwei Kommentare passen nicht zur Frage.',
    text: `Frage: Sollte Bargeld in Deutschland komplett abgeschafft werden?

Kommentar A (Heike): „Auf keinen Fall. Gerade ältere Menschen kommen mit rein digitalen Zahlungsmitteln nicht zurecht. Außerdem bin ich nicht wohl dabei, wenn jede kleine Zahlung nachvollziehbar ist. Ein bisschen Anonymität im Alltag sollte erlaubt sein."

Kommentar B (Ramin): „Ich zahle seit Jahren fast alles mit dem Handy. Das ist schnell, hygienisch und ich verliere kein Kleingeld mehr. Wer heute noch mit Münzen zahlt, hält den Betrieb nur auf."

Kommentar C (Julia): „Bargeld abschaffen wäre ein Fehler. Bei Stromausfällen oder technischen Problemen funktioniert die Karte nicht mehr. Wir haben im Hochwasser gesehen, wie wichtig Bargeld als Notreserve ist."

Kommentar D (Stefan): „Eigentlich finde ich Kartenzahlung praktisch. Aber die Frage, ob man Elternzeit nehmen sollte, hängt doch stark vom Einkommen ab."

Kommentar E (Nora): „Für mich wäre eine bargeldlose Gesellschaft ein großer Fortschritt. Steuerhinterziehung und Schwarzarbeit wären deutlich schwieriger. Außerdem sind Herstellung und Transport von Bargeld teuer."

Kommentar F (Peter): „Ich arbeite im Einzelhandel und sehe täglich, wie lange Barzahlung dauert. Digitale Lösungen sind einfach effizienter. Natürlich muss es Übergangsregelungen geben, aber das Ziel ist richtig."`,
    sharedOptions: [
      { id: 'ja', text: 'Ja (dafür)' },
      { id: 'nein', text: 'Nein (dagegen)' },
      { id: 'x', text: 'Passt nicht zur Frage' },
    ],
    questions: [
      { id: 't4s1qA', prompt: 'Kommentar A (Heike)', options: [], correct: 'nein', explanation: 'Heike nennt Datenschutz und ältere Menschen als Gründe gegen die Abschaffung. Klare Ablehnung.' },
      { id: 't4s1qB', prompt: 'Kommentar B (Ramin)', options: [], correct: 'ja', explanation: 'Ramin bevorzugt digitales Zahlen vollständig und sieht Bargeld als störend – er ist dafür, es abzuschaffen.' },
      { id: 't4s1qC', prompt: 'Kommentar C (Julia)', options: [], correct: 'nein', explanation: 'Julia warnt vor Abhängigkeit von Technik (Stromausfall, Notreserve) – dagegen.' },
      { id: 't4s1qD', prompt: 'Kommentar D (Stefan)', options: [], correct: 'x', explanation: 'Stefan schweift zum Thema Elternzeit ab und beantwortet die Frage nicht. Passt nicht.' },
      { id: 't4s1qE', prompt: 'Kommentar E (Nora)', options: [], correct: 'ja', explanation: 'Nora nennt Vorteile einer bargeldlosen Gesellschaft (gegen Schwarzarbeit, Kosten) – dafür.' },
      { id: 't4s1qF', prompt: 'Kommentar F (Peter)', options: [], correct: 'ja', explanation: 'Peter findet digitale Lösungen effizienter und nennt das Ziel richtig – dafür (mit Übergang).' },
    ],
  },
  {
    id: 'lesen-t4-s2',
    teil: 4,
    title: 'Teil 4: Leserkommentare – Soll es ein Tempolimit auf Autobahnen geben?',
    instruction: 'Lesen Sie die Frage und die Kommentare (A–F). Wer ist dafür (Ja) und wer dagegen (Nein)? Ordnen Sie zu. Zwei Kommentare passen nicht zur Frage.',
    text: `Frage: Sollte auf deutschen Autobahnen ein generelles Tempolimit von 130 km/h eingeführt werden?

Kommentar A (Klaus): „Die Fakten sind klar: Weniger Tempo bedeutet weniger schwere Unfälle und weniger CO2. Andere Länder zeigen, dass der Verkehr trotzdem fließt. Die Freiheit weniger Einzelner wiegt schwerer als die Sicherheit aller."

Kommentar B (Miriam): „Ich fahre beruflich viel und bin auf eine zügige Verbindung angewiesen. Ein starres Limit kostet Zeit und bringt wirtschaftliche Nachteile. Wer verantwortlich fährt, sollte auch schnell fahren dürfen."

Kommentar C (Oleg): „Ein Tempolimit ist überfällig. Es ist absurd, dass Deutschland in Europa eine Ausnahme bleibt. Die Umweltbelastung durch hohen Spritverbrauch können wir uns nicht mehr leisten."

Kommentar D (Tanja): „Ich finde, dass Fahrräder in der Stadt viel bessere Wege brauchen. Das ist mir wichtiger als die Autobahn."

Kommentar E (Bernd): „Die Unfallzahlen auf Autobahnen sind im Vergleich zu Landstraßen gering. Statt neuer Verbote sollte der Staat lieber marode Brücken sanieren. Ein Limit ist reine Symbolpolitik."

Kommentar F (Sofia): „Für mich ist das kein entweder-oder. Natürlich ist Klimaschutz wichtig, aber die Frage ist, ob man dafür den öffentlichen Nahverkehr ausbauen sollte."`,
    sharedOptions: [
      { id: 'ja', text: 'Ja (dafür)' },
      { id: 'nein', text: 'Nein (dagegen)' },
      { id: 'x', text: 'Passt nicht zur Frage' },
    ],
    questions: [
      { id: 't4s2qA', prompt: 'Kommentar A (Klaus)', options: [], correct: 'ja', explanation: 'Klaus nennt Sicherheit und CO2 als Gründe und befürwortet das Limit klar.' },
      { id: 't4s2qB', prompt: 'Kommentar B (Miriam)', options: [], correct: 'nein', explanation: 'Miriam argumentiert mit Zeitverlust und wirtschaftlichen Nachteilen – dagegen.' },
      { id: 't4s2qC', prompt: 'Kommentar C (Oleg)', options: [], correct: 'ja', explanation: 'Oleg nennt das Limit „überfällig" und verweist auf Umweltbelastung – dafür.' },
      { id: 't4s2qD', prompt: 'Kommentar D (Tanja)', options: [], correct: 'x', explanation: 'Tanja spricht über Fahrradwege in der Stadt, nicht über Autobahn-Tempolimit. Passt nicht zur Frage.' },
      { id: 't4s2qE', prompt: 'Kommentar E (Bernd)', options: [], correct: 'nein', explanation: 'Bernd nennt es „Symbolpolitik" und verweist auf niedrige Unfallzahlen auf Autobahnen – dagegen.' },
      { id: 't4s2qF', prompt: 'Kommentar F (Sofia)', options: [], correct: 'x', explanation: 'Sofia weicht auf den öffentlichen Nahverkehr aus und nimmt keine klare Position zum Tempolimit. Passt nicht zur gestellten Ja/Nein-Frage.' },
    ],
  },

  // TEIL 5: Rules/assignment - match situations to headings/rules (which rule applies)
  {
    id: 'lesen-t5-s1',
    teil: 5,
    title: 'Teil 5: Hausordnung im Stadtteilzentrum',
    instruction: 'Lesen Sie die Situationen (1–4) und die Regeln (A–F). Welche Regel passt zu welcher Situation? Für jede Situation gibt es nur eine richtige Lösung. Zwei Regeln passen nicht.',
    text: `Regeln im Stadtteilzentrum "Am Park"

A. Anmeldung erforderlich: Für alle Kurse und Workshops ist eine vorherige Anmeldung an der Rezeption notwendig. Plätze werden nach Eingang der Anmeldung vergeben.

B. Haftung für Kinder: Kinder unter 12 Jahren dürfen sich nur in Begleitung einer erwachsenen Person im Gebäude aufhalten. Die Aufsichtspflicht liegt bei den Begleitpersonen.

C. Nutzung der Küchenzeile: Die gemeinschaftliche Küche darf benutzt werden, muss aber nach Gebrauch gereinigt werden. Lebensmittel im Kühlschrank sind zu beschriften.

D. Ruhezeiten: In den Lese- und Arbeitsräumen ist auf Ruhe zu achten. Telefonate sind im Flur oder draußen zu führen.

E. Rückgabe von ausgeliehenem Material: Ausgeliehene Bücher und Spiele sind spätestens nach 14 Tagen zurückzugeben. Bei Beschädigung haftet die ausleihende Person.

F. Raumvermietung: Räume können für private Feiern gemietet werden. Eine Anfrage muss mindestens zwei Wochen im Voraus schriftlich gestellt werden.`,
    questions: [
      { id: 't5s1q1', prompt: 'Situation 1: Herr Nowak möchte nächsten Monat seinen 50. Geburtstag im großen Saal feiern.', options: [], correct: 'F', explanation: 'Private Feier im Raum + Anfrage mindestens zwei Wochen im Voraus schriftlich = Regel F (Raumvermietung).' },
      { id: 't5s1q2', prompt: 'Situation 2: Eine Mutter möchte ihren 8-jährigen Sohn allein zum Bastelkurs schicken.', options: [], correct: 'B', explanation: 'Kind unter 12 ohne Begleitung ist nicht erlaubt. Regel B regelt die Aufsichtspflicht.' },
      { id: 't5s1q3', prompt: 'Situation 3: Frau Klein hat ein Brettspiel ausgeliehen und festgestellt, dass ein Teil fehlt.', options: [], correct: 'E', explanation: 'Ausgeliehenes Material / Beschädigung / Haftung der ausleihenden Person = Regel E.' },
      { id: 't5s1q4', prompt: 'Situation 4: Zwei Studenten möchten im Arbeitsraum lernen, aber ein anderer Besucher telefoniert laut per Handy.', options: [], correct: 'D', explanation: 'Ruhe in Arbeitsräumen, Telefonate im Flur/draußen = Regel D.' },
    ],
    sharedOptions: [
      { id: 'A', text: 'A. Anmeldung erforderlich' },
      { id: 'B', text: 'B. Haftung für Kinder' },
      { id: 'C', text: 'C. Nutzung der Küchenzeile' },
      { id: 'D', text: 'D. Ruhezeiten' },
      { id: 'E', text: 'E. Rückgabe von ausgeliehenem Material' },
      { id: 'F', text: 'F. Raumvermietung' },
    ],
  },
  {
    id: 'lesen-t5-s2',
    teil: 5,
    title: 'Teil 5: Unternehmensrichtlinien – SoftTech GmbH',
    instruction: 'Lesen Sie die Situationen (1–4) und die Richtlinien (A–F). Welche Richtlinie passt? Zwei Richtlinien passen nicht.',
    text: `Interne Richtlinien der SoftTech GmbH

A. Homeoffice-Regelung: Mitarbeiter können nach Absprache mit der Teamleitung bis zu zwei Tage pro Woche im Homeoffice arbeiten. Die Erreichbarkeit während der Kernzeit (10–15 Uhr) ist Pflicht.

B. Krankmeldung: Bei Krankheit ist die Teamleitung spätestens 30 Minuten vor Arbeitsbeginn zu informieren. Ab dem dritten Krankheitstag ist ein ärztliches Attest erforderlich.

C. Dienstreisen: Dienstreisen müssen mindestens zehn Werktage vorher über das Intranet beantragt und von der Abteilungsleitung genehmigt werden.

D. Fortbildung: Jeder Mitarbeiter hat Anspruch auf bis zu fünf Fortbildungstage pro Jahr. Anträge sind mit dem Vorgesetzten zu besprechen und werden von der Personalabteilung geprüft.

E. Datenschutz am Arbeitsplatz: Vertrauliche Dokumente dürfen nicht offen auf dem Schreibtisch liegen. Der Bildschirm ist beim Verlassen des Arbeitsplatzes zu sperren.

F. Besucherregelung: Externe Besucher müssen am Empfang registriert werden und erhalten einen Besucherausweis. Sie dürfen sich nur in Begleitung im Gebäude bewegen.`,
    questions: [
      { id: 't5s2q1', prompt: 'Situation 1: Frau Brandt fühlt sich morgens krank und kann heute nicht zur Arbeit kommen.', options: [], correct: 'B', explanation: 'Krankmeldung vor Arbeitsbeginn an Teamleitung + ggf. Attest ab 3. Tag = Regel B.' },
      { id: 't5s2q2', prompt: 'Situation 2: Herr Özdemir möchte nächste Woche an einer Konferenz in München teilnehmen.', options: [], correct: 'C', explanation: 'Dienstreise, Antrag mindestens 10 Werktage vorher, Genehmigung = Regel C. (Hinweis: Kurzfristig wäre es problematisch.)' },
      { id: 't5s2q3', prompt: 'Situation 3: Ein Kollege geht in die Mittagspause und lässt vertrauliche Kundenlisten offen auf dem Tisch liegen.', options: [], correct: 'E', explanation: 'Vertrauliche Dokumente nicht offen liegen lassen, Bildschirm sperren = Regel E (Datenschutz).' },
      { id: 't5s2q4', prompt: 'Situation 4: Eine Mitarbeiterin möchte einen Englischkurs besuchen und fragt, ob die Firma das unterstützt.', options: [], correct: 'D', explanation: 'Anspruch auf Fortbildungstage, Antrag mit Vorgesetztem besprechen = Regel D.' },
    ],
    sharedOptions: [
      { id: 'A', text: 'A. Homeoffice-Regelung' },
      { id: 'B', text: 'B. Krankmeldung' },
      { id: 'C', text: 'C. Dienstreisen' },
      { id: 'D', text: 'D. Fortbildung' },
      { id: 'E', text: 'E. Datenschutz am Arbeitsplatz' },
      { id: 'F', text: 'F. Besucherregelung' },
    ],
  },
];
