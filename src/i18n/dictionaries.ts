// Textes de l'interface, en français (source) et en anglais.
// Pour modifier un texte du site : le changer dans les deux langues.

import type { Locale } from "./config";

const fr = {
  meta: {
    title: "David AGBECI — Portfolio",
    description:
      "Portfolio de David AGBECI, étudiant développeur à Epitech Bénin : applications web, IA, cybersécurité, trading algorithmique et embarqué.",
  },
  nav: {
    projects: "Projets",
    skills: "Compétences",
    journey: "Parcours",
    contact: "Contact",
    talk: "Parlons-en",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    language: "Changer de langue",
  },
  hero: {
    eyebrow: "Web · IA · Cybersécurité · Trading · Embarqué",
    headline: ["Développeur", "Full-Stack"],
    intro:
      "Je conçois et développe des applications web, des outils d'IA, des plateformes de trading algorithmique et des interfaces embarquées, avec un vrai goût pour la sécurité, de l'idée jusqu'à la mise en ligne.",
    typingLabel: "Ce que je fais :",
    typing: ["Applications web", "Agents IA", "Cybersécurité", "Trading algorithmique", "Interfaces embarquées"],
    cta: "Voir mes projets",
    github: "Mon GitHub",
    availabilityLabel: "Ouvert aux",
    availabilityValue: "Opportunités",
    location: "Cotonou, Bénin",
  },
  stats: {
    projects: "Projets réalisés",
    technologies: "Technologies utilisées",
    domains: "Domaines explorés",
    team: "Projets en équipe",
  },
  featured: { title: "Projets phares", all: "Explorer tous les projets", allShort: "Tout voir" },
  skills: {
    title: "Compétences clés",
    items: [
      { icon: "code", title: "Développement web", text: "Applications complètes en React, Next.js et Node.js, de l'interface à l'API." },
      { icon: "server", title: "Back-end & API", text: "FastAPI, Express, PostgreSQL, MongoDB : authentification, workflows, temps réel." },
      { icon: "brain", title: "IA & agents", text: "Agents LLM, RAG local, diagnostic par vision, assistant vocal en temps réel." },
      { icon: "chart", title: "Trading algorithmique", text: "Stratégies backtestées et pilotage de MetaTrader 5, limites de risque inscrites dans le code." },
      { icon: "chip", title: "Embarqué & IHM", text: "Interfaces Qt / QML pour navettes électriques, Raspberry Pi et ESP32." },
      { icon: "shield", title: "Cybersécurité", text: "Cryptographie recodée à la main, audit Red Team Active Directory, correction de failles en C." },
      { icon: "terminal", title: "Systèmes & C / C++", text: "Shell UNIX, assembleur, moniteur système, plateforme de jeux à bibliothèques dynamiques." },
      { icon: "cube", title: "Jeux & 3D", text: "Jeux web éducatifs, globe 3D avec Three.js, éditeur de terrain isométrique." },
    ],
  },
  tools: { title: "Outils & technologies", project: "projet", projects: "projets" },
  education: {
    title: "Formation & expérience",
    items: [
      { icon: "school", title: "Programme Grande École (PGE)", school: "Epitech Bénin", period: "En cours" },
      { icon: "code", title: "Stage développeur web", school: "Wall Africa · refonte du site web", period: "2025" },
    ],
  },
  process: {
    title: "Ma méthode de travail",
    steps: [
      { icon: "search", title: "Comprendre", text: "Cerner le besoin, les utilisateurs et les contraintes." },
      { icon: "target", title: "Définir", text: "Fixer le périmètre, l'architecture et les priorités." },
      { icon: "pen", title: "Concevoir", text: "Maquetter l'interface et les modèles de données." },
      { icon: "brackets", title: "Développer", text: "Coder par petites étapes, testées et relues." },
      { icon: "rocket", title: "Livrer", text: "Déployer, mesurer et améliorer en continu." },
    ],
  },
  contact: {
    title: "Créons quelque chose d'extraordinaire",
    text: "Un projet, un stage, une collaboration ? Je suis ouvert aux opportunités, n'hésite pas à me contacter.",
    whatsapp: "Écrire sur WhatsApp",
    whatsappAria: "Me contacter sur WhatsApp",
    whatsappMessage: "Bonjour David, j'ai vu ton portfolio et j'aimerais échanger avec toi.",
  },
  footer: { rights: "Tous droits réservés.", follow: "Me suivre" },
  projectsPage: {
    title: "Projets",
    intro: (n: number) =>
      `${n} projets, des applications web aux plateformes de trading en passant par l'embarqué et la cybersécurité. Clique sur un projet pour voir sa description et les technologies utilisées.`,
    all: "Tous",
    filter: "Filtrer les projets",
  },
  categories: { personnel: "Personnel", groupe: "Groupe & communauté", hackathon: "Hackathon", ecole: "École" },
  project: {
    back: "Tous les projets",
    visit: "Voir le site",
    code: "Code source",
    privateCode: "Code source privé",
    description: "Description",
    features: "Fonctionnalités",
    technologies: "Technologies",
    domains: "Domaines",
    next: "Projet suivant",
    preview: "Aperçu de",
    screenshot: "capture",
  },
  notFound: { title: "Page introuvable", back: "Retour à l'accueil" },
};

