"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { Icon } from "./Icon";
import { LanguageSwitch } from "./LanguageSwitch";

export function Nav({ lang, labels }: { lang: Locale; labels: Dictionary["nav"] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Dès qu'on défile, le menu devient plus opaque et prend une ombre (sans changer de hauteur).
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    { href: href(lang, "/projets"), label: labels.projects },
    { href: `${href(lang)}#competences`, label: labels.skills },
    { href: `${href(lang)}#parcours`, label: labels.journey },
    { href: `${href(lang)}#contact`, label: labels.contact },
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled ? "border-white/10 bg-bg/90 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.8)]" : "border-line bg-bg/60"
      }`}
    >
      <nav className="wrap flex h-16 items-center justify-between lg:h-20">
        <Link href={href(lang)} className="font-display text-2xl tracking-wide text-fg" onClick={() => setOpen(false)}>
          {profile.initials}
        </Link>

        <div className="hidden items-center gap-6 md:flex lg:gap-10">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-xs uppercase tracking-[0.18em] text-muted transition hover:text-fg">
              {l.label}
            </Link>
          ))}
          <LanguageSwitch lang={lang} label={labels.language} />
          <Link
            href={`${href(lang)}#contact`}
            className="btn-silver hidden items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] lg:flex"
          >
            {labels.talk} <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <LanguageSwitch lang={lang} label={labels.language} />
          <button
            className="rounded-lg border border-line p-2 text-fg"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? labels.closeMenu : labels.openMenu}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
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
