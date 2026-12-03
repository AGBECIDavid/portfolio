import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjects } from "@/data/localize";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { ProjectGrid } from "@/components/ProjectGrid";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang);
  return {
    title: d.projectsPage.title,
    description: d.projectsPage.intro(getProjects(lang).length),
    alternates: { canonical: `/${lang}/projets`, languages: { fr: "/fr/projets", en: "/en/projets" } },
  };
}

export default async function ProjectsPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const projects = getProjects(lang);
  const sorted = [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.year - a.year);

  return (
    <div className="wrap pb-24 pt-14 sm:pt-20">
      <p className="eyebrow intro">Portfolio</p>
      <h1 className="metal metal-sheen intro mt-3 font-display text-[min(16vw,9rem)] uppercase leading-[0.9]" style={{ "--d": "90ms" } as React.CSSProperties}>{d.projectsPage.title}</h1>
      <p className="intro mb-10 mt-5 max-w-2xl text-muted" style={{ "--d": "180ms" } as React.CSSProperties}>{d.projectsPage.intro(projects.length)}</p>
      <ProjectGrid
        projects={sorted}
        lang={lang}
        labels={{ all: d.projectsPage.all, filter: d.projectsPage.filter, preview: d.project.preview, categories: d.categories }}
      />
    </div>
  );
}
