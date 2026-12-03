import { profile } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionaries";
import { Icon } from "./Icon";

export function Footer({ labels, whatsapp }: { labels: Dictionary["footer"]; whatsapp: string }) {
  const social = [
    { href: profile.github, label: "GitHub", icon: "github" },
    { href: whatsapp, label: "WhatsApp", icon: "whatsapp" },
    ...(profile.linkedin ? [{ href: profile.linkedin, label: "LinkedIn", icon: "linkedin" }] : []),
  ];
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-4 py-8 text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. {labels.rights}
        </p>
        <div className="flex items-center gap-4">
          <span className="uppercase tracking-[0.18em]">{labels.follow}</span>
          {social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="rounded-md border border-line p-2 text-muted hover:text-fg"
            >
              <Icon name={s.icon} className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
