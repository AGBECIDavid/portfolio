// Informations personnelles (identiques dans les deux langues).
// Les textes traduits (titre, présentation, parcours…) sont dans src/i18n/dictionaries.ts.
// Les champs vides (e-mail, téléphone) n'apparaissent pas sur le site.

export const profile = {
  name: "David AGBECI",
  initials: "DA",
  photo: "/images/david.webp",
  github: "https://github.com/AGBECIDavid",
  linkedin: "https://www.linkedin.com/in/agbeci-david-22959a353",
  whatsapp: {
    display: "+229 01 97 31 87 26",
    /** Numéro au format international, sans + ni espaces (utilisé dans le lien wa.me). */
    number: "2290197318726",
  },
  email: "",
  phone: "",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${profile.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
