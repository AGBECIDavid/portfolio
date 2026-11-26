import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { profile } from "@/data/profile";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: { default: `${profile.name} — Portfolio`, template: `%s — ${profile.name}` },
  description: profile.intro,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="min-h-screen font-sans antialiased">
        <header className="sticky top-0 z-10 border-b border-border bg-bg/85 backdrop-blur">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
            <Link href="/" className="font-semibold">
              {profile.name}
            </Link>
            <div className="flex gap-5 text-sm text-muted">
              <a href="/#projets" className="hover:text-fg">Projets</a>
              <a href="/#competences" className="hover:text-fg">Compétences</a>
              <a href="/#contact" className="hover:text-fg">Contact</a>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-4 sm:px-6">{children}</main>
        <footer className="mx-auto max-w-5xl px-4 py-10 text-sm text-muted sm:px-6">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </body>
    </html>
  );
}
