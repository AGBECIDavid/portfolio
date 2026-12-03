import { Icon } from "./Icon";

// Bouton flottant, visible sur toutes les pages.
export function WhatsAppButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition hover:scale-105 sm:bottom-7 sm:right-7"
    >
      <Icon name="whatsapp" className="h-7 w-7" strokeWidth={1.8} />
    </a>
  );
}
