"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";

// Bascule FR | EN : garde la page en cours et retient le choix (cookie lu par src/proxy.ts).
export function LanguageSwitch({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname() ?? `/${lang}`;
  const rest = pathname.replace(/^\/(fr|en)(?=\/|$)/, "");

  return (
    <div role="group" aria-label={label} className="flex items-center rounded-full border border-line p-0.5 text-[0.7rem] font-semibold tracking-[0.12em]">
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${rest}`}
          hrefLang={l}
          aria-current={l === lang ? "true" : undefined}
          onClick={() => {
            document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000; samesite=lax`;
          }}
          className={`rounded-full px-2.5 py-1 uppercase transition ${
            l === lang ? "btn-silver" : "text-muted hover:text-fg"
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
