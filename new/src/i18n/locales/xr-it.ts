import type { XrText } from '../types'

const xr: XrText = {
  pole: {
    label: "Nuovo polo",
    title: "Spatial computing",
    titleEm: "e realtà virtuale.",
    text: "Applicazioni WebXR che si aprono nel browser di Meta Quest, in Safari su Apple Vision Pro o su un semplice computer. Lo stesso codice serve lo schermo e il visore, senza installare nulla. Sei prodotti, in fasi diverse.",
    targets: ["Meta Quest", "Apple Vision Pro", "Computer senza visore"],
    cta: "Vedi l'applicazione",
  },
  cases: {
    atlas: {
      kind: "Geopolitica in realtà virtuale",
      status: "Prototipo online",
      eyebrow: "Visore di realtà virtuale",
      title: "Un globo da esplorare con un visore VR.",
      lead: "Atlas si apre in un visore di realtà virtuale. Il globo fluttua davanti a voi, i pannelli di dati vi circondano e toccate i paesi con la mano o con il controller. Funziona anche su computer, con il mouse.",
      intro: "Pensato per il visore.",
      introText: "Atlas funziona nel browser del Meta Quest e in Safari su Apple Vision Pro, senza installare nulla. I dati provengono dalla Banca mondiale e i conflitti dall'Università di Uppsala, due fonti pubbliche. Sono integrati nell'applicazione, che quindi funziona anche offline.",
      chip: "Meta Quest e Apple Vision Pro",
      features: [
        { title: "Pensato per la realtà virtuale", text: "I pannelli sono all'altezza degli occhi e il testo resta leggibile a un metro. La vista non si muove mai senza un vostro gesto, per evitare il mal di movimento." },
        { title: "Un paese, una scheda", text: "Toccate un paese per vedere capitale, popolazione, superficie, aspettativa di vita e PIL. Cinque mappe colorano il globo e si possono mostrare dieci organizzazioni, dall'UE all'OPEC." },
        { title: "Ottant'anni di conflitti", text: "Una linea del tempo dal 1946 al 2025 mostra, anno per anno, i paesi colpiti da un conflitto armato. Le guerre sono in rosso. Il pulsante Riproduci fa scorrere gli anni." },
        { title: "Confrontare e classificare", text: "Scegliete due paesi e i loro dati si mettono a confronto. Le classifiche ordinano popolazione, superficie, densità, aspettativa di vita e PIL pro capite." },
      ],
      steps: [
        { title: "Indossate il visore", text: "Aprite l'indirizzo di Atlas nel browser del visore o su un computer." },
        { title: "Scegliete", text: "Esplorare liberamente, seguire una lezione o avviare il quiz." },
        { title: "Esplorate", text: "Girate il globo, toccate un paese, cambiate anno." },
      ],
      shotCaptions: ["Scheda paese", "Due paesi a confronto", "Classifica per aspettativa di vita", "Lezione sul canale di Suez"],
      imageLabel: "Schermate del prototipo, prese su computer",
      pricing: "Da provare online",
      pricingNote: "Prototipo in sviluppo, aperto alla prova. Si apre nel browser di un visore o di un computer. L'interfaccia è in francese.",
      linkLabels: ["Apri l'applicazione"],
      faq: [
        { q: "Quali visori sono previsti?", a: "Il Meta Quest, nel suo browser e poi come applicazione installabile, e Apple Vision Pro in Safari." },
        { q: "Serve un visore?", a: "No. Atlas si apre anche su un computer e si usa con il mouse. Il visore aggiunge l'immersione e la manipolazione con la mano." },
        { q: "Da dove vengono i dati?", a: "Dalla Banca mondiale per popolazione, superficie, aspettativa di vita e PIL, e dall'Università di Uppsala per i conflitti armati. Uno script li aggiorna prima di ogni versione." },
        { q: "Si può già provare?", a: "Sì, nel browser di un computer o di un visore. Il prototipo è online ed è stato verificato in un emulatore di visore." },
      ],
      deepdive: {
        index: "Imparare",
        title: "Lezioni",
        titleEm: "da seguire nel visore.",
        text: "Quindici lezioni per le medie e le superiori, una linea del tempo dei conflitti e un quiz. A ogni tappa i paesi coinvolti si illuminano e il globo si gira verso di loro.",
        cards: [
          { tag: "Storia", title: "La guerra fredda", text: "Sei tappe, dai due blocchi del 1947 alla caduta del muro nel 1989. I paesi di ogni schieramento si illuminano a turno.", alt: "Lezione di Atlas sulla guerra fredda" },
          { tag: "Geografia", title: "Stretti e canali", text: "Suez, Panama, Hormuz, Malacca: il globo si gira verso ogni passaggio e mostra chi vi si affaccia.", alt: "Lezione di Atlas su stretti e canali" },
          { tag: "Quiz", title: "Quale paese ha per capitale Quito?", text: "Trovare un paese o una capitale, in una regione o nel mondo intero. Ogni lezione finisce con il suo quiz.", alt: "Quiz di Atlas sulle capitali" },
        ],
      },
      vr: {
        label: "Anteprima di Atlas in un visore di realtà virtuale",
        labels: ["Esplora", "Lezioni", "Confrontare", "Quiz"],
        hint: "Muovete il mouse o il dito per guardarvi intorno.",
        note: "Illustrazione: schermate del prototipo mostrate in un visore.",
      },
    },
    agora: {
      kind: "Colloqui e orali",
      status: "In progettazione",
      eyebrow: "Simulazione con personaggi IA",
      title: "Provare l'orale prima del giorno X.",
      lead: "Agora mette l'utente di fronte a personaggi guidati dall'IA per allenarsi a un colloquio di lavoro o a un esame orale, poi restituisce una valutazione secondo una griglia di criteri.",
      intro: "Una stanza, dei personaggi, uno scenario.",
      introText: "Ogni scenario descrive una stanza, i personaggi, le fasi dello scambio e la griglia di valutazione. Il primo scenario scritto è un colloquio per sviluppatore junior. Il motore di simulazione è comune ad Agora e Praetor.",
      chip: "In progettazione",
      features: [
        { title: "Interlocutori che reagiscono", text: "Un selezionatore o una commissione interpretati dall'IA fanno domande, rilanciano e seguono il filo dello scambio, con una personalità definita dallo scenario." },
        { title: "Uno scenario per fasi", text: "Presentazione, progetto, domande: il colloquio avanza per fasi, ciascuna con il suo obiettivo. Gli scenari sono file di contenuto, non codice." },
        { title: "Una valutazione chiara", text: "Alla fine, una griglia ponderata valuta criteri come la chiarezza o la pertinenza tecnica, per sapere su cosa lavorare." },
      ],
      steps: [
        { title: "Scegli", text: "Il colloquio o l'orale da preparare." },
        { title: "Parla", text: "Rispondi ad alta voce, come il giorno vero." },
        { title: "Rileggi", text: "Leggi la valutazione criterio per criterio." },
      ],
      shotCaptions: [],
      imageLabel: "Illustrazione: l'applicazione è in progettazione",
      pricing: "Non ancora disponibile",
      pricingNote: "Applicazione in progettazione: il motore e il primo scenario sono pronti, l'esperienza non è ancora giocabile.",
      linkLabels: [],
      faq: [
        { q: "I personaggi sono reali?", a: "No. Sono interpretati da un modello di IA, chiamato solo dal server dell'applicazione, con una quota per utente." },
        { q: "Bisogna parlare ad alta voce?", a: "È proprio lo scopo. Il riconoscimento vocale del browser sarà testato prima sul visore; un servizio a pagamento sarà aggiunto solo se non basta." },
        { q: "Quando sarà disponibile?", a: "Nessuna data annunciata. Agora è la prossima applicazione dopo il prototipo Atlas." },
      ],
      deepdive: {
        index: "Il motore",
        title: "Uno stesso motore,",
        titleEm: "più simulazioni.",
        text: "Agora e Praetor sono la stessa meccanica con un contenuto diverso: una stanza, personaggi, fasi e una griglia.",
        cards: [
          { tag: "Stanza", title: "Un luogo credibile", text: "Ufficio, sala riunioni o aula: l'ambiente 3D cambia secondo lo scenario." },
          { tag: "Fasi", title: "Un percorso guidato", text: "Ogni fase fissa l'obiettivo dello scambio e la successiva, perché la simulazione resti inquadrata." },
          { tag: "Griglia", title: "Criteri ponderati", text: "La valutazione segue criteri definiti in anticipo, con il loro peso, invece di un voto globale." },
        ],
      },
    },
  },
}

export default xr
