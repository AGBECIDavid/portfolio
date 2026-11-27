"use client";

import Link from "next/link";
import { useState } from "react";
import { profile } from "@/data/profile";
import { Icon } from "./Icon";

const links = [
  { href: "/projets", label: "Projets" },
  { href: "/#competences", label: "Compétences" },
  { href: "/#parcours", label: "Parcours" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/75 backdrop-blur-md">
      <nav className="wrap flex h-16 items-center justify-between lg:h-20">
        <Link href="/" className="font-display text-2xl tracking-wide text-fg" onClick={() => setOpen(false)}>
          {profile.initials}
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-xs uppercase tracking-[0.18em] text-muted transition hover:text-fg">
              {l.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="btn-silver flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em]"
          >
            Parlons-en <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        </div>

        <button
          className="rounded-lg border border-line p-2 text-fg md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </nav>

      {open && (
        <div className="border-t border-line md:hidden">
          <div className="wrap flex flex-col py-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-3.5 text-sm uppercase tracking-[0.16em] text-muted last:border-0 hover:text-fg"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
