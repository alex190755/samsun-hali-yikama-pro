import Image from "next/image";
import Link from "next/link";

import { SocialLinks } from "./SocialLinks";
import { StickyWhatsAppButton } from "./StickyWhatsAppButton";
import type { BlogPost } from "../lib/blog";
import {
  address,
  businessName,
  createWhatsAppLink,
  phoneNumbers,
  telLinks,
  whatsappLinks,
} from "../lib/site";

type BlogPostPageProps = {
  post: BlogPost;
};

export function BlogPostPage({ post }: BlogPostPageProps) {
  const whatsappHref = createWhatsAppLink(post.whatsappMessage);

  return (
    <main className="mx-auto max-w-5xl px-4 py-5 md:px-6 md:py-8">
      <header className="mb-6 rounded-[30px] border border-[var(--border)] bg-[rgba(255,253,248,0.88)] px-5 py-5 shadow-[0_18px_40px_rgba(36,49,44,0.06)] backdrop-blur md:px-7">
        <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 text-sm text-[var(--muted)]">
              <Link href="/" className="hover:text-[var(--primary)]">
                Ana Sayfa
              </Link>
              <span className="mx-2">/</span>
              <Link href="/blog" className="hover:text-[var(--primary)]">
                Blog
              </Link>
              <span className="mx-2">/</span>
              <span className="text-[var(--foreground)]">{post.title}</span>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
              {businessName} blog
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 text-base leading-7 text-[var(--muted)] md:text-lg">
              {post.intro}
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 md:justify-end">
            <div className="text-right text-sm text-[var(--muted)]">
              <p className="font-medium text-[var(--foreground)]">{phoneNumbers[0]}</p>
              <p>WhatsApp ve telefon ile hızlı bilgi</p>
            </div>
            <SocialLinks size={30} />
          </div>
        </div>
      </header>

      <section className="mb-10 overflow-hidden rounded-[34px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_22px_50px_rgba(36,49,44,0.08)]">
        <Image
          src={post.heroImage}
          alt={post.heroAlt}
          width={1200}
          height={720}
          className="h-[240px] w-full object-cover md:h-[360px]"
        />
        <div className="grid gap-4 border-t border-[var(--border)] p-6 md:grid-cols-3 md:p-8">
          <div className="rounded-2xl bg-[var(--surface-strong)] p-4">
            <p className="text-sm text-[var(--muted)]">Konu</p>
            <p className="mt-1 font-semibold text-[var(--foreground)]">
              Halı ve ev tekstili bakımı
            </p>
          </div>
          <div className="rounded-2xl bg-[var(--surface-strong)] p-4">
            <p className="text-sm text-[var(--muted)]">Bölge</p>
            <p className="mt-1 font-semibold text-[var(--foreground)]">
              Samsun, Tekkeköy, İlkadım, Canik, Atakum
            </p>
          </div>
          <div className="rounded-2xl bg-[var(--surface-strong)] p-4">
            <p className="text-sm text-[var(--muted)]">İletişim</p>
            <p className="mt-1 font-semibold text-[var(--foreground)]">
              0362 266 63 23
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <article className="space-y-6">
          {post.sections.map((section) => (
            <section
              key={section.heading}
              className="rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_16px_34px_rgba(36,49,44,0.06)] md:p-8"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] md:text-3xl">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-7 text-[var(--muted)]">
                {section.content.map((item, index) => (
                  <div key={`${section.heading}-${index}`}>{item}</div>
                ))}
              </div>
            </section>
          ))}

          <section className="rounded-[30px] border border-[var(--border)] bg-[rgba(255,253,248,0.92)] p-6 shadow-[0_18px_40px_rgba(36,49,44,0.06)] md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Sık Sorulan Sorular
            </p>
            <div className="mt-5 space-y-4">
              {post.faqs.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-[22px] border border-[var(--border)] bg-white p-5"
                >
                  <h2 className="text-lg font-semibold text-[var(--foreground)]">
                    {faq.question}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_16px_34px_rgba(36,49,44,0.06)] md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              İlgili Bağlantılar
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              Faydalı sayfalara hızlı geçiş
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {post.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-2xl border border-[var(--border)] bg-white px-4 py-3 font-medium text-[var(--foreground)] shadow-[0_8px_20px_rgba(36,49,44,0.05)] hover:border-[var(--accent)] hover:bg-[var(--surface-strong)]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </section>
        </article>

        <aside className="space-y-6">
          <section className="rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_16px_34px_rgba(36,49,44,0.06)]">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Hızlı İletişim
            </p>
            <div className="mt-4 space-y-2 text-[var(--foreground)]">
              {phoneNumbers.map((phone) => (
                <p key={phone} className="text-lg font-medium">
                  {phone}
                </p>
              ))}
            </div>
            <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{address}</p>
            <div className="mt-5 flex flex-col gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-2xl bg-[var(--primary)] px-5 py-3.5 text-center font-semibold text-white shadow-[0_16px_30px_rgba(31,77,58,0.22)] hover:bg-[var(--primary-dark)]"
              >
                WhatsApp&apos;tan Yaz
              </a>
              <a
                href={telLinks.landline}
                className="inline-flex items-center justify-center rounded-2xl border border-[var(--foreground)] px-5 py-3.5 text-center font-semibold text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-white"
              >
                Hemen Ara
              </a>
            </div>
          </section>

          <section className="rounded-[30px] bg-[var(--primary)] p-6 text-white shadow-[0_24px_50px_rgba(31,77,58,0.18)]">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#e8d7af]">
              WhatsApp CTA
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              {post.ctaTitle}
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#d7e5de]">{post.ctaText}</p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3.5 font-semibold text-[var(--primary)] hover:bg-[#f4ead2]"
              >
                WhatsApp 0541 238 40 12
              </a>
              <a
                href={whatsappLinks.mobile2}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-2xl border border-[#e8d7af] px-5 py-3.5 font-semibold text-white hover:bg-[rgba(255,255,255,0.08)]"
              >
                WhatsApp 0505 238 40 12
              </a>
            </div>
          </section>

          <section className="rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_16px_34px_rgba(36,49,44,0.06)]">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              İç Linkler
            </p>
            <div className="mt-4 grid gap-3">
              <Link
                href="/blog"
                className="rounded-2xl bg-[var(--surface-strong)] px-4 py-3 font-medium text-[var(--foreground)] hover:bg-[#ead7ac]"
              >
                Blog ana sayfasına dön
              </Link>
              <Link
                href="/samsun-hali-yikama"
                className="rounded-2xl bg-[var(--surface-strong)] px-4 py-3 font-medium text-[var(--foreground)] hover:bg-[#ead7ac]"
              >
                Samsun halı yıkama sayfası
              </Link>
              <Link
                href="/atakum-hali-yikama"
                className="rounded-2xl bg-[var(--surface-strong)] px-4 py-3 font-medium text-[var(--foreground)] hover:bg-[#ead7ac]"
              >
                Atakum hizmet bölgesi
              </Link>
            </div>
          </section>
        </aside>
      </div>

      <StickyWhatsAppButton href={whatsappHref} />
    </main>
  );
}
