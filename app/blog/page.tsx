import Image from "next/image";
import Link from "next/link";

import { SocialLinks } from "../components/SocialLinks";
import { StickyWhatsAppButton } from "../components/StickyWhatsAppButton";
import { blogPosts } from "../lib/blog";
import {
  address,
  buildMetadata,
  businessName,
  phoneNumbers,
  servicePages,
  telLinks,
  whatsappLinks,
} from "../lib/site";

export const metadata = buildMetadata({
  title: "Samsun Halı Yıkama Blog",
  description:
    "Samsun Mutlu Halı Yıkama blog sayfasında halı yıkama, koltuk temizliği, ev tekstili bakımı ve profesyonel temizlik rehberlerini inceleyin.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-5 md:px-6 md:py-8">
      <header className="mb-6 rounded-[30px] border border-[var(--border)] bg-[rgba(255,253,248,0.88)] px-5 py-5 shadow-[0_18px_40px_rgba(36,49,44,0.06)] backdrop-blur md:px-7">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
              Blog ve içerik rehberi
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-5xl">
              {businessName} Blog
            </h1>
            <p className="mt-5 text-base leading-7 text-[var(--muted)] md:text-lg">
              Halı yıkama sıklığı, ev tekstili bakımı, halı türlerine göre temizlik
              önerileri ve hizmet seçerken dikkat edilmesi gerekenler hakkında
              hazırladığımız faydalı içerikleri burada bulabilirsiniz.
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 md:justify-end">
            <div className="text-right text-sm text-[var(--muted)]">
              <p className="font-medium text-[var(--foreground)]">{phoneNumbers[0]}</p>
              <p>Yerel hizmet ve hızlı geri dönüş</p>
            </div>
            <SocialLinks size={30} />
          </div>
        </div>
      </header>

      <section className="mb-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[34px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_22px_50px_rgba(36,49,44,0.08)] md:p-8">
          <div className="inline-flex rounded-full bg-[var(--surface-strong)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
            SEO dostu ve kullanıcı odaklı içerikler
          </div>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl">
            Samsun&apos;da halı ve ev tekstili bakımı için pratik bilgiler
          </h2>
          <p className="mt-4 text-base leading-7 text-[var(--muted)]">
            İçeriklerimiz, Samsun Mutlu Halı Yıkama&apos;nın hizmet deneyimi ve saha
            pratiği temel alınarak hazırlanır. Amaç yalnızca arama görünürlüğü
            değil; gerçekten işinize yarayacak, sade ve uygulanabilir bilgiler
            sunmaktır.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappLinks.mobile1}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-2xl bg-[var(--primary)] px-5 py-3.5 font-semibold text-white shadow-[0_16px_30px_rgba(31,77,58,0.22)] hover:bg-[var(--primary-dark)]"
            >
              WhatsApp 0541 238 40 12
            </a>
            <a
              href={telLinks.landline}
              className="inline-flex items-center justify-center rounded-2xl border border-[var(--foreground)] px-5 py-3.5 font-semibold text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-white"
            >
              0362 266 63 23
            </a>
          </div>
        </div>

        <div className="grid gap-6">
          <div className="overflow-hidden rounded-[34px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_22px_50px_rgba(36,49,44,0.08)]">
            <Image
              src="/images/hero.jpg"
              alt="Blog sayfası için halı yıkama görseli"
              width={900}
              height={600}
              className="h-[260px] w-full object-cover md:h-[320px]"
            />
          </div>

          <div className="rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_18px_40px_rgba(36,49,44,0.06)]">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              İletişim
            </p>
            <div className="mt-4 space-y-2 text-[var(--foreground)]">
              {phoneNumbers.map((phone) => (
                <p key={phone} className="text-lg font-medium">
                  {phone}
                </p>
              ))}
            </div>
            <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{address}</p>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Yazılar
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              Tüm blog yazıları
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-6 text-[var(--muted)]">
            Her içerik, okuyucunun doğru karar vermesine yardımcı olacak şekilde
            sade başlıklar, açıklayıcı ara bölümler ve güçlü iç bağlantılarla
            hazırlanmıştır.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_16px_34px_rgba(36,49,44,0.06)]"
            >
              <Image
                src={post.heroImage}
                alt={post.heroAlt}
                width={700}
                height={420}
                className="h-52 w-full object-cover"
              />
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                  Blog yazısı
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-5 inline-flex rounded-2xl bg-[var(--surface-strong)] px-4 py-3 font-semibold text-[var(--foreground)] hover:bg-[#ead7ac]"
                >
                  Yazıyı oku
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-10 rounded-[30px] bg-[var(--primary)] p-6 text-white shadow-[0_24px_50px_rgba(31,77,58,0.18)] md:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#e8d7af]">
          WhatsApp CTA
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">
          Yazıları okuduktan sonra doğrudan bilgi alın
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[#d7e5de] md:text-base">
          İçeriklerden sonra kendi halınız, koltuğunuz veya ev tekstili
          ihtiyaçlarınız için net bilgi almak isterseniz WhatsApp üzerinden hızlı
          şekilde bize ulaşabilirsiniz.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={whatsappLinks.mobile1}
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

      <section className="rounded-[30px] border border-[var(--border)] bg-[rgba(255,253,248,0.92)] p-6 shadow-[0_18px_40px_rgba(36,49,44,0.06)] md:p-8">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              İlgili Sayfalar
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              Hizmet ve bölge sayfalarına geçin
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-[var(--muted)]">
            Blog içeriklerinden sonra hizmet bölgelerini veya genel servis
            sayfamızı inceleyerek daha net bilgi alabilirsiniz.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {servicePages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className="rounded-2xl border border-[var(--border)] bg-white px-4 py-3 font-medium text-[var(--foreground)] shadow-[0_8px_20px_rgba(36,49,44,0.05)] hover:border-[var(--accent)] hover:bg-[var(--surface-strong)]"
            >
              {page.heading}
            </Link>
          ))}
        </div>
      </section>

      <StickyWhatsAppButton />
    </main>
  );
}
