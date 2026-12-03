"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";

export default function NotFound() {
  const lang = usePathname()?.startsWith("/en") ? "en" : "fr";
  const d = getDictionary(lang);
  return (
    <div className="wrap py-32 text-center">
      <p className="metal font-display text-8xl">404</p>
      <h1 className="mt-4 text-xl text-muted">{d.notFound.title}</h1>
      <Link
        href={`/${lang}`}
        className="btn-silver mt-8 inline-block rounded-md px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
      >
        {d.notFound.back}
      </Link>
    </div>
  );
}
