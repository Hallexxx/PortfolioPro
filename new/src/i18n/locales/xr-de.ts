import type { XrText } from '../types'

const xr: XrText = {
  pole: {
    label: "Neuer Bereich",
    title: "Spatial Computing",
    titleEm: "und virtuelle Realität.",
    text: "WebXR-Apps, die sich im Browser der Meta Quest, in Safari auf der Apple Vision Pro oder auf einem normalen Computer öffnen. Derselbe Code bedient Bildschirm und Headset, ohne Installation. Sechs Produkte, in unterschiedlichen Phasen.",
    targets: ["Meta Quest", "Apple Vision Pro", "Computer ohne Headset"],
    cta: "Zur App",
  },
  cases: {
    atlas: {
      kind: "Geopolitik in Virtual Reality",
      status: "Prototyp, online",
      eyebrow: "VR-Headset",
      title: "Ein Globus zum Erkunden im VR-Headset.",
      lead: "Atlas startet in einem VR-Headset. Der Globus schwebt vor Ihnen, die Datentafeln umgeben Sie und Sie berühren die Länder mit der Hand oder dem Controller. Am Computer lässt sich Atlas auch mit der Maus bedienen.",
      intro: "Für das Headset gebaut.",
      introText: "Atlas läuft im Browser der Meta Quest und in Safari auf der Apple Vision Pro, ohne Installation. Die Zahlen stammen von der Weltbank, die Konflikte von der Universität Uppsala, zwei öffentlichen Quellen. Sie sind in die App eingebaut, die deshalb auch offline funktioniert.",
      chip: "Meta Quest und Apple Vision Pro",
      features: [
        { title: "Für Virtual Reality gedacht", text: "Die Tafeln hängen auf Augenhöhe und der Text bleibt auf einen Meter lesbar. Die Ansicht bewegt sich nie ohne Ihre Geste, damit keine Übelkeit entsteht." },
        { title: "Ein Land, ein Steckbrief", text: "Tippen Sie ein Land an, um Hauptstadt, Bevölkerung, Fläche, Lebenserwartung und BIP zu sehen. Fünf Karten färben den Globus und zehn Organisationen lassen sich anzeigen, von der EU bis zur OPEC." },
        { title: "Achtzig Jahre Konflikte", text: "Eine Zeitleiste von 1946 bis 2025 zeigt Jahr für Jahr die Länder mit einem bewaffneten Konflikt. Kriege sind rot. Der Knopf Abspielen lässt die Jahre durchlaufen." },
        { title: "Vergleichen und ordnen", text: "Wählen Sie zwei Länder, und ihre Zahlen stehen einander gegenüber. Die Ranglisten sortieren nach Bevölkerung, Fläche, Dichte, Lebenserwartung und BIP pro Kopf." },
      ],
      steps: [
        { title: "Headset aufsetzen", text: "Die Adresse von Atlas im Browser des Headsets oder am Computer öffnen." },
        { title: "Wählen", text: "Frei erkunden, einer Lektion folgen oder das Quiz starten." },
        { title: "Erkunden", text: "Den Globus drehen, ein Land antippen, das Jahr wechseln." },
      ],
      shotCaptions: ["Länder-Steckbrief", "Zwei Länder im Vergleich", "Rangliste nach Lebenserwartung", "Lektion zum Suezkanal"],
      imageLabel: "Bildschirmfotos des Prototyps, am Computer aufgenommen",
      pricing: "Online ausprobieren",
      pricingNote: "Prototyp in Entwicklung, zum Ausprobieren offen. Er öffnet sich im Browser einer VR-Brille oder eines Computers. Die Oberfläche ist auf Französisch.",
      linkLabels: ["Anwendung öffnen"],
      faq: [
        { q: "Welche Headsets sind vorgesehen?", a: "Die Meta Quest, in ihrem Browser und später als installierbare App, und die Apple Vision Pro in Safari." },
        { q: "Braucht man ein Headset?", a: "Nein. Atlas öffnet sich auch am Computer und wird mit der Maus bedient. Das Headset bringt Immersion und die Bedienung mit der Hand." },
        { q: "Woher kommen die Zahlen?", a: "Von der Weltbank für Bevölkerung, Fläche, Lebenserwartung und BIP, von der Universität Uppsala für bewaffnete Konflikte. Ein Skript aktualisiert sie vor jeder Version." },
        { q: "Kann man es schon ausprobieren?", a: "Ja, im Browser eines Computers oder einer VR-Brille. Der Prototyp ist online und wurde in einem Brillen-Emulator geprüft." },
      ],
      deepdive: {
        index: "Lernen",
        title: "Lektionen",
        titleEm: "direkt im Headset.",
        text: "Fünfzehn Lektionen für die Mittel- und Oberstufe, eine Zeitleiste der Konflikte und ein Quiz. Bei jedem Schritt leuchten die betroffenen Länder auf und der Globus dreht sich zu ihnen.",
        cards: [
          { tag: "Geschichte", title: "Der Kalte Krieg", text: "Sechs Schritte, von den zwei Blöcken 1947 bis zum Mauerfall 1989. Die Länder jeder Seite leuchten nacheinander auf.", alt: "Atlas-Lektion zum Kalten Krieg" },
          { tag: "Geografie", title: "Meerengen und Kanäle", text: "Suez, Panama, Hormus, Malakka: Der Globus dreht sich zu jeder Durchfahrt und zeigt, wer an ihr liegt.", alt: "Atlas-Lektion zu Meerengen und Kanälen" },
          { tag: "Quiz", title: "Welches Land hat Quito als Hauptstadt?", text: "Ein Land oder eine Hauptstadt finden, in einer Region oder weltweit. Jede Lektion endet mit einem eigenen Quiz.", alt: "Atlas-Quiz zu Hauptstädten" },
        ],
      },
      vr: {
        label: "Vorschau von Atlas in einem VR-Headset",
        labels: ["Erkunden", "Lektionen", "Vergleichen", "Quiz"],
        hint: "Bewegen Sie Maus oder Finger, um sich umzusehen.",
        note: "Illustration: Bildschirmfotos des Prototyps in einem Headset.",
      },
    },
    agora: {
      kind: "Vorstellungsgespräche und Prüfungen",
      status: "In Konzeption",
      eyebrow: "Simulation mit KI-Figuren",
      title: "Üben, bevor es zählt.",
      lead: "Agora setzt Sie KI-gesteuerten Figuren gegenüber, um ein Vorstellungsgespräch oder eine mündliche Prüfung zu üben, und gibt danach eine Bewertung nach einem Kriterienraster.",
      intro: "Ein Raum, Figuren, ein Szenario.",
      introText: "Jedes Szenario beschreibt einen Raum, die Figuren, die Etappen des Gesprächs und das Bewertungsraster. Das erste geschriebene Szenario ist ein Gespräch für Junior-Entwickler. Die Simulations-Engine teilen sich Agora und Praetor.",
      chip: "In Konzeption",
      features: [
        { title: "Gesprächspartner, die reagieren", text: "Eine von der KI gespielte Personalerin oder Prüfungskommission stellt Fragen, hakt nach und behält den Gesprächsfaden, mit einer vom Szenario festgelegten Persönlichkeit." },
        { title: "Ein Szenario in Etappen", text: "Vorstellung, Projekt, Fragen: Das Gespräch verläuft in Etappen, jede mit ihrem Ziel. Szenarien sind Inhaltsdateien, kein Code." },
        { title: "Eine verständliche Bewertung", text: "Am Ende bewertet ein gewichtetes Raster Kriterien wie Klarheit oder technische Relevanz, damit Sie wissen, woran Sie arbeiten sollten." },
      ],
      steps: [
        { title: "Wählen", text: "Das Gespräch oder die Prüfung, die Sie vorbereiten." },
        { title: "Sprechen", text: "Antworten Sie laut, wie am Tag selbst." },
        { title: "Auswerten", text: "Lesen Sie die Bewertung Kriterium für Kriterium." },
      ],
      shotCaptions: [],
      imageLabel: "Illustration: Die App ist in Konzeption",
      pricing: "Noch nicht verfügbar",
      pricingNote: "App in Konzeption: Engine und erstes Szenario stehen, das Erlebnis ist noch nicht spielbar.",
      linkLabels: [],
      faq: [
        { q: "Sind die Figuren echt?", a: "Nein. Sie werden von einem KI-Modell gespielt, das nur vom Server der App aufgerufen wird, mit einem Kontingent pro Nutzer." },
        { q: "Muss man laut sprechen?", a: "Genau darum geht es. Die Spracherkennung des Browsers wird zuerst auf dem Headset getestet; ein kostenpflichtiger Dienst kommt nur hinzu, wenn sie nicht ausreicht." },
        { q: "Wann ist die App verfügbar?", a: "Ein Datum ist nicht angekündigt. Agora ist die nächste App nach dem Prototyp Atlas." },
      ],
      deepdive: {
        index: "Die Engine",
        title: "Eine Engine,",
        titleEm: "mehrere Simulationen.",
        text: "Agora und Praetor sind dieselbe Mechanik mit anderem Inhalt: ein Raum, Figuren, Etappen und ein Raster.",
        cards: [
          { tag: "Raum", title: "Ein glaubwürdiger Ort", text: "Büro, Besprechungsraum oder Hörsaal: Die 3D-Umgebung wechselt mit dem Szenario." },
          { tag: "Etappen", title: "Ein geführter Ablauf", text: "Jede Etappe legt das Ziel des Austauschs und die nächste fest, damit die Simulation im Rahmen bleibt." },
          { tag: "Raster", title: "Gewichtete Kriterien", text: "Die Bewertung folgt vorab festgelegten Kriterien mit ihrem Gewicht statt einer Gesamtnote." },
        ],
      },
    },
  },
}

export default xr
