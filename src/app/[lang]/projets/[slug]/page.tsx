import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/data/localize";
import { href, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { ReadingProgress } from "@/components/ReadingProgress";
import { Icon } from "@/components/Icon";

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((lang) => getProjects(lang).map((p) => ({ lang, slug: p.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = isLocale(lang) ? getProject(slug, lang) : undefined;
  return project
    ? {
        title: project.title,
        description: project.tagline,
        openGraph: { images: [project.images[0]] },
        alternates: {
          canonical: `/${lang}/projets/${slug}`,
          languages: { fr: `/fr/projets/${slug}`, en: `/en/projets/${slug}` },
        },
      }
    : {};
}

export default async function ProjectPage({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const project = getProject(slug, lang);
  if (!project) notFound();
  const d = getDictionary(lang);
  const projects = getProjects(lang);

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const meta = [d.categories[project.category], String(project.year), project.context].filter(Boolean);

  return (
    <article className="wrap pb-24 pt-10 sm:pt-14">
      <ReadingProgress />
      <Link href={href(lang, "/projets")} className="eyebrow inline-flex items-center gap-2 hover:text-fg">
        <Icon name="arrowRight" className="h-4 w-4 rotate-180" /> {d.project.back}
      </Link>

      <header className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="eyebrow intro">{meta.join(" · ")}</p>
          <h1
            style={{ "--d": "90ms" } as React.CSSProperties}
            className={`metal metal-sheen intro mt-3 font-display text-[min(13vw,7.5rem)] uppercase ${
              project.title.includes("_") ? "leading-[1.2]" : "leading-[0.92]"
            }`}
          >
            {project.title}
          </h1>
          <p className="intro mt-5 max-w-2xl text-lg text-muted" style={{ "--d": "180ms" } as React.CSSProperties}>
            {project.tagline}
          </p>
        </div>
        <div className="intro flex flex-wrap gap-3 lg:col-span-4 lg:justify-end" style={{ "--d": "260ms" } as React.CSSProperties}>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="btn-silver flex items-center gap-2 rounded-md px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em]"
            >
              {d.project.visit} <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
            </a>
          )}
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-md border border-line px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-fg hover:border-white/40"
            >
              <Icon name="github" className="h-4 w-4" /> {d.project.code}
            </a>
          ) : (
            <span className="rounded-md border border-dashed border-line px-5 py-3 text-xs uppercase tracking-[0.14em] text-dim">
              {d.project.privateCode}
            </span>
          )}
        </div>
      </header>

      <div className={`mt-10 grid gap-4 lg:gap-5 ${project.images.length > 1 ? "lg:grid-cols-[1.6fr_1fr]" : ""}`}>
        {project.images.map((src, i) => (
          <div key={src} data-reveal style={{ "--d": `${i * 120}ms` } as React.CSSProperties} className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-bg-2">
            <Image
              src={src}
              alt={`${project.title}, ${d.project.screenshot} ${i + 1}`}
              fill
              priority={i === 0}
              sizes={project.images.length > 1 ? "(min-width: 1024px) 60vw, 100vw" : "100vw"}
              className="object-cover object-top"
            />
          </div>
        ))}
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          <section data-reveal>
            <h2 className="eyebrow mb-4 text-fg">{d.project.description}</h2>
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              {project.description.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>
          <section data-reveal>
            <h2 className="eyebrow mb-4 text-fg">{d.project.features}</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="glass flex gap-3 rounded-xl p-4 text-sm leading-relaxed text-muted">
                  <Icon name="sparkle" className="mt-0.5 h-4 w-4 shrink-0 text-fg" strokeWidth={1.4} />
                  {f}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside data-reveal className="space-y-6 lg:col-span-4">
          <section className="glass rounded-2xl p-6">
            <h2 className="eyebrow mb-4 text-fg">{d.project.technologies}</h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <span key={t} className="rounded-md border border-line bg-white/5 px-2.5 py-1 text-sm text-fg">
                  {t}
                </span>
              ))}
            </div>
          </section>
          <section className="glass rounded-2xl p-6">
            <h2 className="eyebrow mb-4 text-fg">{d.project.domains}</h2>
            <p className="text-sm text-muted">{project.domains.join(" · ")}</p>
          </section>
        </aside>
      </div>

      <Link
        href={href(lang, `/projets/${next.slug}`)}
        className="group mt-20 flex items-center justify-between gap-6 border-t border-line pt-8"
      >
        <div>
          <p className="eyebrow">{d.project.next}</p>
          <p className="metal mt-2 font-display text-[min(10vw,3.5rem)] uppercase leading-[1.2]">{next.title}</p>
        </div>
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/30 transition duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-black motion-reduce:group-hover:rotate-0">
          <Icon name="arrow" className="h-5 w-5" strokeWidth={2} />
        </span>
      </Link>
    </article>
  );
}
