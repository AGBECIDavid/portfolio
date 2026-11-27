import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectGrid } from "@/components/ProjectGrid";

export const metadata: Metadata = {
  title: "Projets",
  description: "Tous mes projets : personnels, en équipe et en hackathon.",
};

export default function ProjectsPage() {
  const sorted = [...projects].sort(
    (a, b) => Number(!!b.featured) - Number(!!a.featured) || b.year - a.year,
  );
  return (
    <div className="wrap pb-24 pt-14 sm:pt-20">
      <p className="eyebrow">Portfolio</p>
      <h1 className="metal mt-3 font-display text-[min(16vw,9rem)] uppercase leading-[0.9]">Projets</h1>
      <p className="mb-10 mt-5 max-w-2xl text-muted">
        {projects.length} projets, des applications web aux plateformes de trading en passant par l&apos;embarqué. Clique
        sur un projet pour voir sa description et les technologies utilisées.
      </p>
      <ProjectGrid projects={sorted} />
    </div>
  );
}
