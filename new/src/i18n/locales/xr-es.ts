import type { XrText } from '../types'

const xr: XrText = {
  pole: {
    label: "Nueva área",
    title: "Spatial computing",
    titleEm: "y realidad virtual.",
    text: "Aplicaciones WebXR que se abren en el navegador de Meta Quest, en Safari en Apple Vision Pro o en un simple ordenador. El mismo código sirve para la pantalla y el visor, sin instalar nada. Seis productos, en etapas distintas.",
    targets: ["Meta Quest", "Apple Vision Pro", "Ordenador sin visor"],
    cta: "Ver la aplicación",
  },
  cases: {
    atlas: {
      kind: "Geopolítica en realidad virtual",
      status: "Prototipo en línea",
      eyebrow: "Visor de realidad virtual",
      title: "Un globo para explorar con un visor VR.",
      lead: "Atlas se abre en un visor de realidad virtual. El globo flota delante de usted, los paneles de datos le rodean y toca los países con la mano o el mando. También funciona en un ordenador, con el ratón.",
      intro: "Pensado para el visor.",
      introText: "Atlas funciona en el navegador del Meta Quest y en Safari en Apple Vision Pro, sin instalar nada. Las cifras proceden del Banco Mundial y los conflictos de la Universidad de Uppsala, dos fuentes públicas. Van integradas en la aplicación, que también funciona sin conexión.",
      chip: "Meta Quest y Apple Vision Pro",
      features: [
        { title: "Diseñado para la realidad virtual", text: "Los paneles están a la altura de los ojos y el texto se lee bien a un metro. La vista nunca se mueve sin un gesto suyo, para evitar el mareo." },
        { title: "Un país, una ficha", text: "Toque un país para ver su capital, población, superficie, esperanza de vida y PIB. Cinco mapas colorean el globo y se pueden mostrar diez organizaciones, de la UE a la OPEP." },
        { title: "Ochenta años de conflictos", text: "Una línea de tiempo de 1946 a 2025 muestra, año por año, los países afectados por un conflicto armado. Las guerras aparecen en rojo. El botón de reproducción hace avanzar los años." },
        { title: "Comparar y clasificar", text: "Elija dos países y sus cifras se colocan frente a frente. Las clasificaciones ordenan la población, la superficie, la densidad, la esperanza de vida y el PIB per cápita." },
      ],
      steps: [
        { title: "Póngase el visor", text: "Abra la dirección de Atlas en el navegador del visor o en un ordenador." },
        { title: "Elija", text: "Explorar libremente, seguir una clase o empezar el quiz." },
        { title: "Explore", text: "Gire el globo, toque un país, cambie de año." },
      ],
      shotCaptions: ["Ficha de país", "Dos países comparados", "Clasificación por esperanza de vida", "Clase sobre el canal de Suez"],
      imageLabel: "Capturas del prototipo, tomadas en ordenador",
      pricing: "Para probar en línea",
      pricingNote: "Prototipo en desarrollo, abierto a prueba. Se abre en el navegador de un visor o de un ordenador. La interfaz está en francés.",
      linkLabels: ["Abrir la aplicación"],
      faq: [
        { q: "¿Qué visores se contemplan?", a: "El Meta Quest, en su navegador y después como aplicación instalable, y Apple Vision Pro en Safari." },
        { q: "¿Hace falta un visor?", a: "No. Atlas también se abre en un ordenador y se maneja con el ratón. El visor añade la inmersión y la manipulación con la mano." },
        { q: "¿De dónde salen las cifras?", a: "Del Banco Mundial para la población, la superficie, la esperanza de vida y el PIB, y de la Universidad de Uppsala para los conflictos armados. Un script las actualiza antes de cada versión." },
        { q: "¿Se puede probar ya?", a: "Sí, en el navegador de un ordenador o de un visor. El prototipo está en línea y se ha comprobado en un emulador de visor." },
      ],
      deepdive: {
        index: "Aprender",
        title: "Clases",
        titleEm: "para seguir con el visor.",
        text: "Quince clases para secundaria y bachillerato, una línea de tiempo de los conflictos y un quiz. En cada paso, los países de los que se habla se iluminan y el globo gira hacia ellos.",
        cards: [
          { tag: "Historia", title: "La guerra fría", text: "Seis pasos, de los dos bloques de 1947 a la caída del muro en 1989. Los países de cada bando se iluminan por turnos.", alt: "Clase de Atlas sobre la guerra fría" },
          { tag: "Geografía", title: "Estrechos y canales", text: "Suez, Panamá, Ormuz, Malaca: el globo gira hacia cada paso y muestra quién lo bordea.", alt: "Clase de Atlas sobre los estrechos y canales" },
          { tag: "Quiz", title: "¿Qué país tiene Quito como capital?", text: "Encontrar un país o una capital, en una región o en todo el mundo. Cada clase termina con su propio quiz.", alt: "Quiz de Atlas sobre las capitales" },
        ],
      },
      vr: {
        label: "Vista previa de Atlas en un visor de realidad virtual",
        labels: ["Explorar", "Clases", "Comparar", "Quiz"],
        hint: "Mueva el ratón o el dedo para mirar alrededor.",
        note: "Ilustración: capturas del prototipo mostradas en un visor.",
      },
    },
    agora: {
      kind: "Entrevistas y exámenes orales",
      status: "En diseño",
      eyebrow: "Simulación con personajes de IA",
      title: "Ensayar antes del gran día.",
      lead: "Agora sitúa al usuario frente a personajes controlados por IA para practicar una entrevista de trabajo o un examen oral, y luego le devuelve una evaluación según una lista de criterios.",
      intro: "Una sala, personajes, un guion.",
      introText: "Cada guion describe una sala, los personajes, las etapas de la conversación y la tabla de evaluación. El primer guion escrito es una entrevista para desarrollador junior. El motor de simulación es común a Agora y Praetor.",
      chip: "En diseño",
      features: [
        { title: "Interlocutores que reaccionan", text: "Un reclutador o un tribunal interpretado por la IA hace preguntas, repregunta y sigue el hilo de la conversación, con una personalidad definida por el guion." },
        { title: "Un guion por etapas", text: "Presentación, proyecto, preguntas: la entrevista avanza por etapas, cada una con su objetivo. Los guiones son archivos de contenido, no código." },
        { title: "Una evaluación clara", text: "Al final, una tabla ponderada puntúa criterios como la claridad o la pertinencia técnica, para saber qué trabajar." },
      ],
      steps: [
        { title: "Elige", text: "La entrevista o el examen oral que vas a preparar." },
        { title: "Habla", text: "Responde en voz alta, como el día real." },
        { title: "Revisa", text: "Lee la evaluación criterio por criterio." },
      ],
      shotCaptions: [],
      imageLabel: "Ilustración: la aplicación está en diseño",
      pricing: "Aún no disponible",
      pricingNote: "Aplicación en diseño: el motor y el primer guion están listos, la experiencia aún no se puede jugar.",
      linkLabels: [],
      faq: [
        { q: "¿Los personajes son reales?", a: "No. Los interpreta un modelo de IA, llamado solo desde el servidor de la aplicación, con una cuota por usuario." },
        { q: "¿Hay que hablar en voz alta?", a: "Esa es la idea. Primero se probará en el visor el reconocimiento de voz del navegador; solo se añadirá un servicio de pago si no basta." },
        { q: "¿Cuándo estará disponible?", a: "No se ha anunciado fecha. Agora es la siguiente aplicación después del prototipo Atlas." },
      ],
      deepdive: {
        index: "El motor",
        title: "Un mismo motor,",
        titleEm: "varias simulaciones.",
        text: "Agora y Praetor son la misma mecánica con un contenido distinto: una sala, personajes, etapas y una tabla.",
        cards: [
          { tag: "Sala", title: "Un lugar creíble", text: "Despacho, sala de reuniones o aula: el entorno 3D cambia según el guion." },
          { tag: "Etapas", title: "Un recorrido guiado", text: "Cada etapa fija el objetivo del intercambio y la siguiente, para que la simulación no se desvíe." },
          { tag: "Tabla", title: "Criterios ponderados", text: "La evaluación sigue criterios definidos de antemano, con su peso, en lugar de una nota global." },
        ],
      },
    },
  },
}

export default xr
