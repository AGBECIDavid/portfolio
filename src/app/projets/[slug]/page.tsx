import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryLabels, getProject, projects } from "@/data/projects";
import { Tag } from "@/components/Tag";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.title, description: project.tagline } : {};
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="py-12">
      <Link href="/#projets" className="text-sm text-muted hover:text-fg">
        ← Tous les projets
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
          <span>{categoryLabels[project.category]}</span>
          <span>·</span>
          <span>{project.year}</span>
          {project.context && (
            <>
              <span>·</span>
              <span>{project.context}</span>
            </>
          )}
        </div>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">{project.tagline}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white dark:text-black"
            >
              Voir le site ↗
            </a>
          )}
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:border-accent"
            >
              Code source ↗
            </a>
          ) : (
            <span className="rounded-lg border border-dashed border-border px-4 py-2 text-sm text-muted">
              Code source privé
            </span>
          )}
        </div>
      </header>

      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_260px]">
        <div className="space-y-10">
          <section>
            <h2 className="mb-3 text-xl font-semibold">Description</h2>
            <div className="space-y-4 leading-relaxed text-muted">
              {project.description.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>
          <section>
            <h2 className="mb-3 text-xl font-semibold">Fonctionnalités</h2>
            <ul className="list-disc space-y-2 pl-5 text-muted marker:text-accent">
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-8">
          <section>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
              Technologies
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </section>
          <section>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
              Domaines
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {project.domains.map((d) => (
                <Tag key={d}>{d}</Tag>
              ))}
            </div>
          </section>
        </aside>
      </div>

      <nav className="mt-16 border-t border-border pt-6">
        <Link href={`/projets/${next.slug}`} className="group text-sm text-muted">
          Projet suivant :{" "}
          <span className="font-medium text-fg group-hover:text-accent">{next.title} →</span>
        </Link>
      </nav>
    </article>
  );
}
