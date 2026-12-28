# AGENTS.md

Guide pour travailler sur le portfolio d'Alexandre Perez, en ligne sur https://alexportfolio.fr.

## Ou est le code

- `new/` : l'application, React 18, Vite 5, TypeScript, React Router 6, framer-motion. C'est le seul dossier deploye.
- La racine contient d'anciens gabarits statiques (`index.html`, `blog.html`, `*_template/`) qui ne sont plus servis. N'y touchez pas sans raison.
- `PRODUCT.md` : a qui s'adresse le site et ce qu'il doit montrer. `DESIGN.md` : la direction artistique.

## Hebergement

- Netlify sert le domaine (`netlify.toml`, base `new/`, publication `new/dist`). `render.yaml` est une copie de secours, non reliee au domaine.
- Aucun repli vers `index.html` : chaque page publique existe en fichier, et une adresse inconnue recoit `404.html` avec le statut 404.

## Architecture

- `src/main.tsx` : charge le dictionnaire de la langue du visiteur, puis `hydrateRoot` si la page est pre-rendue (`#root[data-route]`), sinon `createRoot`.
- `src/App.tsx` : routes, `HeadSync` (titre, description, adresse canonique et Open Graph a chaque navigation). L'accueil et la 404 sont dans le paquet principal, les autres pages en `lazy`.
- `src/seo.ts` : `publicPaths` (liste des pages, source du sitemap et du pre-rendu) et `pageMeta()` (titre, description, canonique, `noindex` pour la 404).
- `src/entry-server.tsx` : rendu serveur d'une adresse avec `renderToPipeableStream` (`onAllReady`) et `StaticRouter`, en francais.
- `scripts/prerender.mjs` : ecrit `dist/<page>/index.html`, `dist/404.html` et `dist/sitemap.xml`. Le build echoue si une page n'a pas de `h1`.
- `src/i18n/` : six langues (fr, en, es, de, it, pt) sur les memes adresses. La langue vient du choix enregistre (`portfolio-lang`), sinon du navigateur, sinon l'anglais. Les pages sont pre-rendues en francais ; un petit script apres `#root` vide le HTML si le visiteur lit une autre langue, et l'application le rend alors elle-meme.
- Fiches reprises du site du studio (jeux, applications recentes, realite virtuelle) : `npm run sync:fiches` lit le `dist/` du depot voisin `../Studio-Alexandre-Perez` (ou `STUDIO_DIR`) et ecrit `src/fiches/` et `public/atelier/`. Ne rien y modifier a la main : on change la fiche dans le depot du studio, on y relance `python3 build.py`, puis la commande ici. `src/pages/Fiche.tsx` affiche ces pages et y ajoute "Ce que j'ai construit" ; `src/data/fiches.ts` les liste avec leurs techniques, `src/i18n/locales/fiches-*.ts` porte les textes propres au portfolio. `src/components/Feuillets.tsx` presente les cinq applications hors realite virtuelle sur l'accueil et la page Projets.
- A l'inverse, le studio reprend `caseMedia` et `public/cases/` : ne pas y ajouter une application qui a sa fiche dans `src/fiches/`.
- `src/data/structure.ts` : projets, etudes de cas, captures et liens. `src/data/cv.ts` : parcours et contact.

## Regles du code

- La solution la plus simple qui fonctionne. Pas d'abstraction pour un seul usage.
- Aucune difference entre le rendu serveur et le premier rendu client : pas de `window`, `localStorage` ou `matchMedia` pendant le rendu. Pour la preference de mouvement, utiliser `useReducedAfterMount()` (`src/components/motion.tsx`), pas `useReducedMotion()` de framer-motion.
- Le contenu est visible sans JavaScript. Les entrees se font en CSS (`motion.css`) : `.rise` et `SplitText onLoad` pour le haut de page, `Reveal` et `SplitText` au defilement (`animation-timeline`). Jamais d'`initial={{ opacity: 0 }}` sur du contenu.
- Toute nouvelle page publique s'ajoute dans `publicPaths` et `pageMeta()`, avec un `h1`.
- Tout texte affiche passe par les six dictionnaires (`src/i18n/locales/*.ts`) et le type `Dictionary`.
- Textes : pas de tirets cadratins, de points medians, de guillemets typographiques dans le code, de fleches tapees, de surtitres en capitales ni de numeros decoratifs (01, 02). Un libelle reste en casse normale et seulement s'il apporte une information.
- Ne rien inventer sur les projets : un statut (prototype, en conception, prevu) reste celui du produit.

## Verifier

```bash
cd new && npm ci && npm run build
```

- `npx tsc -b` et `npx eslint .` sans erreur.
- `dist/` : chaque page a son `h1`, son titre et son adresse canonique ; `sitemap.xml` est du XML ; une adresse inconnue rend `404.html`.
- Dans un navigateur, a 1440, 768 et 375 px : pas d'erreur d'hydratation dans la console, en francais et dans une autre langue.

## Git

- Une branche par sujet, une pull request vers `main`, pas de fusion sans l'accord d'Alexandre.
- Messages `type(scope): resume` en francais. Le corps dit pourquoi et ce qui change, puis les verifications faites et la liste des fichiers.
- Aucune ligne `Co-Authored-By` ni mention d'outil d'IA dans les commits, les branches ou les pull requests. Pas de force push.