export type Dictionary = typeof fr;

const en: Dictionary = {
  meta: {
    title: "David AGBECI — Portfolio",
    description:
      "Portfolio of David AGBECI, software engineering student at Epitech Benin: web apps, AI, cybersecurity, algorithmic trading and embedded systems.",
  },
  nav: {
    projects: "Projects",
    skills: "Skills",
    journey: "Background",
    contact: "Contact",
    talk: "Let's talk",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Switch language",
  },
  hero: {
    eyebrow: "Web · AI · Cybersecurity · Trading · Embedded",
    headline: ["Full-Stack", "Developer"],
    intro:
      "I design and build web apps, AI tools, algorithmic trading platforms and embedded interfaces, with a real taste for security, from the first idea to production.",
    typingLabel: "What I do:",
    typing: ["Web applications", "AI agents", "Cybersecurity", "Algorithmic trading", "Embedded interfaces"],
    cta: "View my work",
    github: "My GitHub",
    availabilityLabel: "Open to",
    availabilityValue: "Opportunities",
    location: "Cotonou, Benin",
  },
  stats: {
    projects: "Projects completed",
    technologies: "Technologies used",
    domains: "Fields explored",
    team: "Team projects",
  },
  featured: { title: "Featured work", all: "Explore all projects", allShort: "See all" },
  skills: {
    title: "Core skills",
    items: [
      { icon: "code", title: "Web development", text: "Full applications with React, Next.js and Node.js, from the interface to the API." },
      { icon: "server", title: "Back-end & APIs", text: "FastAPI, Express, PostgreSQL, MongoDB: authentication, workflows, real-time." },
      { icon: "brain", title: "AI & agents", text: "LLM agents, local RAG, vision-based diagnosis, real-time voice assistant." },
      { icon: "chart", title: "Algorithmic trading", text: "Backtested strategies and MetaTrader 5 automation, with risk limits written into the code." },
      { icon: "chip", title: "Embedded & HMI", text: "Qt / QML interfaces for electric shuttles, Raspberry Pi and ESP32." },
      { icon: "shield", title: "Cybersecurity", text: "Cryptography written from scratch, Active Directory Red Team audit, fixing C vulnerabilities." },
      { icon: "terminal", title: "Systems & C / C++", text: "UNIX shell, assembler, system monitor, gaming platform with dynamic libraries." },
      { icon: "cube", title: "Games & 3D", text: "Educational web games, 3D globe with Three.js, isometric terrain editor." },
    ],
  },
  tools: { title: "Tools & technologies", project: "project", projects: "projects" },
  education: {
    title: "Education & experience",
    items: [
      { icon: "school", title: "Master's-level programme (PGE)", school: "Epitech Benin", period: "Ongoing" },
      { icon: "code", title: "Web developer internship", school: "Wall Africa · website redesign", period: "2025" },
    ],
  },
  process: {
    title: "How I work",
    steps: [
      { icon: "search", title: "Understand", text: "Pin down the need, the users and the constraints." },
      { icon: "target", title: "Define", text: "Set the scope, the architecture and the priorities." },
      { icon: "pen", title: "Design", text: "Mock up the interface and the data models." },
      { icon: "brackets", title: "Build", text: "Code in small, tested and reviewed steps." },
      { icon: "rocket", title: "Ship", text: "Deploy, measure and keep improving." },
    ],
  },
  contact: {
    title: "Let's build something extraordinary",
    text: "A project, an internship, a collaboration? I'm open to opportunities, feel free to reach out.",
    whatsapp: "Message me on WhatsApp",
    whatsappAria: "Contact me on WhatsApp",
    whatsappMessage: "Hello David, I saw your portfolio and would like to get in touch.",
  },
  footer: { rights: "All rights reserved.", follow: "Follow me" },
  projectsPage: {
    title: "Projects",
    intro: (n: number) =>
      `${n} projects, from web apps to trading platforms, embedded systems and cybersecurity. Click a project to see its description and the technologies used.`,
    all: "All",
    filter: "Filter projects",
  },
  categories: { personnel: "Personal", groupe: "Team & community", hackathon: "Hackathon", ecole: "School" },
  project: {
    back: "All projects",
    visit: "Visit site",
    code: "Source code",
    privateCode: "Private source code",
    description: "Overview",
    features: "Features",
    technologies: "Technologies",
    domains: "Fields",
    next: "Next project",
    preview: "Preview of",
    screenshot: "screenshot",
  },
  notFound: { title: "Page not found", back: "Back to home" },
};

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}
