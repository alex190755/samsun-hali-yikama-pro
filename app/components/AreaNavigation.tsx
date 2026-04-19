import Link from "next/link";

import { servicePages } from "../lib/site";

type NavigationLink = {
  href: string;
  label: string;
};

type AreaNavigationProps = {
  currentPath?: string;
  extraLinks?: readonly NavigationLink[];
};

export function AreaNavigation({
  currentPath,
  extraLinks = [],
}: AreaNavigationProps) {
  const navigationLinks = [
    ...servicePages.map((page) => ({
      href: page.href,
      label: page.navLabel,
    })),
    ...extraLinks,
  ];

  return (
    <nav
      aria-label="Sayfa navigasyonu"
      className="mb-10 rounded-[28px] border border-[var(--border)] bg-[rgba(255,253,248,0.88)] p-3 shadow-[0_18px_40px_rgba(36,49,44,0.06)] backdrop-blur"
    >
      <div className="flex flex-wrap gap-2">
        {navigationLinks.map((link) => {
          const isCurrent = link.href === currentPath;

          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isCurrent ? "page" : undefined}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                isCurrent
                  ? "bg-[var(--primary)] text-white shadow-[0_12px_24px_rgba(31,77,58,0.24)]"
                  : "bg-transparent text-[var(--foreground)] hover:bg-[var(--surface-strong)]"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
