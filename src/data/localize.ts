import type { Locale } from "@/i18n/config";
import { projects, type Project } from "./projects";
import { contextsEn, domainsEn, projectsEn } from "./projects.en";

function toEnglish(p: Project): Project {
  const t = projectsEn[p.slug] ?? {};
  return {
    ...p,
    ...t,
    domains: p.domains.map((d) => domainsEn[d] ?? d),
    context: p.context ? (contextsEn[p.context] ?? p.context) : undefined,
  };
}

/** Les projets dans la langue demandée (le français est la source). */
export function getProjects(lang: Locale): Project[] {
  return lang === "en" ? projects.map(toEnglish) : projects;
}

export function getProject(slug: string, lang: Locale): Project | undefined {
  return getProjects(lang).find((p) => p.slug === slug);
}
