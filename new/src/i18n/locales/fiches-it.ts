import type { FichesText } from '../types'
import summaries from '../../fiches/it.ts'

const fiches: FichesText = {
  sheets: {
    title: "Cinque app,",
    titleEm: "cinque universi.",
    text: "Tre giochi, un diario di lettura e un'app per orologio. Ognuna ha la sua direzione artistica, la sua pagina e le sue animazioni.",
    cta: "Vedi la pagina"
  },
  made: "Cosa ho costruito",
  madeText: "Progettato e sviluppato da solo, dall'interfaccia alla messa online.",
  next: "Continua",
  making: {
    marginalia: {
      title: "Un catalogo fatto di più fonti.",
      text: "L'app mobile, l'API e il sito condividono lo stesso repository e gli stessi schemi di dati. L'API interroga la Biblioteca nazionale francese, Inventaire, Open Library, Google Books e Wikidata, conserva le risposte in cache e completa le schede in background. La libreria in 3D è disegnata nell'app con React Three Fiber."
    },
    redite: {
      title: "Una partita si ripete in modo identico.",
      text: "Il motore non usa né orologio né caso: posizioni in numeri interi e 60 passi al secondo. Una partita si riduce alla sequenza dei tasti. Il server la rigioca con lo stesso motore per calcolare il punteggio, e i test rigiocano le soluzioni dei 200 livelli."
    },
    "mine-de-rien": {
      title: "Ogni telefono riceve solo ciò che può vedere.",
      text: "Le regole sono funzioni pure, le stesse su un solo telefono e sul server. In una stanza, il server toglie dalla partita tutto ciò che una persona non deve sapere prima di inviargliela. Non serve alcun account, e i giochi su un solo telefono funzionano offline."
    },
    "a-tatons": {
      title: "Il server è l'unico giudice.",
      text: "Un telefono invia un'intenzione, mai un risultato. Il server blocca la stanza, applica la regola e restituisce a ogni giocatore una vista fatta per il suo ruolo. La voce passa direttamente da un telefono all'altro con WebRTC."
    },
    sourdine: {
      title: "Un contratto, tre linguaggi.",
      text: "I sei segnali e le loro vibrazioni sono descritti una sola volta. Quel file genera il TypeScript del server, lo Swift dell'Apple Watch e il Kotlin di Wear OS. Una volta associato al telefono, l'orologio parla da solo con l'API: il telefono può restare nell'armadietto."
    },
    sellerine: {
      title: "Il mestiere al centro, il 3D intorno.",
      text: "Le regole dell'atelier sono funzioni pure che non conoscono né React né il 3D. L'abitacolo è costruito da uno script a partire dalle sue misure, e lo stesso codice serve lo schermo e il visore. Nulla viene calcolato quando nulla si muove."
    },
    demontoir: {
      title: "Un oggetto descritto dalle sue misure.",
      text: "Ogni pezzo è definito in millimetri. La sua forma, il suo posto e il contorno lasciato sul muro ne derivano, il che dà differenze esatte tra due versioni. Una nota riguarda un pezzo e non un punto: lo segue da una versione all'altra."
    },
    praetor: {
      title: "Un'udienza che si gioca senza rete.",
      text: "Un motore di simulazione giudica ogni gesto: rispondere, contraddire con una prova, arringare. L'aula e i personaggi sono costruiti dal codice, senza modelli da scaricare. Il contenuto è inventato e attende la revisione di un avvocato, e l'app lo dice."
    },
    "nidovya-vr": {
      title: "Un asilo nido disegnato dal codice.",
      text: "La stanza è fatta di forme semplici riunite in pochi blocchi, e i personaggi sono preparati in background perché l'immagine non si blocchi. Uno stesso motore regge tre esercizi: individuare, concatenare gesti, dialogare. Il contenuto deve ancora essere rivisto da professionisti."
    }
  },
  summaries,
}

export default fiches
