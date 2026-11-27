// Source unique des projets du portfolio.
// Pour ajouter un projet : copier un bloc, changer le `slug` (unique, utilisé dans l'URL)
// et remplir les champs. La page /projets/<slug> est générée automatiquement.

export type Category = "personnel" | "groupe" | "hackathon" | "ecole";

export type Project = {
  slug: string;
  title: string;
  /** Captures dans /public/images/projects. La première sert de couverture. */
  images: string[];
  /** Une phrase, affichée sur la carte. */
  tagline: string;
  /** Paragraphes de la page détail. */
  description: string[];
  features: string[];
  stack: string[];
  /** Domaines : Web, IA, Trading, Embarqué, Jeu… (servent aux filtres). */
  domains: string[];
  category: Category;
  year: number;
  /** Lien GitHub. Omis si le dépôt est privé. */
  repo?: string;
  /** Site en ligne, s'il existe. */
  demo?: string;
  /** Contexte : seul, en équipe, pour qui… */
  context?: string;
  featured?: boolean;
};

export const categoryLabels: Record<Category, string> = {
  personnel: "Personnel",
  groupe: "Groupe & communauté",
  hackathon: "Hackathon",
  ecole: "École",
};

export const projects: Project[] = [
  {
    slug: "paraphe",
    images: ["/images/projects/paraphe-1.webp", "/images/projects/paraphe-2.webp"],
    title: "Paraphe",
    tagline:
      "Signature de documents à distance à deux, avec verrou définitif et PDF scellé vérifiable.",
    description: [
      "Paraphe est une plateforme web mobile-first, en français, qui permet à deux personnes de remplir et signer un document à distance : chacune remplit sa partie, puis un verrou définitif empêche toute modification après validation.",
      "Le document final est un PDF scellé : empreinte SHA-256, QR code de vérification et certificat de signature. N'importe qui peut ensuite vérifier qu'un PDF n'a pas été altéré. Le premier modèle est le reçu de paiement de loyer (Bénin, montants en FCFA).",
    ],
    features: [
      "Lien de partage : le bailleur invite le locataire, qui remplit sa partie sur mobile",
      "Signature manuscrite à l'écran, le bailleur signe en dernier",
      "Verrou définitif après validation des deux parties",
      "PDF généré côté serveur avec empreinte SHA-256, QR code et certificat de signature",
      "Page de vérification publique d'un document scellé",
      "Tableau de bord des documents",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "pdf-lib",
      "Tailwind CSS",
      "Zod",
      "Vitest",
      "Vercel",
    ],
    domains: ["Web", "Sécurité"],
    category: "personnel",
    year: 2026,
    demo: "https://paraphe-two.vercel.app",
    featured: true,
  },
  {
    slug: "forex-masterclass",
    images: ["/images/projects/forex-masterclass-1.webp"],
    title: "Forex Masterclass Platform",
    tagline:
      "Plateforme de trading à agents autonomes sur MetaTrader 5, avec limites de risque codées en dur.",
    description: [
      "Une plateforme où chaque agent autonome applique une stratégie testée sur un compte MetaTrader 5 (Forex et or), sous des limites de risque inscrites dans le code, avec un journal automatique et un challenge de capital à suivre.",
      "Le principe est « démo d'abord » : le passage en réel reste bloqué tant que la stratégie n'est pas qualifiée par le code. Toutes les minutes, un workflow Temporal lit le marché, décide avec exactement le même code que le backtest, et passe les ordres avec un stop obligatoire.",
    ],
    features: [
      "Un agent par compte MT5 et par symbole (XAU/USD, EUR/USD, GBP/USD)",
      "Trois stratégies, dont la cassure de la fourchette asiatique à l'ouverture de Londres sur l'or",
      "Orchestration par workflows Temporal",
      "Agents d'analyse s'appuyant sur un LLM (Claude)",
      "Schémas partagés TypeScript ↔ Python (Zod / Pydantic générés depuis JSON Schema)",
      "Journal de trading automatique et suivi d'un challenge de capital",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Temporal",
      "Pydantic",
      "TypeScript",
      "Zod",
      "Redis",
      "MetaTrader 5",
      "Claude API",
      "GitHub Actions",
    ],
    domains: ["Trading", "IA", "Backend"],
    category: "personnel",
    year: 2026,
    featured: true,
  },
  {
    slug: "mecatrack",
    images: ["/images/projects/mecatrack-1.webp"],
    title: "MecaTrack",
    tagline:
      "Gestion des actifs industriels : pannes documentées par photo, diagnostic IA et suivi des pièces.",
    description: [
      "Projet réalisé lors du hackathon SIAI. Dans l'industrie (agro-industrie, cimenterie, textile…), les pannes sont souvent mal documentées, les demandes de pièces détachées opaques et l'historique des interventions perdu.",
      "MecaTrack impose des preuves visuelles à chaque déclaration de panne, propose un diagnostic IA par vision sur la photo (type de défaut, gravité, pièce suggérée) et trace chaque demande de pièce dans un workflow à étapes strictes, avec notifications à chaque étape.",
    ],
    features: [
      "Déclaration de panne avec jusqu'à 5 photos multi-angles obligatoires",
      "Diagnostic visuel par IA (API Claude vision), avec mode démo hors ligne",
      "Workflow des demandes de pièces : Soumis → … → Clôture, entièrement tracé",
      "Trois rôles : administrateur, manager, technicien",
      "Notifications ciblées et historique pannes / maintenance par équipement",
      "Application PWA installable, pensée pour le terrain",
    ],
    stack: [
      "React",
      "Vite",
      "PWA",
      "Tailwind CSS",
      "Recharts",
      "Node.js",
      "Express",
      "PostgreSQL",
      "JWT",
      "Multer",
      "Claude API",
    ],
    domains: ["Web", "IA", "Industrie"],
    category: "hackathon",
    year: 2026,
    context: "Hackathon SIAI",
    featured: true,
  },
  {
    slug: "besh-platform",
    images: ["/images/projects/besh-platform-1.webp"],
    title: "BESH Platform",
    tagline:
      "Plateforme logicielle unifiée pour l'exploitation de navettes et bus électriques au Bénin.",
    description: [
      "BESH (Benin Electric Shuttle Hub) est une architecture modulaire pour exploiter une flotte de navettes électriques : surveillance des véhicules en temps réel, gestion des passagers et des trajets, diagnostics technicien et fonctionnement hors ligne par défaut.",
      "Le monorepo sépare les interfaces (tableau de bord conducteur, application passager, dashboard gestionnaire de flotte), les services métier indépendants et une passerelle matérielle ESP32 / Raspberry Pi qui remonte les données des capteurs.",
    ],
    features: [
      "Tableau de bord conducteur sur tablette",
      "Application mobile passager et dashboard gestionnaire de flotte",
      "Services : diagnostic, cartographie, planification de trajets, assistant audio, assistant IA",
      "Moteur offline-first avec base SQLite embarquée (sql.js)",
      "Télémétrie temps réel par WebSocket et simulateur de véhicule",
      "Passerelle capteurs ESP32 / Raspberry Pi",
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "WebSocket",
      "sql.js",
      "ESP32",
      "Raspberry Pi",
    ],
    domains: ["Mobilité", "Embarqué", "Web"],
    category: "personnel",
    year: 2026,
    featured: true,
  },
  {
    slug: "foodguessr",
    images: ["/images/projects/foodguessr-1.webp"],
    title: "FoodGuessr",
    tagline:
      "Jeu web : devine le pays d'origine d'un plat et place ton marqueur sur un globe 3D.",
    description: [
      "Un jeu de géographie culinaire : une photo de plat s'affiche, le joueur place un marqueur sur un globe 3D interactif ou une carte 2D, et le score dépend de la distance au vrai pays d'origine (formule de Haversine).",
      "Le backend Express expose l'API de partie (création, rounds, réponses, score) et s'appuie sur MongoDB ; un script de seed alimente la base avec 101 plats et leurs photos via l'API Unsplash.",
    ],
    features: [
      "Globe 3D interactif (React Three Fiber) et carte 2D (Leaflet)",
      "Modes Monde et Afrique",
      "Score calculé à la distance (Haversine)",
      "API REST sécurisée : validation Zod, rate limiting, Helmet",
      "Seed de 101 plats avec photos Unsplash",
    ],
    stack: [
      "React",
      "Vite",
      "Three.js",
      "React Three Fiber",
      "Leaflet",
      "Zustand",
      "Framer Motion",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Zod",
    ],
    domains: ["Jeu", "Web", "3D"],
    category: "personnel",
    year: 2026,
    featured: true,
  },
  {
    slug: "immofamille",
    images: ["/images/projects/immofamille-1.webp"],
    title: "ImmoFamille",
    tagline:
      "Gérer les biens immobiliers d'une famille : carte, photos, documents légaux et export PDF.",
    description: [
      "Une application web (PWA) pour centraliser les biens immobiliers d'une famille : terrains, maisons, bâtiments, entreprises. Chaque bien a sa position sur la carte, ses photos et ses documents légaux, et peut être exporté en PDF.",
      "Les données sont partagées entre 5 membres au maximum. L'accès se fait sur demande : l'administrateur accepte, un code à 6 chiffres est envoyé automatiquement par e-mail, puis le membre crée son mot de passe.",
    ],
    features: [
      "Carte des biens (Leaflet)",
      "Photos et documents légaux stockés par bien",
      "Export PDF d'une fiche",
      "Gestion des accès : demande, validation par l'admin, code par e-mail",
      "Notifications push et mode hors ligne (service worker)",
      "Installable sur téléphone (PWA)",
    ],
    stack: [
      "JavaScript",
      "HTML",
      "CSS",
      "PWA",
      "Supabase",
      "Leaflet",
      "jsPDF",
      "Resend",
    ],
    domains: ["Web", "Immobilier"],
    category: "personnel",
    year: 2026,
    repo: "https://github.com/AGBECIDavid/immo-app-famille",
    demo: "https://agbecidavid.github.io/immo-app-famille/",
    featured: true,
  },
  {
    slug: "agent-trading-v2",
    images: ["/images/projects/agent-trading-v2-1.webp"],
    title: "Agent Trading v2",
    tagline:
      "Plateforme de trading algorithmique multi-agents, exécution via un bridge MetaTrader 5.",
    description: [
      "Deuxième version d'une plateforme de trading algorithmique multi-agents, centrée sur une stratégie sur l'indice V75. Un backend FastAPI orchestre les agents et persiste les données dans PostgreSQL, tandis qu'un bridge séparé, hébergé sur Windows, exécute les ordres via MetaTrader 5.",
      "Le projet suit une méthodologie stricte par petits paliers revus : spécifications versionnées, livraison avec tests, revue, validation explicite, puis commit et vérification CI.",
    ],
    features: [
      "Backend FastAPI : API, orchestration et planification (APScheduler)",
      "Bridge MT5 FastAPI authentifié par jeton",
      "Persistance PostgreSQL avec SQLAlchemy et migrations Alembic",
      "Environnement de dev avec Docker Compose",
      "Tests (pytest) et lint (ruff) en CI",
    ],
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Docker",
      "MetaTrader 5",
      "pytest",
    ],
    domains: ["Trading", "Backend"],
    category: "personnel",
    year: 2026,
  },
  {
    slug: "epitech-tracker",
    images: ["/images/projects/epitech-tracker-1.webp"],
    title: "Epitech Academic Tracker",
    tagline:
      "Suivi personnel du cursus Epitech : roadblocks, modules, projets, crédits et progression.",
    description: [
      "Une application pour suivre son cursus Epitech selon la hiérarchie Année → Roadblock → Module → Projet → Crédits → Validation, avec les dates et la progression.",
      "Le code est organisé en trois couches à sens unique (données → logique → interface), la logique métier (calculs de crédits, validation, dates) est couverte par des tests, et l'application est empaquetée pour Android avec Capacitor.",
    ],
    features: [
      "Suivi des roadblocks, modules, projets et crédits",
      "Calcul automatique de la progression et de la validation",
      "Données locales avec import / export",
      "Application Android via Capacitor",
      "TypeScript strict et tests du domaine (Vitest)",
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "Capacitor",
      "Vitest",
    ],
    domains: ["Web", "Mobile"],
    category: "personnel",
    year: 2026,
    repo: "https://github.com/AGBECIDavid/maquette/tree/main/epitech-tracker",
  },
  {
    slug: "agoojiye-hmi",
    images: ["/images/projects/agoojiye-hmi-1.webp", "/images/projects/agoojiye-hmi-2.webp"],
    title: "AGOOJIYE HMI",
    tagline:
      "Interface embarquée de la navette électrique AGOOJIYE, en Qt 6 / QML, sans GPU.",
    description: [
      "L'interface homme-machine de la navette électrique AGOOJIYE. Tout est dessiné en Canvas 2D et en dégradés, sans dépendance à un GPU, pour que le rendu soit identique sur une cible embarquée en rendu logiciel.",
      "Le projet part de maquettes réalisées en HTML, puis les implémente en QML. Il est livré avec une documentation complète (architecture, exécution, cible matérielle) et un guide pour brancher le vrai véhicule.",
    ],
    features: [
      "Rendu 100 % logiciel (Canvas 2D), adapté à l'embarqué",
      "Script de lancement qui configure, construit et exécute",
      "Documentation technique et guide d'intégration backend véhicule",
    ],
    stack: ["Qt 6", "QML", "C++", "CMake"],
    domains: ["Embarqué", "Mobilité", "UI"],
    category: "personnel",
    year: 2026,
    repo: "https://github.com/AGBECIDavid/maquette/tree/main/agoojiye-hmi",
  },
  {
    slug: "navette-dashboard",
    images: ["/images/projects/navette-dashboard-1.webp"],
    title: "Navette Dashboard",
    tagline:
      "Tableau de bord de conduite pour une navette électrique 8 places, sur Raspberry Pi 4.",
    description: [
      "Interface de conduite pour une navette électrique 8 places, destinée à un Raspberry Pi 4 équipé d'un écran 10 pouces en 1280×800. Le périmètre est le frontend seul : vitesse, accélération, inertie et décélération en roue libre sont simulées.",
      "Les choix techniques sont justifiés jusque dans le détail, par exemple les chiffres tabulaires pour que l'affichage de la vitesse ne saute pas latéralement à chaque rafraîchissement.",
    ],
    features: [
      "Compteur de vitesse animé avec inertie réaliste",
      "Optimisé pour écran 10\" 1280×800 sur Raspberry Pi 4",
      "Conventions de code et règles de contribution documentées",
      "Vidéo de démonstration",
    ],
    stack: ["Qt 6", "QML", "C++", "CMake", "Ninja", "Raspberry Pi"],
    domains: ["Embarqué", "Mobilité", "UI"],
    category: "personnel",
    year: 2026,
    repo: "https://github.com/AGBECIDavid/challange_frontend",
  },
  {
    slug: "darkroom",
    images: ["/images/projects/darkroom-1.webp"],
    title: "DarkRoom",
    tagline:
      "Conversation vocale en temps réel avec un assistant IA, via WebRTC et OpenAI Realtime.",
    description: [
      "DarkRoom permet de converser à la voix, en temps réel, avec un assistant IA. Un backend Python protège les clés API et gère la session WebRTC, tandis que le frontend Next.js affiche la transcription et une visualisation de la parole.",
      "Le projet comprend aussi un module de détection de présence par vision (YOLO / OpenCV) relié au reste du système par Kafka et un bridge WebSocket.",
    ],
    features: [
      "Conversation vocale temps réel (OpenAI Realtime + WebRTC)",
      "Transcription et visualisation de la parole",
      "Détection de présence par caméra (YOLO, OpenCV)",
      "Bus d'événements Kafka et bridge WebSocket",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Python",
      "Flask",
      "WebRTC",
      "OpenAI API",
      "Kafka",
      "YOLO",
      "OpenCV",
    ],
    domains: ["IA", "Web", "Temps réel"],
    category: "groupe",
    year: 2025,
    context: "EPITECH Bénin AI Community",
    repo: "https://github.com/EPITECH-BENIN-AI-COMMUNITY/DarkRoom",
  },
  {
    slug: "demonhunter",
    images: ["/images/projects/demonhunter-1.webp"],
    title: "DemonHunter",
    tagline:
      "Outil de cybersécurité qui traque processus malveillants, connexions suspectes et fichiers douteux.",
    description: [
      "DemonHunter détecte ce qui ne devrait pas tourner sur une machine Linux : processus malveillants (reverse shells, cryptominers, outils offensifs), ports et connexions suspects, services et tâches cron inconnus, exécutables dans /tmp…",
      "Il s'utilise en ligne de commande ou via une interface web au style terminal sombre. Le mode « Hunt » produit un score de menace et des résultats par catégorie, le mode « Exorcise » propose les commandes de remédiation.",
    ],
    features: [
      "Détection de processus, réseau, services et fichiers suspects",
      "Score de menace global",
      "Mode remédiation avec commandes prêtes à l'emploi",
      "Rapport exportable",
      "CLI et interface web",
    ],
    stack: ["Python", "HTML", "CSS", "JavaScript", "Linux"],
    domains: ["Cybersécurité"],
    category: "groupe",
    year: 2026,
    repo: "https://github.com/rotimi-epitech/DemonHunter",
  },
  {
    slug: "freecine",
    images: ["/images/projects/freecine-1.webp"],
    title: "FreeCine",
    tagline:
      "Page de vente d'un abonnement qui regroupe plusieurs plateformes de streaming.",
    description: [
      "Nouvelle version de la page de vente de FreeCine, une offre qui donne accès à plusieurs plateformes de streaming (Netflix, Prime Video, Disney+, Canal+…) dans une seule application.",
      "La page enchaîne présentation de l'offre, plateformes incluses, aperçu de l'application, tarifs, compte à rebours, FAQ et bouton d'achat flottant.",
    ],
    features: [
      "Sections hero, fonctionnalités, tarifs, FAQ",
      "Compte à rebours de lancement",
      "Bouton d'appel à l'action flottant",
      "Composants accessibles (Radix UI / shadcn)",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Radix UI", "shadcn/ui"],
    domains: ["Web", "UI"],
    category: "groupe",
    year: 2025,
    context: "EPITECH Bénin AI Community",
    repo: "https://github.com/EPITECH-BENIN-AI-COMMUNITY/freecine-new-version",
  },
  {
    slug: "biolab-arcade",
    images: ["/images/projects/biolab-arcade-1.webp", "/images/projects/biolab-arcade-2.webp"],
    title: "BioLab Arcade",
    tagline:
      "Deux jeux éducatifs de biologie : un tower defense immunitaire et un quiz SVT Terminale D.",
    description: [
      "Immuno Defender est un tower defense où les globules blancs défendent les organes contre les agents pathogènes : 3 territoires, 5 vagues et un boss, des améliorations et un Immunodex.",
      "SVT Vrai ou Faux est un quiz de 96 affirmations sur 5 thèmes du programme de Terminale D, avec 5 niveaux, 7 modes de jeu, combos, vies, XP, badges et bilan par thème. Le tout sans aucune dépendance ni build.",
    ],
    features: [
      "Tower defense avec vagues, boss et améliorations",
      "Quiz : 96 questions, 5 niveaux, 7 modes",
      "Système de progression : XP, badges, combos",
      "Sauvegarde de la progression dans le navigateur",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Canvas"],
    domains: ["Jeu", "Éducation"],
    category: "personnel",
    year: 2026,
    repo: "https://github.com/AGBECIDavid/BioLab-Arcade",
  },
  {
    slug: "cashflow",
    images: ["/images/projects/cashflow-1.webp"],
    title: "Cashflow",
    tagline:
      "Application de gestion de finances personnelles : revenus, dépenses et graphiques.",
    description: [
      "Une application web full-stack et multi-utilisateur pour suivre ses revenus, ses dépenses et son cashflow, avec des graphiques d'évolution.",
      "Le backend expose une API REST Express avec authentification JWT et une base gérée par Prisma ; le frontend React affiche tableaux de bord et graphiques.",
    ],
    features: [
      "Inscription et connexion (JWT, mots de passe hachés)",
      "Saisie des transactions par catégorie",
      "Graphiques de revenus, dépenses et cashflow",
      "Validation des entrées côté serveur",
    ],
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Recharts",
      "Node.js",
      "Express",
      "Prisma",
      "SQLite",
      "JWT",
    ],
    domains: ["Web", "Finance"],
    category: "personnel",
    year: 2026,
    repo: "https://github.com/AGBECIDavid/my_finance_tracker",
  },
  {
    slug: "carnet-trading",
    images: ["/images/projects/carnet-trading-1.webp"],
    title: "Carnet de trading",
    tagline:
      "Journal de trading multi-utilisateurs avec niveaux de discipline, pas de gains.",
    description: [
      "Un journal de trading pour indices synthétiques, avec une landing page animée et un carnet privé synchronisé par compte.",
      "Le système de niveaux (Observateur → Gardien) récompense les bonnes habitudes (journal tenu, risque maîtrisé, règle des 2 pertes respectée) et jamais le montant gagné : aucun mécanisme addictif.",
    ],
    features: [
      "Landing animée avec mockup téléphone",
      "Authentification et données par compte (Supabase)",
      "XP et niveaux basés sur la discipline",
      "Site statique déployé sur Vercel",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Supabase", "Vercel"],
    domains: ["Web", "Trading"],
    category: "personnel",
    year: 2026,
  },
  {
    slug: "smc-strategy",
    images: ["/images/projects/smc-strategy-1.webp"],
    title: "SMC Strategy — Manuel",
    tagline:
      "Manuel web de la stratégie Smart Money Concepts : structure, order blocks, liquidité et risque.",
    description: [
      "Un manuel web d'une seule page qui documente une stratégie de trading Smart Money Concepts (cadre ICT) : lecture de la structure de marché via BOS et CHoCH, identification des order blocks et des zones de liquidité, règles d'entrée et gestion du risque.",
      "Chaque trade doit cocher l'ensemble des critères : flux de décision du grand vers le petit timeframe, ratio risque/rendement minimum de 1:3, risque maximal de 1 % par trade, et checklist finale.",
    ],
    features: [
      "5 chapitres : structure, order block, zone & liquidité, entrée & risque, checklist",
      "Tableau du flux de lecture par timeframe (Daily → M1)",
      "Animations d'apparition au scroll",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    domains: ["Trading", "Web"],
    category: "personnel",
    year: 2026,
    repo: "https://github.com/AGBECIDavid/strate",
  },
  {
    slug: "el-fuego",
    images: ["/images/projects/el-fuego-1.webp"],
    title: "El Fuego & Exoti'k",
    tagline: "Site vitrine d'un restaurant-bar à cocktails à Cotonou.",
    description: [
      "Site vitrine d'une seule page pour un restaurant et bar à cocktails de Cotonou : présentation, carte des plats et cocktails, ambiance et contact, avec animations au scroll.",
    ],
    features: ["Hero animé", "Présentation de la carte", "Design responsive"],
    stack: ["HTML", "CSS", "JavaScript"],
    domains: ["Web", "Site vitrine"],
    category: "personnel",
    year: 2026,
  },
  {
    slug: "times-restaurant",
    images: ["/images/projects/times-restaurant-1.webp"],
    title: "TIMES — Cafe Bar & Grill",
    tagline: "Site vitrine d'un café-bar-grill à Cotonou.",
    description: [
      "Site vitrine d'une seule page pour un café, bar et grill de Cotonou : présentation, menu, ambiance et informations pratiques.",
    ],
    features: ["Hero et sections animées", "Menu", "Design responsive"],
    stack: ["HTML", "CSS", "JavaScript"],
    domains: ["Web", "Site vitrine"],
    category: "personnel",
    year: 2026,
  },
  {
    slug: "wall-africa",
    images: ["/images/projects/wall-africa-1.webp"],
    title: "Wall Africa",
    tagline: "Site web d'une agence digitale : landing page, galerie et page « À propos ».",
    description: [
      "Pages web pour Wall Africa, une agence digitale : une landing page, une galerie d'images et une page « À propos » présentant l'histoire et les valeurs de l'agence.",
    ],
    features: ["Landing page", "Galerie d'images", "Page « À propos »"],
    stack: ["HTML", "CSS", "JavaScript"],
    domains: ["Web", "Site vitrine"],
    category: "personnel",
    year: 2025,
  },
  {
    slug: "ea-scalping-swing",
    images: ["/images/projects/ea-scalping-swing-1.webp"],
    title: "Expert Advisor Scalping & Swing",
    tagline: "Robot de trading MQL5 combinant scalping et swing, avec gestion du risque.",
    description: [
      "Mon premier robot de trading pour MetaTrader 5. Il détermine la tendance avec les EMA 50 et 200 en H4, ouvre des positions de scalping (Pin Bar + divergence RSI) ou de swing (cassure de structure + retracement de Fibonacci).",
      "Le volume est calculé selon le solde et l'ATR, le stop loss selon la volatilité, avec un maximum de 3 positions ouvertes et une coupure automatique des pertes.",
    ],
    features: [
      "Détection de tendance par EMA 50 / 200",
      "Signaux Pin Bar, divergence RSI, Fibonacci",
      "Taille de position selon l'ATR",
      "Limites : 3 positions max, coupure des pertes",
    ],
    stack: ["MQL5", "MetaTrader 5"],
    domains: ["Trading"],
    category: "personnel",
    year: 2025,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
