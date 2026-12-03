"use client";

import { useMemo, useState } from "react";
import type { Category, Project } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { ProjectCard } from "./ProjectCard";

type Filter = "tous" | Category;

type Labels = { all: string; filter: string; preview: string; categories: Dictionary["categories"] };

export function ProjectGrid({ projects, lang, labels }: { projects: Project[]; lang: Locale; labels: Labels }) {
  const [filter, setFilter] = useState<Filter>("tous");

  const filters = useMemo(() => {
    const present = new Set(projects.map((p) => p.category));
    return [
      { id: "tous" as Filter, label: labels.all, count: projects.length },
      ...(Object.keys(labels.categories) as Category[])
        .filter((c) => present.has(c))
        .map((c) => ({ id: c as Filter, label: labels.categories[c], count: projects.filter((p) => p.category === c).length })),
    ];
  }, [projects, labels]);

  const visible = filter === "tous" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label={labels.filter}>
        {filters.map((f) => (
          <button
            key={f.id}
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.14em] transition ${
              filter === f.id ? "btn-silver font-semibold" : "border border-line text-muted hover:text-fg"
            }`}
          >
            {f.label} <span className="opacity-60">{f.count}</span>
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:gap-5">
        {visible.map((p, i) => (
          <ProjectCard key={p.slug} project={p} lang={lang} previewLabel={labels.preview} priority={i < 3} revealDelay={(i % 3) * 90} />
        ))}
      </div>
    </>
  );
}
