import type { FichesText } from '../types'
import summaries from '../../fiches/en.ts'

const fiches: FichesText = {
  sheets: {
    title: "Five apps,",
    titleEm: "five worlds.",
    text: "Three games, a reading journal and a watch app. Each one has its own art direction, its own page and its own animations.",
    cta: "Open the page"
  },
  made: "What I built",
  madeText: "Designed and developed on my own, from the interface to going live.",
  next: "Keep going",
  making: {
    marginalia: {
      title: "One catalog made from several sources.",
      text: "The mobile app, the API and the website share one repository and the same data schemas. The API queries the French national library, Inventaire, Open Library, Google Books and Wikidata, caches the answers and completes book pages in the background. The 3D library is drawn in the app with React Three Fiber."
    },
    redite: {
      title: "A game replays exactly the same way.",
      text: "The engine uses no clock and no randomness: whole-number positions and 60 steps per second. A game boils down to the list of keys pressed. The server replays it with the same engine to work out the score, and the tests replay the solutions of all 200 levels."
    },
    "mine-de-rien": {
      title: "Each phone only receives what it is allowed to see.",
      text: "The rules are pure functions, the same on a single phone and on the server. In a room, the server strips everything a player must not know before sending them the game. No account is required, and single-phone games work offline."
    },
    "a-tatons": {
      title: "The server is the only judge.",
      text: "A phone sends an intention, never a result. The server locks the room, applies the rule and sends each player a view made for their role. Voice travels directly from one phone to the other over WebRTC."
    },
    sourdine: {
      title: "One contract, three languages.",
      text: "The six signals and their vibrations are described once. That file generates the server's TypeScript, the Swift for Apple Watch and the Kotlin for Wear OS. Once paired with the phone, the watch talks to the API on its own: the phone can stay in the locker."
    },
    sellerine: {
      title: "The craft at the center, 3D around it.",
      text: "The workshop rules are pure functions that know nothing of React or 3D. The cabin is built by a script from its dimensions, and the same code serves the screen and the headset. Nothing is computed when nothing moves."
    },
    demontoir: {
      title: "An object described by its dimensions.",
      text: "Every part is defined in millimeters. Its shape, its place and the outline left on the wall are derived from that, which gives exact differences between two versions. A note targets a part, not a point: it follows that part from one version to the next."
    },
    praetor: {
      title: "A hearing you can play without a network.",
      text: "A simulation engine judges every move: answering, contradicting with an exhibit, pleading. The room and the characters are built by code, with no model to download. The content is invented and still awaits review by a lawyer, and the app says so."
    },
    "nidovya-vr": {
      title: "A nursery drawn by code.",
      text: "The room is made of simple shapes merged into a few blocks, and the characters are prepared in the background so the picture does not freeze. One engine carries three kinds of exercise: spotting, chaining gestures, talking. The content still has to be reviewed by professionals."
    }
  },
  summaries,
}

export default fiches
