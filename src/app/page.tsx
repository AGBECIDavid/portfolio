import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Tag } from "@/components/Tag";

// Compétences : déduites automatiquement des technologies des projets, triées par fréquence.
function topSkills(limit: number) {
  const counts = new Map<string, number>();
  for (const p of projects) for (const t of p.stack) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit);
}

export default function Home() {
  // Les projets mis en avant d'abord, puis les plus récents.
  const sorted = [...projects].sort(
    (a, b) => Number(!!b.featured) - Number(!!a.featured) || b.year - a.year,
  );
  const domains = [...new Set(projects.flatMap((p) => p.domains))];

  return (
    <>
      <section className="py-16 sm:py-24">
        <p className="text-sm text-muted">{profile.location}</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{profile.name}</h1>
        <p className="mt-2 text-lg text-accent">{profile.role}</p>
        <p className="mt-5 max-w-2xl text-muted">{profile.intro}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#projets"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white dark:text-black"
          >
            Voir les projets
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:border-accent"
          >
            GitHub
          </a>
        </div>
        <dl className="mt-12 grid max-w-md grid-cols-2 gap-6">
          <div>
            <dt className="text-sm text-muted">Projets</dt>
            <dd className="text-2xl font-semibold">{projects.length}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Domaines</dt>
            <dd className="text-2xl font-semibold">{domains.length}</dd>
          </div>
        </dl>
      </section>

      <section id="projets" className="scroll-mt-20 py-10">
        <h2 className="mb-6 text-2xl font-bold">Projets</h2>
        <ProjectGrid projects={sorted} />
      </section>

      <section id="competences" className="scroll-mt-20 py-10">
        <h2 className="mb-2 text-2xl font-bold">Compétences</h2>
        <p className="mb-6 text-sm text-muted">Les technologies que j&apos;utilise le plus dans mes projets.</p>
        <div className="flex flex-wrap gap-2">
          {topSkills(28).map(([name, n]) => (
            <Tag key={name}>
              {name} <span className="opacity-60">· {n}</span>
            </Tag>
          ))}
        </div>
        <h3 className="mb-3 mt-8 font-semibold">Domaines</h3>
        <div className="flex flex-wrap gap-2">
          {domains.map((d) => (
            <Tag key={d}>{d}</Tag>
          ))}
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 py-10">
        <h2 className="mb-4 text-2xl font-bold">Contact</h2>
        <ul className="space-y-2 text-muted">
          <li>
            GitHub :{" "}
            <a className="text-accent hover:underline" href={profile.github} target="_blank" rel="noreferrer">
              {profile.github.replace("https://", "")}
            </a>
          </li>
          {profile.linkedin && (
            <li>
              LinkedIn :{" "}
              <a className="text-accent hover:underline" href={profile.linkedin} target="_blank" rel="noreferrer">
                {profile.linkedin.replace("https://", "")}
              </a>
            </li>
          )}
          {profile.email && (
            <li>
              E-mail :{" "}
              <a className="text-accent hover:underline" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
          )}
        </ul>
      </section>
    </>
  );
}
