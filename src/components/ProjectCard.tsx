import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { href, type Locale } from "@/i18n/config";
import { Icon } from "./Icon";

export function ProjectCard({
  project,
  lang,
  previewLabel,
  priority = false,
  revealDelay = 0,
}: {
  project: Project;
  lang: Locale;
  previewLabel: string;
  priority?: boolean;
  /** Décalage de l'apparition au scroll (ms), pour faire arriver les cartes l'une après l'autre. */
  revealDelay?: number;
}) {
  return (
    <div data-reveal style={{ "--d": `${revealDelay}ms` } as React.CSSProperties}>
      <Link
        href={href(lang, `/projets/${project.slug}`)}
        className="group relative isolate flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-2xl border border-line bg-bg-2 transition duration-300 ease-out hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.9)] focus-visible:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <Image
          src={project.images[0]}
          alt={`${previewLabel} ${project.title}`}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="-z-10 object-cover object-top opacity-70 transition duration-700 ease-out group-hover:scale-[1.05] group-hover:opacity-90 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/55 to-black/5" />
        <div className="flex items-end justify-between gap-4 p-5 sm:p-6">
          <div className="min-w-0">
            <h3 className="text-2xl font-semibold leading-tight text-white sm:text-[1.7rem]">{project.title}</h3>
            <p className="mt-2 text-[0.7rem] uppercase tracking-[0.18em] text-white/60">
              {project.domains.slice(0, 2).join(" · ")} · {project.year}
            </p>
          </div>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/40 text-white transition duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-black motion-reduce:group-hover:rotate-0">
            <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
          </span>
        </div>
      </Link>
    </div>
  );
}
