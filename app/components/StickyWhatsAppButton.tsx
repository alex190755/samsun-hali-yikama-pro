import { whatsappLinks } from "../lib/site";

type StickyWhatsAppButtonProps = {
  href?: string;
};

export function StickyWhatsAppButton({
  href = whatsappLinks.generic,
}: StickyWhatsAppButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 rounded-full bg-[var(--primary)] px-5 py-3 font-semibold text-white shadow-[0_18px_30px_rgba(31,77,58,0.3)] ring-4 ring-[rgba(255,253,248,0.92)] hover:-translate-y-0.5 hover:bg-[var(--primary-dark)]"
    >
      WhatsApp
    </a>
  );
}
