import type { FichesText } from '../types'
import summaries from '../../fiches/es.ts'

const fiches: FichesText = {
  sheets: {
    title: "Cinco aplicaciones,",
    titleEm: "cinco universos.",
    text: "Tres juegos, un cuaderno de lectura y una aplicación para reloj. Cada una tiene su dirección artística, su página y sus animaciones.",
    cta: "Ver la página"
  },
  made: "Lo que he construido",
  madeText: "Diseñado y desarrollado por mi cuenta, de la interfaz a la puesta en línea.",
  next: "Continuar",
  making: {
    marginalia: {
      title: "Un catálogo hecho de varias fuentes.",
      text: "La app móvil, la API y el sitio comparten un mismo repositorio y los mismos esquemas de datos. La API consulta la Biblioteca Nacional de Francia, Inventaire, Open Library, Google Books y Wikidata, guarda las respuestas en caché y completa las fichas en segundo plano. La biblioteca en 3D se dibuja en la app con React Three Fiber."
    },
    redite: {
      title: "Una partida se repite de forma idéntica.",
      text: "El motor no usa ni reloj ni azar: posiciones en números enteros y 60 pasos por segundo. Una partida se resume en la lista de teclas pulsadas. El servidor la repite con el mismo motor para calcular la puntuación, y las pruebas repiten las soluciones de los 200 niveles."
    },
    "mine-de-rien": {
      title: "Cada teléfono solo recibe lo que puede ver.",
      text: "Las reglas son funciones puras, las mismas en un solo teléfono y en el servidor. En una sala, el servidor quita de la partida todo lo que una persona no debe saber antes de enviársela. No se pide ninguna cuenta, y los juegos en un solo teléfono funcionan sin conexión."
    },
    "a-tatons": {
      title: "El servidor es el único juez.",
      text: "Un teléfono envía una intención, nunca un resultado. El servidor bloquea la sala, aplica la regla y devuelve a cada jugador una vista hecha para su papel. La voz pasa directamente de un teléfono a otro con WebRTC."
    },
    sourdine: {
      title: "Un contrato, tres lenguajes.",
      text: "Las seis señales y sus vibraciones se describen una sola vez. Ese archivo genera el TypeScript del servidor, el Swift del Apple Watch y el Kotlin de Wear OS. Una vez vinculado al teléfono, el reloj habla solo con la API: el teléfono puede quedarse en la taquilla."
    },
    sellerine: {
      title: "El oficio en el centro, el 3D alrededor.",
      text: "Las reglas del taller son funciones puras que no conocen ni React ni el 3D. El habitáculo lo construye un script a partir de sus medidas, y el mismo código sirve para la pantalla y el visor. Nada se calcula cuando nada se mueve."
    },
    demontoir: {
      title: "Un objeto descrito por sus medidas.",
      text: "Cada pieza se define en milímetros. Su forma, su lugar y el contorno que deja en la pared se deducen de ahí, lo que da diferencias exactas entre dos versiones. Una nota apunta a una pieza y no a un punto: la sigue de una versión a otra."
    },
    praetor: {
      title: "Una audiencia que se juega sin red.",
      text: "Un motor de simulación juzga cada gesto: responder, contradecir con una prueba, alegar. La sala y los personajes los construye el código, sin modelos que descargar. El contenido es inventado y espera la revisión de un abogado, y la aplicación lo dice."
    },
    "nidovya-vr": {
      title: "Una guardería dibujada por el código.",
      text: "La sala está hecha de formas sencillas reunidas en unos pocos bloques, y los personajes se preparan en segundo plano para que la imagen no se congele. Un mismo motor lleva tres ejercicios: detectar, encadenar gestos, dialogar. El contenido aún debe revisarlo un profesional."
    }
  },
  summaries,
}

export default fiches
