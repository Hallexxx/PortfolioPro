import type { XrText } from '../types'

const xr: XrText = {
  pole: {
    label: 'Nouveau pôle',
    title: 'Spatial computing',
    titleEm: 'et réalité virtuelle.',
    text: "Des applications WebXR qui s'ouvrent dans le navigateur du Meta Quest, dans Safari sur Apple Vision Pro ou sur un simple ordinateur. Le même code sert l'écran et le casque, sans rien installer. Six produits, à des stades différents.",
    targets: ['Meta Quest', 'Apple Vision Pro', 'Ordinateur sans casque'],
    cta: "Voir l'application",
  },
  cases: {
    atlas: {
      kind: 'Géopolitique en réalité virtuelle',
      status: "Prototype en ligne",
      eyebrow: 'Casque de réalité virtuelle',
      title: 'Un globe à explorer dans un casque VR.',
      lead: "Atlas se lance dans un casque de réalité virtuelle. Le globe flotte devant vous, les panneaux de données vous entourent et vous touchez les pays avec la main ou la manette. Il s'ouvre aussi sur un ordinateur, à la souris.",
      intro: 'Conçu pour le casque.',
      introText: "Atlas fonctionne dans le navigateur du Meta Quest et dans Safari sur Apple Vision Pro, sans rien installer. Les chiffres viennent de la Banque mondiale et les conflits de l'université d'Uppsala, deux sources publiques. Ils sont intégrés à l'application, qui marche donc hors ligne.",
      chip: 'Meta Quest et Apple Vision Pro',
      features: [
        { title: 'Pensé pour la réalité virtuelle', text: 'Les panneaux sont placés à hauteur des yeux et le texte reste lisible à un mètre. La vue ne bouge jamais sans votre geste, pour éviter le mal des transports.' },
        { title: 'Un pays, une fiche', text: "Touchez un pays pour voir sa capitale, sa population, sa superficie, son espérance de vie et son PIB. Cinq cartes colorent le globe et dix organisations peuvent s'afficher, de l'UE à l'OPEP." },
        { title: 'Quatre-vingts ans de conflits', text: 'Une frise de 1946 à 2025 montre chaque année les pays touchés par un conflit armé. Les guerres sont en rouge. Le bouton Lecture fait défiler les années.' },
        { title: "Comparer et classer", text: "Choisissez deux pays et leurs chiffres se placent face à face. Les classements trient la population, la superficie, la densité, l'espérance de vie et le PIB par habitant." },
      ],
      steps: [
        { title: 'Mettez le casque', text: "Ouvrez l'adresse d'Atlas dans le navigateur du casque, ou sur un ordinateur." },
        { title: 'Choisissez', text: 'Explorer librement, suivre un cours ou lancer le quiz.' },
        { title: 'Explorez', text: "Tournez le globe, touchez un pays, changez d'année." },
      ],
      shotCaptions: ["Fiche pays", "Deux pays comparés", "Classement par espérance de vie", "Cours sur le canal de Suez"],
      imageLabel: 'Captures du prototype, prises sur ordinateur',
      pricing: "À essayer en ligne",
      pricingNote: "Prototype en développement, ouvert à l'essai. Il s'ouvre dans le navigateur d'un casque ou d'un ordinateur. L'interface est en français.",
      linkLabels: ["Ouvrir l'application"],
      faq: [
        { q: 'Quels casques sont visés ?', a: 'Le Meta Quest, dans son navigateur puis en application installable, et Apple Vision Pro dans Safari.' },
        { q: 'Faut-il un casque ?', a: "Non. Atlas s'ouvre aussi sur un ordinateur et se manipule à la souris. Le casque ajoute l'immersion et la manipulation à la main." },
        { q: "D'où viennent les chiffres ?", a: "De la Banque mondiale pour la population, la superficie, l'espérance de vie et le PIB, et de l'université d'Uppsala pour les conflits armés. Un script les met à jour avant chaque version." },
        { q: "Peut-on déjà l'essayer ?", a: "Oui, dans le navigateur d'un ordinateur ou d'un casque. Le prototype est en ligne, il a été vérifié dans un émulateur de casque." },
      ],
      deepdive: {
        index: 'Apprendre',
        title: 'Des cours',
        titleEm: 'à suivre dans le casque.',
        text: "Quinze cours pour le collège et le lycée, une frise des conflits et un quiz. À chaque étape, les pays concernés s'allument et le globe se tourne vers eux.",
        cards: [
          { tag: 'Histoire', title: "La guerre froide", text: "Six étapes, des deux blocs de 1947 à la chute du mur en 1989. Les pays de chaque camp s'allument à leur tour.", alt: "Cours d'Atlas sur la guerre froide" },
          { tag: "Géographie", title: "Détroits et canaux", text: "Suez, Panama, Ormuz, Malacca : le globe tourne vers chaque passage et montre qui le borde.", alt: "Cours d'Atlas sur les détroits et les canaux" },
          { tag: 'Quiz', title: "Quel pays a pour capitale Quito ?", text: "Trouver un pays ou une capitale, sur une région ou le monde entier. Chaque cours finit par son propre quiz.", alt: "Quiz d'Atlas sur les capitales" },
        ],
      },
      vr: {
        label: "Aperçu d'Atlas dans un casque de réalité virtuelle",
        labels: ['Explorer', 'Cours', "Comparer", 'Quiz'],
        hint: 'Déplacez la souris ou le doigt pour regarder autour de vous.',
        note: 'Illustration : captures du prototype affichées dans un casque.',
      },
    },
    agora: {
      kind: 'Entretiens et oraux',
      status: 'En conception',
      eyebrow: 'Simulation avec personnages IA',
      title: "Répéter l'oral avant le jour J.",
      lead: "Agora place l'utilisateur face à des personnages pilotés par l'IA pour s'entraîner à un entretien d'embauche ou à un oral, puis lui rend une évaluation selon une grille de critères.",
      intro: 'Une salle, des personnages, un scénario.',
      introText: "Chaque scénario décrit une salle, les personnages, les étapes de l'échange et la grille d'évaluation. Le premier scénario écrit est un entretien de développeur junior. Le moteur de simulation est commun à Agora et à Praetor.",
      chip: 'En conception',
      features: [
        { title: 'Des interlocuteurs qui réagissent', text: "Un recruteur ou un jury joué par l'IA pose les questions, relance et suit le fil de l'échange, avec une personnalité définie par le scénario." },
        { title: 'Un scénario par étapes', text: "Présentation, projet, questions : l'entretien avance par étapes, chacune avec son objectif. Les scénarios sont des fichiers de contenu, pas du code." },
        { title: 'Une évaluation lisible', text: 'À la fin, une grille pondérée note des critères comme la clarté ou la pertinence technique, pour savoir quoi travailler.' },
      ],
      steps: [
        { title: 'Choisissez', text: "Le type d'entretien ou d'oral à préparer." },
        { title: 'Parlez', text: 'Répondez à voix haute, comme le jour venu.' },
        { title: 'Relisez', text: "Lisez l'évaluation critère par critère." },
      ],
      shotCaptions: [],
      imageLabel: "Visuel d'illustration : l'application est en conception",
      pricing: 'Pas encore disponible',
      pricingNote: "Application en conception : le moteur et le premier scénario sont posés, l'expérience n'est pas encore jouable.",
      linkLabels: [],
      faq: [
        { q: 'Les personnages sont-ils réels ?', a: "Non. Ils sont joués par un modèle d'IA, appelé uniquement depuis le serveur de l'application, avec un quota par utilisateur." },
        { q: 'Faut-il parler à voix haute ?', a: "C'est le but. La reconnaissance vocale du navigateur sera testée d'abord sur casque ; un service payant ne sera ajouté que si elle ne suffit pas." },
        { q: 'Quand sera-t-elle disponible ?', a: "Aucune date n'est annoncée. Agora est la prochaine application après le prototype Atlas." },
      ],
      deepdive: {
        index: 'Le moteur',
        title: 'Un même moteur,',
        titleEm: 'plusieurs simulations.',
        text: "Agora et Praetor sont la même mécanique avec un contenu différent : une salle, des personnages, des étapes et une grille.",
        cards: [
          { tag: 'Salle', title: 'Un lieu crédible', text: "Bureau, salle de réunion ou amphithéâtre : l'environnement 3D change selon le scénario." },
          { tag: 'Étapes', title: 'Un déroulé guidé', text: "Chaque étape fixe l'objectif de l'échange et la suivante, pour que la simulation reste cadrée." },
          { tag: 'Grille', title: 'Des critères pondérés', text: "L'évaluation suit des critères définis à l'avance, avec leur poids, plutôt qu'une note globale." },
        ],
      },
    },
  },
}

export default xr
