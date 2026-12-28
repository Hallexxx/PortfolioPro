import type { FichesText } from '../types'
import summaries from '../../fiches/fr.ts'

const fiches: FichesText = {
  sheets: {
    title: "Cinq applications,",
    titleEm: "cinq univers.",
    text: "Trois jeux, un carnet de lecture et une application pour montre. Chacune a sa direction artistique, sa page et ses animations.",
    cta: "Voir la page"
  },
  made: "Ce que j'ai construit",
  madeText: "Conçu et développé seul, de l'interface à la mise en ligne.",
  next: "Continuer",
  making: {
    marginalia: {
      title: "Un catalogue fait de plusieurs sources.",
      text: "L'app mobile, l'API et le site partagent un même dépôt et les mêmes schémas de données. L'API interroge la BnF, Inventaire, Open Library, Google Books et Wikidata, garde les réponses en cache et complète les fiches en tâche de fond. La bibliothèque en 3D est dessinée dans l'app avec React Three Fiber."
    },
    redite: {
      title: "Une partie se rejoue à l'identique.",
      text: "Le moteur n'utilise ni horloge ni hasard : des positions en nombres entiers et 60 pas par seconde. Une partie se résume à la suite des touches. Le serveur la rejoue avec le même moteur pour calculer le score, et les tests rejouent les solutions des 200 niveaux."
    },
    "mine-de-rien": {
      title: "Chaque téléphone ne reçoit que ce qu'il a le droit de voir.",
      text: "Les règles sont des fonctions pures, les mêmes sur un seul téléphone et sur le serveur. Dans un salon, le serveur retire de la partie tout ce qu'une personne ne doit pas savoir avant de la lui envoyer. Aucun compte n'est demandé, et les jeux sur un seul téléphone marchent hors ligne."
    },
    "a-tatons": {
      title: "Le serveur est seul juge.",
      text: "Un téléphone envoie une intention, jamais un résultat. Le serveur verrouille la salle, applique la règle et renvoie à chaque joueur une vue faite pour son rôle. La voix passe directement d'un téléphone à l'autre en WebRTC."
    },
    sourdine: {
      title: "Un contrat, trois langages.",
      text: "Les six signaux et leurs vibrations sont décrits une seule fois. Ce fichier produit le TypeScript du serveur, le Swift de l'Apple Watch et le Kotlin de Wear OS. Une fois associée au téléphone, la montre parle seule à l'API : le téléphone peut rester au casier."
    },
    sellerine: {
      title: "Le métier au centre, la 3D autour.",
      text: "Les règles de l'atelier sont des fonctions pures qui ne connaissent ni React ni la 3D. L'habitacle est construit par un script à partir de ses cotes, et le même code sert l'écran et le casque. Rien ne se calcule quand rien ne bouge."
    },
    demontoir: {
      title: "Un objet décrit par ses cotes.",
      text: "Chaque pièce est définie en millimètres. Sa forme, sa place et le contour laissé sur le mur en sont déduits, ce qui donne des écarts exacts entre deux versions. Une note vise une pièce et non un point : elle la suit d'une version à l'autre."
    },
    praetor: {
      title: "Une audience qui se joue sans réseau.",
      text: "Un moteur de simulation juge chaque geste : répondre, contredire avec une pièce, plaider. La salle et les personnages sont construits par le code, sans modèle à télécharger. Le contenu est inventé et attend la relecture d'un avocat, l'application le dit."
    },
    "nidovya-vr": {
      title: "Une crèche dessinée par le code.",
      text: "La pièce est faite de formes simples réunies en quelques blocs, et les personnages sont préparés en arrière-plan pour que l'image ne se fige pas. Un même moteur porte trois exercices : repérer, enchaîner des gestes, dialoguer. Le contenu reste à relire par des professionnels."
    }
  },
  summaries,
}

export default fiches
