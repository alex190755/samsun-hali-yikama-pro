import Image from "next/image";
import Link from "next/link";

import { AreaNavigation } from "./AreaNavigation";
import { SocialLinks } from "./SocialLinks";
import { StickyWhatsAppButton } from "./StickyWhatsAppButton";
import {
  address,
  areas,
  businessName,
  createWhatsAppLink,
  phoneNumbers,
  servicePages,
  telLinks,
} from "../lib/site";

type ServiceAreaPageProps = {
  currentPath: string;
};

export function ServiceAreaPage({ currentPath }: ServiceAreaPageProps) {
  const currentPage = servicePages.find((page) => page.href === currentPath);

  if (!currentPage) {
    return null;
  }

  const relatedPages = servicePages.filter((page) => page.href !== currentPath);
  const whatsappHref = createWhatsAppLink(currentPage.whatsappMessage);

  return (
    <main className="mx-auto max-w-6xl px-4 py-5 md:px-6 md:py-8">
      <header className="mb-6 rounded-[30px] border border-[var(--border)] bg-[rgba(255,253,248,0.84)] px-5 py-4 shadow-[0_18px_40px_rgba(36,49,44,0.06)] backdrop-blur md:px-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-3 text-sm text-[var(--muted)]">
              <Link href="/" className="hover:text-[var(--primary)]">
                Ana Sayfa
              </Link>
              <span className="mx-2">/</span>
              <Link
                href="/samsun-hali-yikama"
                className="hover:text-[var(--primary)]"
              >
                Samsun Halı Yıkama
              </Link>
              {currentPath !== "/samsun-hali-yikama" && (
                <>
                  <span className="mx-2">/</span>
                  <span className="text-[var(--foreground)]">{currentPage.heading}</span>
                </>
              )}
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
              Bölgeye özel servis sayfası
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl">
              {currentPage.heading}
            </h1>
          </div>

          <div className="flex items-center justify-between gap-4 md:justify-end">
            <div className="text-right text-sm text-[var(--muted)]">
              <p className="font-medium text-[var(--foreground)]">{phoneNumbers[0]}</p>
              <p>WhatsApp üzerinden hızlı dönüş</p>
            </div>
            <SocialLinks size={30} />
          </div>
        </div>
      </header>

      <AreaNavigation currentPath={currentPath} />

      <section className="mb-10 grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="rounded-[34px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_22px_50px_rgba(36,49,44,0.08)] md:p-8">
          <div className="inline-flex rounded-full bg-[var(--surface-strong)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
            {currentPage.areaName} bölgesinde profesyonel hizmet
          </div>

          <p className="mt-5 text-lg font-medium text-[var(--foreground)]">
            {currentPage.shortDescription}
          </p>
          <p className="mt-4 text-base leading-7 text-[var(--muted)]">
            {currentPage.details} Ayrıntılı servis bilgisi için{" "}
            <Link
              href="/samsun-hali-yikama"
              className="font-semibold text-[var(--primary)] underline"
            >
              Samsun halı yıkama
            </Link>{" "}
            sayfamızı da inceleyebilirsiniz.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-2xl bg-[var(--primary)] px-5 py-3.5 font-semibold text-white shadow-[0_16px_30px_rgba(31,77,58,0.22)] hover:bg-[var(--primary-dark)]"
            >
              WhatsApp&apos;tan Yaz
            </a>

            <a
              href={telLinks.landline}
              className="inline-flex items-center justify-center rounded-2xl border border-[var(--foreground)] px-5 py-3.5 font-semibold text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-white"
            >
              Hemen Ara
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-[var(--surface-strong)] p-4">
              <p className="text-sm text-[var(--muted)]">Yerel güven</p>
              <p className="mt-1 font-semibold text-[var(--foreground)]">
                Bölgeye düzenli servis akışı
              </p>
            </div>
            <div className="rounded-2xl bg-[var(--surface-strong)] p-4">
              <p className="text-sm text-[var(--muted)]">Profesyonel süreç</p>
              <p className="mt-1 font-semibold text-[var(--foreground)]">
                Yıkama ve kurutmada kontrollü işlem
              </p>
            </div>
            <div className="rounded-2xl bg-[var(--surface-strong)] p-4">
              <p className="text-sm text-[var(--muted)]">Kolay iletişim</p>
              <p className="mt-1 font-semibold text-[var(--foreground)]">
                WhatsApp ve telefonla hızlı bilgi
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6">
          <div className="overflow-hidden rounded-[34px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_22px_50px_rgba(36,49,44,0.08)]">
            <Image
              src="/images/hero.jpg"
              alt={currentPage.heroAlt}
              width={900}
              height={600}
              className="h-[280px] w-full object-cover md:h-[340px]"
            />
          </div>

          <div className="rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_18px_40px_rgba(36,49,44,0.06)]">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Hizmet kapsamı
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
              {currentPage.areaName}&apos;da Hizmet Süreci
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              {businessName}, {currentPage.areaName} bölgesinde halının dokusuna
              ve kullanım durumuna uygun yıkama süreci uygular. Böylece hem
              temizliği hem de halının yapısını korumayı hedefler.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 grid gap-6 md:grid-cols-2">
        <article className="rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_16px_34px_rgba(36,49,44,0.06)]">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Hizmetler
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Temizlik ihtiyaçlarınız için kapsamlı destek
          </h2>
          <ul className="mt-5 space-y-3 text-[var(--muted)]">
            <li>Halı Yıkama</li>
            <li>Koltuk Yıkama</li>
            <li>Perde / Stor Yıkama</li>
            <li>Yorgan / Battaniye Yıkama</li>
          </ul>
        </article>

        <article className="rounded-[30px] bg-[var(--primary)] p-6 text-white shadow-[0_24px_50px_rgba(31,77,58,0.18)]">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#e8d7af]">
            Güçlü çağrı
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            {currentPage.areaName} için hızlı servis bilgisi alın
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#d7e5de]">
            Bölgenize uygun servis planı, teslimat süreci ve fiyat bilgisi için
            WhatsApp üzerinden hızlı şekilde bilgi alabilirsiniz.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3.5 font-semibold text-[var(--primary)] hover:bg-[#f4ead2]"
            >
              WhatsApp
            </a>
            <a
              href={telLinks.landline}
              className="inline-flex items-center justify-center rounded-2xl border border-[#e8d7af] px-5 py-3.5 font-semibold text-white hover:bg-[rgba(255,255,255,0.08)]"
            >
              Telefon
            </a>
          </div>
        </article>
      </section>

      <section className="mb-10">
        <div className="grid gap-5 md:grid-cols-3">
          <article className="overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_16px_34px_rgba(36,49,44,0.06)]">
            <Image
              src="/images/hali-yikama1.jpg"
              alt={`${currentPage.areaName} halı yıkama örneği`}
              width={500}
              height={320}
              className="h-56 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-[var(--foreground)]">
                Halı Yıkama
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                Bölgeye özel düzenli servis akışıyla hijyen odaklı temizlik.
              </p>
            </div>
          </article>

          <article className="overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_16px_34px_rgba(36,49,44,0.06)]">
            <Image
              src="/images/koltuk-yikama.png"
              alt={`${currentPage.areaName} koltuk yıkama örneği`}
              width={500}
              height={320}
              className="h-56 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-[var(--foreground)]">
                Koltuk Yıkama
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                Günlük kullanıma bağlı kir ve toz için pratik temizlik çözümleri.
              </p>
            </div>
          </article>

          <article className="overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_16px_34px_rgba(36,49,44,0.06)]">
            <Image
              src="/images/stor-yikama.png"
              alt={`${currentPage.areaName} stor perde yıkama örneği`}
              width={500}
              height={320}
              className="h-56 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-[var(--foreground)]">
                Perde / Stor Yıkama
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                Kumaş yapısına uygun, daha düzenli ve güven veren temizlik akışı.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="mb-10 rounded-[30px] border border-[var(--border)] bg-[rgba(255,253,248,0.92)] p-6 shadow-[0_18px_40px_rgba(36,49,44,0.06)] md:p-8">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              İç linkler
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              Servis bölgeleri ve geçiş sayfaları
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-[var(--muted)]">
            {businessName}, {areas.join(", ")} bölgelerinde hizmet verir.
            Bölgeye özel sayfalara geçerek içerikleri karşılaştırabilirsiniz.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {relatedPages.map((page) => (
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

      <section className="mb-10 grid gap-6 md:grid-cols-2">
        <article className="rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_16px_34px_rgba(36,49,44,0.06)]">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            İletişim
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Bize kolayca ulaşın
          </h2>
          <div className="mt-5 space-y-2 text-[var(--foreground)]">
            {phoneNumbers.map((phone) => (
              <p key={phone} className="text-lg font-medium">
                {phone}
              </p>
            ))}
          </div>
          <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{address}</p>
          <div className="mt-5">
            <SocialLinks size={32} />
          </div>
        </article>

        <article className="rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_16px_34px_rgba(36,49,44,0.06)]">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Neden bizi tercih etmelisiniz?
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Yerel işletme disipliniyle hizmet
          </h2>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-[var(--muted)]">
            <li>Zamanında teslimat</li>
            <li>Profesyonel ekipman</li>
            <li>Bölgelere düzenli servis</li>
            <li>WhatsApp üzerinden hızlı bilgi alma</li>
          </ul>
        </article>
      </section>

      <div className="flex justify-center">
        <SocialLinks />
      </div>

      <StickyWhatsAppButton href={whatsappHref} />
    </main>
  );
}
