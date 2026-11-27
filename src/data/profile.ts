// Informations personnelles affichées sur le portfolio.
// Les champs vides (LinkedIn, e-mail, téléphone) n'apparaissent pas sur le site.

export const profile = {
  name: "David AGBECI",
  initials: "DA",
  photo: "/images/david.webp",
  eyebrow: "Web · IA · Cybersécurité · Trading · Embarqué",
  headline: ["Développeur", "Full-Stack"],
  role: "Étudiant développeur à Epitech Bénin",
  intro:
    "Je conçois et développe des applications web, des outils d'IA, des plateformes de trading algorithmique et des interfaces embarquées, avec un vrai goût pour la sécurité, de l'idée jusqu'à la mise en ligne.",
  availability: { label: "Ouvert aux", value: "Opportunités" },
  location: "Cotonou, Bénin",
  github: "https://github.com/AGBECIDavid",
  linkedin: "https://www.linkedin.com/in/agbeci-david-22959a353",
  whatsapp: {
    display: "+229 01 97 31 87 26",
    /** Numéro au format international, sans + ni espaces (utilisé dans le lien wa.me). */
    number: "2290197318726",
    message: "Bonjour David, j'ai vu ton portfolio et j'aimerais échanger avec toi.",
  },
  email: "",
  phone: "",
  education: [
    { title: "Programme Grande École (PGE)", school: "Epitech Bénin", period: "En cours", icon: "school" },
    { title: "Stage développeur web", school: "Wall Africa · refonte du site web", period: "2025", icon: "code" },
  ],
};

export const whatsappLink = `https://wa.me/${profile.whatsapp.number}?text=${encodeURIComponent(profile.whatsapp.message)}`;
