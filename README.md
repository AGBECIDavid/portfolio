# Portfolio — David AGBECI

Portfolio personnel en Next.js (App Router) + TypeScript + Tailwind CSS. Le site est entièrement statique : une page d'accueil et une page par projet.

## Développer

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de production
```

## Modifier le contenu

Le site existe en français (`/fr`) et en anglais (`/en`). Le bouton FR | EN garde la page en cours ; la première visite choisit la langue du navigateur.

| Quoi | Où |
|---|---|
| Liens et coordonnées (GitHub, LinkedIn, WhatsApp, e-mail, téléphone) | `src/data/profile.ts` |
| Textes de l'interface dans les deux langues (titre du hero, présentation, compétences, parcours, méthode, boutons…) | `src/i18n/dictionaries.ts` |
| Projets en français (source) : description, fonctionnalités, technologies, liens, images | `src/data/projects.ts` |
| Traduction anglaise des projets, des domaines et des contextes | `src/data/projects.en.ts` |
| Photo | `public/images/david.webp` (fond détouré) |
| Captures des projets | `public/images/projects/<slug>-1.webp`, `-2.webp` |
| Couleurs, effet métallique | `src/app/globals.css` |

Ajouter un projet = ajouter un objet dans `projects` (français), sa traduction dans `projectsEn` (anglais) et sa capture dans `public/images/projects/`. Sans traduction, la fiche anglaise affiche le texte français. Les pages `/fr/projets/<slug>` et `/en/projets/<slug>` sont générées automatiquement.

Un projet sans `repo` affiche « Code source privé » : c'est le cas des dépôts privés.

## Déployer sur Vercel

Sur vercel.com : **Add New → Project → Import** le dépôt `portfolio`. Vercel détecte Next.js ; aucun réglage n'est nécessaire.
