import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });

export const metadata: Metadata = { title: "404 — David AGBECI" };

// Page 404 pour les adresses qui ne correspondent à aucune route.
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={`${inter.variable} ${anton.variable}`}>
      <body className="grid min-h-screen place-items-center font-sans antialiased">
        <div className="wrap text-center">
          <p className="metal font-display text-8xl">404</p>
          <h1 className="mt-4 text-xl text-muted">Page introuvable · Page not found</h1>
          <div className="mt-8 flex justify-center gap-3">
            <a href="/fr" className="btn-silver rounded-md px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em]">
              Accueil
            </a>
            <a href="/en" className="rounded-md border border-line px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-fg">
              Home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
