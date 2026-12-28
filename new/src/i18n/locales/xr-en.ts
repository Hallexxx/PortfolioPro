import type { XrText } from '../types'

const xr: XrText = {
  pole: {
    label: "New practice",
    title: "Spatial computing",
    titleEm: "and virtual reality.",
    text: "WebXR apps that open in the Meta Quest browser, in Safari on Apple Vision Pro or on a plain computer. The same code serves the screen and the headset, with nothing to install. Six products, at different stages.",
    targets: ["Meta Quest", "Apple Vision Pro", "Computer, no headset"],
    cta: "See the app",
  },
  cases: {
    atlas: {
      kind: "Geopolitics in virtual reality",
      status: "Prototype, online",
      eyebrow: "Virtual reality headset",
      title: "A globe to explore in a VR headset.",
      lead: "Atlas runs in a virtual reality headset. The globe floats in front of you, data panels surround you and you touch countries with your hand or a controller. It also opens on a computer, with a mouse.",
      intro: "Built for the headset.",
      introText: "Atlas works in the Meta Quest browser and in Safari on Apple Vision Pro, with nothing to install. Figures come from the World Bank and conflicts from Uppsala University, two public sources. They ship inside the app, so it also works offline.",
      chip: "Meta Quest and Apple Vision Pro",
      features: [
        { title: "Designed for virtual reality", text: "Panels sit at eye level and text stays readable at one meter. The view never moves without your gesture, to avoid motion sickness." },
        { title: "One country, one card", text: "Touch a country to see its capital, population, area, life expectancy and GDP. Five maps color the globe and ten organizations can be shown, from the EU to OPEC." },
        { title: "Eighty years of conflict", text: "A timeline from 1946 to 2025 shows, year by year, the countries hit by an armed conflict. Wars are in red. The Play button runs through the years." },
        { title: "Compare and rank", text: "Pick two countries and their figures line up side by side. Rankings sort population, area, density, life expectancy and GDP per capita." },
      ],
      steps: [
        { title: "Put on the headset", text: "Open the Atlas address in the headset browser, or on a computer." },
        { title: "Choose", text: "Explore freely, follow a lesson or start the quiz." },
        { title: "Explore", text: "Spin the globe, touch a country, change the year." },
      ],
      shotCaptions: ["Country card", "Two countries compared", "Ranking by life expectancy", "Lesson on the Suez Canal"],
      imageLabel: "Screenshots of the prototype, taken on a computer",
      pricing: "Try it online",
      pricingNote: "Prototype in development, open to try. It opens in the browser of a headset or a computer. The interface is in French.",
      linkLabels: ["Open the app"],
      faq: [
        { q: "Which headsets are targeted?", a: "Meta Quest, in its browser and later as an installable app, and Apple Vision Pro in Safari." },
        { q: "Do I need a headset?", a: "No. Atlas also opens on a computer and works with a mouse. The headset adds immersion and hand interaction." },
        { q: "Where do the figures come from?", a: "From the World Bank for population, area, life expectancy and GDP, and from Uppsala University for armed conflicts. A script refreshes them before each release." },
        { q: "Can I try it already?", a: "Yes, in the browser of a computer or a headset. The prototype is online and has been checked in a headset emulator." },
      ],
      deepdive: {
        index: "Learn",
        title: "Lessons",
        titleEm: "to follow in the headset.",
        text: "Fifteen lessons for middle and high school, a conflict timeline and a quiz. At each step, the countries involved light up and the globe turns toward them.",
        cards: [
          { tag: "History", title: "The Cold War", text: "Six steps, from the two blocs of 1947 to the fall of the wall in 1989. The countries of each side light up in turn.", alt: "Atlas lesson on the Cold War" },
          { tag: "Geography", title: "Straits and canals", text: "Suez, Panama, Hormuz, Malacca: the globe turns to each passage and shows who borders it.", alt: "Atlas lesson on straits and canals" },
          { tag: "Quiz", title: "Which country has Quito as its capital?", text: "Find a country or a capital, in one region or the whole world. Each lesson ends with its own quiz.", alt: "Atlas quiz on capitals" },
        ],
      },
      vr: {
        label: "Preview of Atlas in a virtual reality headset",
        labels: ["Explore", "Lessons", "Compare", "Quiz"],
        hint: "Move your mouse or finger to look around.",
        note: "Illustration: screenshots of the prototype shown in a headset.",
      },
    },
    agora: {
      kind: "Interviews and oral exams",
      status: "In design",
      eyebrow: "Simulation with AI characters",
      title: "Rehearse before the big day.",
      lead: "Agora puts you in front of AI-driven characters to practise a job interview or an oral exam, then gives you an assessment based on a grid of criteria.",
      intro: "A room, characters, a scenario.",
      introText: "Each scenario describes a room, the characters, the steps of the conversation and the assessment grid. The first scenario written is a junior developer interview. The simulation engine is shared by Agora and Praetor.",
      chip: "In design",
      features: [
        { title: "People who respond", text: "An AI-played recruiter or panel asks questions, follows up and keeps track of the conversation, with a personality set by the scenario." },
        { title: "A step-by-step scenario", text: "Introduction, project, questions: the interview moves step by step, each with its goal. Scenarios are content files, not code." },
        { title: "A readable assessment", text: "At the end, a weighted grid scores criteria such as clarity or technical relevance, so you know what to work on." },
      ],
      steps: [
        { title: "Choose", text: "The interview or oral exam to prepare." },
        { title: "Speak", text: "Answer out loud, as you will on the day." },
        { title: "Review", text: "Read the assessment criterion by criterion." },
      ],
      shotCaptions: [],
      imageLabel: "Illustration: the app is in design",
      pricing: "Not available yet",
      pricingNote: "App in design: the engine and the first scenario are in place, the experience is not playable yet.",
      linkLabels: [],
      faq: [
        { q: "Are the characters real?", a: "No. They are played by an AI model, called only from the app's server, with a quota per user." },
        { q: "Do I have to speak out loud?", a: "That is the point. The browser's speech recognition will be tested on the headset first; a paid service will only be added if it is not good enough." },
        { q: "When will it be available?", a: "No date has been announced. Agora is the next app after the Atlas prototype." },
      ],
      deepdive: {
        index: "The engine",
        title: "One engine,",
        titleEm: "several simulations.",
        text: "Agora and Praetor are the same mechanism with different content: a room, characters, steps and a grid.",
        cards: [
          { tag: "Room", title: "A believable place", text: "Office, meeting room or lecture hall: the 3D setting changes with the scenario." },
          { tag: "Steps", title: "A guided flow", text: "Each step sets the goal of the exchange and the next one, so the simulation stays on track." },
          { tag: "Grid", title: "Weighted criteria", text: "The assessment follows criteria defined in advance, with their weight, rather than a single overall mark." },
        ],
      },
    },
  },
}

export default xr
