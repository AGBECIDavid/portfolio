import Image from "next/image";
import Link from "next/link";
import { profile, whatsappLink } from "@/data/profile";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Icon, type IconName } from "@/components/Icon";

const capabilities: { icon: IconName; title: string; text: string }[] = [
  { icon: "code", title: "Développement web", text: "Applications complètes en React, Next.js et Node.js, de l'interface à l'API." },
  { icon: "server", title: "Back-end & API", text: "FastAPI, Express, PostgreSQL, MongoDB : authentification, workflows, temps réel." },
  { icon: "brain", title: "IA & agents", text: "Agents LLM, diagnostic par vision, assistant vocal en temps réel." },
  { icon: "chart", title: "Trading algorithmique", text: "Stratégies backtestées sur MetaTrader 5, limites de risque inscrites dans le code." },
  { icon: "chip", title: "Embarqué & IHM", text: "Interfaces Qt / QML pour navettes électriques, Raspberry Pi et ESP32." },
  { icon: "shield", title: "Cybersécurité", text: "Cryptographie recodée à la main, audit Red Team Active Directory, correction de failles en C." },
  { icon: "terminal", title: "Systèmes & C / C++", text: "Shell UNIX, assembleur, moniteur système, plateforme de jeux à bibliothèques dynamiques." },
  { icon: "cube", title: "Jeux & 3D", text: "Jeux web éducatifs, globe 3D avec Three.js, éditeur de terrain isométrique." },
];

const process: { icon: IconName; title: string; text: string }[] = [
  { icon: "search", title: "Comprendre", text: "Cerner le besoin, les utilisateurs et les contraintes." },
  { icon: "target", title: "Définir", text: "Fixer le périmètre, l'architecture et les priorités." },
  { icon: "pen", title: "Concevoir", text: "Maquetter l'interface et les modèles de données." },
  { icon: "brackets", title: "Développer", text: "Coder par petites étapes, testées et relues." },
  { icon: "rocket", title: "Livrer", text: "Déployer, mesurer et améliorer en continu." },
];

function techCounts() {
  const counts = new Map<string, number>();
  for (const p of projects) for (const t of p.stack) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1]);
}

// Outils trop génériques pour être mis en avant dans la grille.
const minorTools = new Set(["Make", "Bash", "Shell", "YAML", "Markdown", "HTML", "CSS"]);

function topTools(limit: number) {
  return techCounts().filter(([name]) => !minorTools.has(name)).slice(0, limit);
}

function monogram(name: string) {
  const clean = name.replace(/[^A-Za-z0-9 ]/g, "");
  const words = clean.split(" ").filter(Boolean);
  return words.length > 1 ? (words[0][0] + words[1][0]).toUpperCase() : clean.slice(0, 2).replace(/^./, (c) => c.toUpperCase());
}

