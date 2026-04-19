import Image from "next/image";

import { socialLinks } from "../lib/site";

type SocialLinksProps = {
  size?: number;
  className?: string;
};

export function SocialLinks({
  size = 40,
  className = "flex gap-3",
}: SocialLinksProps) {
  return (
    <div className={className}>
      <a
        href={socialLinks.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-2 shadow-[0_10px_24px_rgba(36,49,44,0.06)] hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(36,49,44,0.1)]"
      >
        <Image
          src="/images/instagram-logo.jpg"
          alt="Instagram"
          width={size}
          height={size}
        />
      </a>

      <a
        href={socialLinks.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-2 shadow-[0_10px_24px_rgba(36,49,44,0.06)] hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(36,49,44,0.1)]"
      >
        <Image
          src="/images/facebook-logo.png"
          alt="Facebook"
          width={size}
          height={size}
        />
      </a>
    </div>
  );
}
