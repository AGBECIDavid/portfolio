import Link from "next/link";
import { categoryLabels, type Project } from "@/data/projects";
import { Tag } from "./Tag";

export function ProjectCard({ project }: { project: Project }) {
  const shown = project.stack.slice(0, 4);
  const more = project.stack.length - shown.length;
  return (
    <Link
      href={`/projets/${project.slug}`}
      className="group flex flex-col rounded-xl border border-border bg-card p-5 transition hover:border-accent"
    >
      <div className="mb-2 flex items-center justify-between gap-2 text-xs text-muted">
        <span>{categoryLabels[project.category]}</span>
        <span>{project.year}</span>
      </div>
      <h3 className="text-lg font-semibold group-hover:text-accent">{project.title}</h3>
      <p className="mt-1.5 flex-1 text-sm text-muted">{project.tagline}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {shown.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
        {more > 0 && <Tag>+{more}</Tag>}
      </div>
    </Link>
  );
}
