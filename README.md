# Portfolio — David AGBECI

Portfolio personnel en Next.js (App Router) + TypeScript + Tailwind CSS. Le site est entièrement statique : une page d'accueil et une page par projet.

## Développer

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de production
```

## Modifier le contenu

| Quoi | Où |
|---|---|
| Nom, titre du hero, intro, disponibilité, formation, liens (GitHub, LinkedIn, e-mail, téléphone) | `src/data/profile.ts` |
| Photo | `public/images/david.webp` (fond détouré) |
| Projets (description, fonctionnalités, technologies, liens, images) | `src/data/projects.ts` |
| Captures des projets | `public/images/projects/<slug>-1.webp`, `-2.webp` |
| Couleurs, effet métallique | `src/app/globals.css` |

Ajouter un projet = ajouter un objet dans le tableau `projects` et sa capture dans `public/images/projects/`. Sa page `/projets/<slug>` est générée automatiquement, et la section « Compétences » se recalcule à partir des technologies.

Un projet sans `repo` affiche « Code source privé » : c'est le cas des dépôts privés.

## Déployer sur Vercel

Sur vercel.com : **Add New → Project → Import** le dépôt `portfolio`. Vercel détecte Next.js ; aucun réglage n'est nécessaire.
