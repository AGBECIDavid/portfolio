import { profile, whatsappLink } from "@/data/profile";
import { Icon } from "./Icon";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-4 py-8 text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}. Tous droits réservés.</p>
        <div className="flex items-center gap-4">
          <span className="uppercase tracking-[0.18em]">Me suivre</span>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-md border border-line p-2 text-muted hover:text-fg">
            <Icon name="github" className="h-4 w-4" />
          </a>
          <a href={whatsappLink} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="rounded-md border border-line p-2 text-muted hover:text-fg">
            <Icon name="whatsapp" className="h-4 w-4" />
          </a>
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-md border border-line p-2 text-muted hover:text-fg">
              <Icon name="linkedin" className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
