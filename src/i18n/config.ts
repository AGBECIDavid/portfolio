export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Construit un lien interne dans la langue donnée : href("en", "/projets") -> "/en/projets". */
export function href(lang: Locale, path = "") {
  return `/${lang}${path === "/" ? "" : path}`;
}
