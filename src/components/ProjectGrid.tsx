"use client";

import { useMemo, useState } from "react";
import { categoryLabels, type Category, type Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

type Filter = "tous" | Category;

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("tous");

  // N'affiche que les catégories qui contiennent au moins un projet.
  const filters = useMemo(() => {
    const present = new Set(projects.map((p) => p.category));
    return [
      { id: "tous" as Filter, label: "Tous", count: projects.length },
      ...(Object.keys(categoryLabels) as Category[])
        .filter((c) => present.has(c))
        .map((c) => ({
          id: c as Filter,
          label: categoryLabels[c],
          count: projects.filter((p) => p.category === c).length,
        })),
    ];
  }, [projects]);

  const visible = filter === "tous" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Filtrer les projets">
        {filters.map((f) => (
          <button
            key={f.id}
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
              filter === f.id
                ? "border-accent bg-accent-soft text-accent"
                : "border-border text-muted hover:text-fg"
            }`}
          >
            {f.label} <span className="opacity-60">{f.count}</span>
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </>
  );
}
