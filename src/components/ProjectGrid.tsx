"use client";

import { useMemo, useState } from "react";
import { categoryLabels, type Category, type Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

type Filter = "tous" | Category;

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("tous");

  const filters = useMemo(() => {
    const present = new Set(projects.map((p) => p.category));
    return [
      { id: "tous" as Filter, label: "Tous", count: projects.length },
      ...(Object.keys(categoryLabels) as Category[])
        .filter((c) => present.has(c))
        .map((c) => ({ id: c as Filter, label: categoryLabels[c], count: projects.filter((p) => p.category === c).length })),
    ];
  }, [projects]);

  const visible = filter === "tous" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filtrer les projets">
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
          <ProjectCard key={p.slug} project={p} priority={i < 3} />
        ))}
      </div>
    </>
  );
}
