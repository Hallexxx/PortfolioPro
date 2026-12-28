import type { FichesText } from '../types'
import summaries from '../../fiches/de.ts'

const fiches: FichesText = {
  sheets: {
    title: "Fünf Apps,",
    titleEm: "fünf Welten.",
    text: "Drei Spiele, ein Lesetagebuch und eine App für die Uhr. Jede hat ihre eigene Gestaltung, ihre eigene Seite und ihre eigenen Animationen.",
    cta: "Seite ansehen"
  },
  made: "Was ich gebaut habe",
  madeText: "Allein entworfen und entwickelt, von der Oberfläche bis zur Veröffentlichung.",
  next: "Weiter",
  making: {
    marginalia: {
      title: "Ein Katalog aus mehreren Quellen.",
      text: "Mobile App, API und Website teilen sich ein Repository und dieselben Datenschemas. Die API fragt die französische Nationalbibliothek, Inventaire, Open Library, Google Books und Wikidata ab, speichert die Antworten zwischen und ergänzt die Buchseiten im Hintergrund. Die 3D-Bibliothek wird in der App mit React Three Fiber gezeichnet."
    },
    redite: {
      title: "Eine Partie läuft jedes Mal gleich ab.",
      text: "Die Engine nutzt weder Uhr noch Zufall: ganzzahlige Positionen und 60 Schritte pro Sekunde. Eine Partie besteht nur aus der Folge der gedrückten Tasten. Der Server spielt sie mit derselben Engine nach, um die Punkte zu berechnen, und die Tests spielen die Lösungen aller 200 Level nach."
    },
    "mine-de-rien": {
      title: "Jedes Telefon erhält nur, was es sehen darf.",
      text: "Die Regeln sind reine Funktionen, dieselben auf einem einzigen Telefon und auf dem Server. In einem Raum entfernt der Server alles, was eine Person nicht wissen darf, bevor er ihr die Partie schickt. Ein Konto ist nicht nötig, und Spiele auf einem Telefon laufen offline."
    },
    "a-tatons": {
      title: "Allein der Server entscheidet.",
      text: "Ein Telefon sendet eine Absicht, nie ein Ergebnis. Der Server sperrt den Raum, wendet die Regel an und schickt jeder Person eine Ansicht für ihre Rolle. Die Stimme geht über WebRTC direkt von Telefon zu Telefon."
    },
    sourdine: {
      title: "Ein Vertrag, drei Sprachen.",
      text: "Die sechs Signale und ihre Vibrationen sind einmal beschrieben. Aus dieser Datei entstehen das TypeScript des Servers, das Swift der Apple Watch und das Kotlin von Wear OS. Einmal mit dem Telefon gekoppelt, spricht die Uhr allein mit der API: Das Telefon kann im Spind bleiben."
    },
    sellerine: {
      title: "Das Handwerk in der Mitte, 3D drumherum.",
      text: "Die Regeln der Werkstatt sind reine Funktionen, die weder React noch 3D kennen. Der Innenraum wird von einem Skript aus seinen Maßen gebaut, und derselbe Code bedient Bildschirm und Headset. Nichts wird berechnet, wenn sich nichts bewegt."
    },
    demontoir: {
      title: "Ein Objekt, beschrieben durch seine Maße.",
      text: "Jedes Teil ist in Millimetern festgelegt. Form, Platz und der Umriss an der Wand werden daraus abgeleitet, so sind die Unterschiede zwischen zwei Versionen exakt. Eine Notiz gilt einem Teil und keinem Punkt: Sie folgt ihm von Version zu Version."
    },
    praetor: {
      title: "Eine Verhandlung, die ohne Netz läuft.",
      text: "Eine Simulations-Engine beurteilt jeden Zug: antworten, mit einem Beweisstück widersprechen, plädieren. Saal und Figuren entstehen im Code, ohne Modell zum Herunterladen. Der Inhalt ist erfunden und wartet auf die Prüfung durch einen Anwalt, und die App sagt das auch."
    },
    "nidovya-vr": {
      title: "Eine Krippe, vom Code gezeichnet.",
      text: "Der Raum besteht aus einfachen Formen, zu wenigen Blöcken zusammengefasst, und die Figuren werden im Hintergrund vorbereitet, damit das Bild nicht einfriert. Eine Engine trägt drei Übungsarten: erkennen, Handgriffe aneinanderreihen, sprechen. Der Inhalt muss noch von Fachleuten geprüft werden."
    }
  },
  summaries,
}

export default fiches
