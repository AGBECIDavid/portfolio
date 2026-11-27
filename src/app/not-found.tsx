import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-32 text-center">
      <p className="metal font-display text-8xl">404</p>
      <h1 className="mt-4 text-xl text-muted">Page introuvable</h1>
      <Link href="/" className="btn-silver mt-8 inline-block rounded-md px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em]">
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