export default function Home() {
  const techs = techCounts();
  const featured = projects.filter((p) => p.featured);
  const domains = new Set(projects.flatMap((p) => p.domains));
  const teamProjects = projects.filter((p) => p.category === "groupe" || p.category === "hackathon" || p.team).length;

  const stats: { icon: IconName; value: number; label: string }[] = [
    { icon: "folder", value: projects.length, label: "Projets réalisés" },
    { icon: "stack", value: techs.length, label: "Technologies utilisées" },
    { icon: "globe", value: domains.size, label: "Domaines explorés" },
    { icon: "users", value: teamProjects, label: "Projets en équipe" },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="wrap relative grid items-center gap-8 pt-10 md:grid-cols-12 md:gap-0 lg:min-h-[calc(100svh-5rem)] lg:pt-0">
          <div className="relative z-10 md:col-span-7 md:py-12 lg:col-span-8 lg:py-16 xl:col-span-7">
            <p className="eyebrow">{profile.eyebrow}</p>
            <h1 className="metal mt-5 font-display uppercase leading-[0.9] tracking-tight text-[min(17vw,6.5rem)] sm:text-[min(12vw,8rem)] md:text-[9vw] lg:text-[min(9.4vw,12rem)]">
              {profile.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/projets"
                className="btn-silver flex items-center gap-2.5 rounded-md px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                Voir mes projets <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
              </Link>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-muted hover:text-fg"
              >
                <Icon name="github" className="h-4 w-4" /> Mon GitHub
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-muted hover:text-fg"
              >
                <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp
              </a>
            </div>
            <p className="mt-8 flex flex-wrap items-center gap-2 text-sm text-dim lg:hidden">
              <Icon name="pin" className="h-4 w-4" /> {profile.location} · {profile.availability.label}{" "}
              {profile.availability.value.toLowerCase()}
            </p>
          </div>

          {/* Photo */}
          <div className="relative mx-auto h-[min(115vw,34rem)] w-full max-w-md self-end sm:h-[38rem] md:col-span-5 md:h-[36rem] md:max-w-none lg:absolute lg:bottom-0 lg:right-[clamp(1rem,7vw,9rem)] lg:mx-0 lg:h-[94%] lg:w-[min(40vw,44rem)] lg:max-w-none">
            <div className="absolute left-1/2 top-[6%] hidden aspect-square w-[118%] -translate-x-[38%] rounded-full border border-white/15 lg:block" />
            <Icon name="sparkle" className="absolute right-0 top-[38%] hidden h-6 w-6 text-white/80 lg:block" strokeWidth={1.2} />
            <Image
              src={profile.photo}
              alt={profile.name}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_72%,transparent)]"
            />
          </div>

          <div className="absolute bottom-10 right-[clamp(1rem,4vw,4.5rem)] z-10 hidden text-right lg:block">
            <p className="eyebrow">{profile.availability.label}</p>
            <p className="metal mt-1 font-display text-4xl uppercase">{profile.availability.value}</p>
            <p className="eyebrow mt-1 flex items-center justify-end gap-1.5">
              <Icon name="pin" className="h-3.5 w-3.5" /> {profile.location}
            </p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="wrap">
        <div className="glass grid grid-cols-2 rounded-2xl lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col items-center px-4 py-8 text-center sm:py-10 ${i % 2 ? "border-l border-line" : ""} ${
                i > 1 ? "border-t border-line lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l" : ""}`}
            >
              <Icon name={s.icon} className="h-6 w-6 text-muted" />
              <p className="mt-4 text-5xl font-light tracking-tight text-fg sm:text-6xl">{s.value}</p>
              <p className="eyebrow mt-3 text-[0.68rem]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJETS PHARES */}
      <section className="wrap pt-20 sm:pt-28">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="eyebrow text-fg">Projets phares</h2>
          <Link href="/projets" className="eyebrow flex items-center gap-2 hover:text-fg">
            <span className="hidden sm:inline">Explorer tous les projets</span>
            <span className="sm:hidden">Tout voir</span>
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:gap-5 xl:grid-cols-3">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {/* COMPÉTENCES + OUTILS */}
      <section id="competences" className="wrap scroll-mt-24 pt-20 sm:pt-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-0">
          <div className="lg:border-r lg:border-line lg:pr-12 xl:pr-16">
            <h2 className="eyebrow mb-8 text-fg">Compétences clés</h2>
            <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {capabilities.map((c) => (
                <div key={c.title} className="flex gap-4">
                  <Icon name={c.icon} className="h-8 w-8 shrink-0 text-muted" strokeWidth={1.2} />
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.12em]">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:pl-12 xl:pl-16">
            <h2 className="eyebrow mb-8 text-fg">Outils & technologies</h2>
            <div className="glass grid grid-cols-2 gap-3 rounded-2xl p-4 sm:grid-cols-3 sm:p-5 2xl:grid-cols-4">
              {topTools(12).map(([name, n]) => (
                <div key={name} className="flex items-center gap-3 rounded-lg p-1.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-line bg-white/5 text-sm font-semibold text-fg">
                    {monogram(name)}
                  </span>
                  <span className="min-w-0 text-sm leading-tight text-muted">
                    {name}
                    <span className="block text-[0.7rem] text-dim">
                      {n} projet{n > 1 ? "s" : ""}
                    </span>
                  </span>
                </div>
              ))}
            </div>

            <div id="parcours" className="glass mt-6 scroll-mt-24 rounded-2xl">
              <h3 className="eyebrow border-b border-line px-5 py-4 text-fg">Formation & expérience</h3>
              {profile.education.map((e) => (
                <div key={e.title} className="flex items-center gap-4 border-t border-line px-5 py-4 first-of-type:border-t-0">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-line bg-white/5">
                    <Icon name={e.icon} className="h-5 w-5 text-fg" />
                  </span>
                  <div>
                    <p className="text-sm text-fg">{e.title}</p>
                    <p className="text-xs text-dim">
                      {e.school} · {e.period}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MÉTHODE */}
      <section className="wrap pt-20 sm:pt-28">
        <h2 className="eyebrow mb-6 text-fg">Ma méthode de travail</h2>
        <ol className="glass grid gap-px overflow-hidden rounded-2xl sm:grid-cols-2 lg:grid-cols-5">
          {process.map((s, i) => (
            <li
              key={s.title}
              className="relative flex flex-col gap-3 border-line p-6 max-lg:border-t max-lg:first:border-t-0 sm:max-lg:[&:nth-child(2)]:border-t-0 lg:p-7"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.12em]">
                <span className="mr-2 font-normal text-dim">0{i + 1}</span>
                {s.title}
              </p>
              <p className="text-sm leading-relaxed text-muted">{s.text}</p>
              <Icon name={s.icon} className="mt-2 h-7 w-7 text-muted" strokeWidth={1.2} />
              {i < process.length - 1 && (
                <span className="absolute right-0 top-9 hidden w-10 translate-x-1/2 border-t border-dashed border-white/25 lg:block" />
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* CONTACT */}
      <section id="contact" className="wrap scroll-mt-24 py-20 sm:py-28">
        <div className="sheen grid items-center gap-10 overflow-hidden rounded-2xl border border-line p-7 sm:p-10 lg:grid-cols-12 lg:p-14">
          <div className="relative lg:col-span-5">
            <h2 className="metal font-display text-[min(12vw,4.8rem)] uppercase leading-[0.95] lg:text-[min(4.1vw,4.8rem)]">
              Créons quelque chose d&apos;extraordinaire
            </h2>
            <Icon name="sparkle" className="absolute -right-2 top-0 hidden h-7 w-7 text-white/80 sm:block" strokeWidth={1.2} />
          </div>
          <div className="lg:col-span-4">
            <p className="max-w-sm text-muted">
              Un projet, un stage, une collaboration ? Je suis ouvert aux opportunités, n&apos;hésite pas à me contacter.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="btn-silver inline-flex items-center gap-2.5 rounded-md px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                <Icon name="whatsapp" className="h-4 w-4" strokeWidth={1.8} /> Écrire sur WhatsApp
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-md border border-white/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-fg hover:border-white/50"
              >
                <Icon name="linkedin" className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>
          <ul className="space-y-4 text-sm text-muted lg:col-span-3 lg:border-l lg:border-line lg:pl-10">
            {profile.email && (
              <li className="flex items-center gap-3">
                <Icon name="mail" className="h-4 w-4 shrink-0" />
                <a href={`mailto:${profile.email}`} className="break-all hover:text-fg">{profile.email}</a>
              </li>
            )}
            {profile.phone && (
              <li className="flex items-center gap-3">
                <Icon name="phone" className="h-4 w-4 shrink-0" />
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="hover:text-fg">{profile.phone}</a>
              </li>
            )}
            <li className="flex items-center gap-3">
              <Icon name="whatsapp" className="h-4 w-4 shrink-0" />
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="hover:text-fg">
                {profile.whatsapp.display}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Icon name="pin" className="h-4 w-4 shrink-0" /> {profile.location}
            </li>
            <li className="flex items-center gap-3">
              <Icon name="github" className="h-4 w-4 shrink-0" />
              <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-fg">
                {profile.github.replace("https://", "")}
              </a>
            </li>
            {profile.linkedin && (
              <li className="flex items-center gap-3">
                <Icon name="linkedin" className="h-4 w-4 shrink-0" />
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-fg">
                  in/agbeci-david
                </a>
              </li>
            )}
          </ul>
        </div>
      </section>
    </>
  );
}
