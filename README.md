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
| Nom, rôle, intro, liens (GitHub, LinkedIn, e-mail) | `src/data/profile.ts` |
| Projets (description, fonctionnalités, technologies, liens) | `src/data/projects.ts` |
| Couleurs | variables CSS dans `src/app/globals.css` |

Ajouter un projet = ajouter un objet dans le tableau `projects`. Sa page `/projets/<slug>` est générée automatiquement, et la section « Compétences » se recalcule à partir des technologies.

Un projet sans `repo` affiche « Code source privé » : c'est le cas des dépôts privés.

## Déployer sur Vercel

Sur vercel.com : **Add New → Project → Import** le dépôt `portfolio`. Vercel détecte Next.js ; aucun réglage n'est nécessaire.
