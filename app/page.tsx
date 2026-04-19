import Image from "next/image";
import Link from "next/link";

import { AreaNavigation } from "./components/AreaNavigation";
import { SocialLinks } from "./components/SocialLinks";
import { StickyWhatsAppButton } from "./components/StickyWhatsAppButton";
import {
  address,
  buildMetadata,
  businessName,
  phoneNumbers,
  servicePages,
  telLinks,
  whatsappLinks,
} from "./lib/site";

export const metadata = buildMetadata({
  title: "Samsun Halı Yıkama",
  description:
    "Samsun Mutlu Halı Yıkama; Samsun merkez, Atakum, İlkadım, Canik ve Tekkeköy bölgelerinde halı yıkama hizmeti sunar.",
  path: "/",
});

const serviceItems = [
  {
    title: "Halı Yıkama",
    description: "Derin temizlik, kontrollü kurutma ve düzenli teslimat.",
    image: "/images/hali-yikama1.jpg",
    alt: "Halı yıkama hizmeti",
  },
  {
    title: "Koltuk Yıkama",
    description: "Evde kullanım yoğunluğuna uygun profesyonel koltuk temizliği.",
    image: "/images/koltuk-yikama.png",
    alt: "Koltuk yıkama hizmeti",
  },
  {
    title: "Perde / Stor Yıkama",
    description: "Stor ve perde sistemlerine uygun nazik ve etkili temizlik.",
    image: "/images/stor-yikama.png",
    alt: "Perde ve stor yıkama hizmeti",
  },
  {
    title: "Yorgan / Battaniye",
    description: "Hacimli ev tekstillerinde hijyen odaklı yıkama ve teslimat.",
    image: "/images/yorgan-yikama.png",
    alt: "Yorgan ve battaniye yıkama hizmeti",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-5 md:px-6 md:py-8">
      <header className="mb-6 rounded-[30px] border border-[var(--border)] bg-[rgba(255,253,248,0.84)] px-5 py-4 shadow-[0_18px_40px_rgba(36,49,44,0.06)] backdrop-blur md:px-7">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-[var(--surface)] p-2 shadow-[0_10px_24px_rgba(36,49,44,0.08)]">
              <Image
                src="/images/logo.png"
                alt={`${businessName} logosu`}
                width={74}
                height={74}
              />
            </div>

            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
                Yerel ve güvenilir hizmet
              </p>
              <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] md:text-3xl">
                {businessName}
              </h1>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Samsun halı yıkama, koltuk yıkama ve ev tekstili temizliği
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 md:justify-end">
            <div className="text-right text-sm text-[var(--muted)]">
              <p className="font-medium text-[var(--foreground)]">{phoneNumbers[0]}</p>
              <p>WhatsApp hatları aktif</p>
            </div>
            <SocialLinks size={30} />
          </div>
        </div>
      </header>

      <AreaNavigation extraLinks={[{ href: "/blog", label: "Blog" }]} />

      <section className="mb-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="overflow-hidden rounded-[34px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_22px_50px_rgba(36,49,44,0.08)] md:p-8">
          <div className="mb-4 inline-flex rounded-full bg-[var(--surface-strong)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
            Tekkeköy, İlkadım, Canik ve Atakum&apos;da servis
          </div>

          <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-[var(--foreground)] md:text-5xl">
            Evinize uygun, düzenli ve güven veren temizlik hizmeti
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted)] md:text-lg">
            Halı yıkama, koltuk yıkama, perde / stor yıkama ve yorgan /
            battaniye yıkama hizmetlerimizle Samsun&apos;da hızlı teslimat ve temiz
            sonuç sunuyoruz. Yerel bir işletme olarak iletişimi kolay, süreci
            net ve hizmet kalitesi istikrarlı tutuyoruz.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappLinks.mobile1}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-2xl bg-[var(--primary)] px-5 py-3.5 text-center font-semibold text-white shadow-[0_16px_30px_rgba(31,77,58,0.22)] hover:bg-[var(--primary-dark)]"
            >
              WhatsApp 0541 238 40 12
            </a>

            <a
              href={whatsappLinks.mobile2}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-2xl border border-[var(--border)] bg-white px-5 py-3.5 text-center font-semibold text-[var(--foreground)] hover:border-[var(--accent)] hover:bg-[var(--surface-strong)]"
            >
              WhatsApp 0505 238 40 12
            </a>

            <a
              href={telLinks.landline}
              className="inline-flex items-center justify-center rounded-2xl border border-[var(--foreground)] px-5 py-3.5 text-center font-semibold text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-white"
            >
              Hemen Ara
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-[var(--surface-strong)] p-4">
              <p className="text-sm text-[var(--muted)]">Hızlı geri dönüş</p>
              <p className="mt-1 text-lg font-semibold text-[var(--foreground)]">
                WhatsApp üzerinden kolay iletişim
              </p>
            </div>
            <div className="rounded-2xl bg-[var(--surface-strong)] p-4">
              <p className="text-sm text-[var(--muted)]">Yerel servis ağı</p>
              <p className="mt-1 text-lg font-semibold text-[var(--foreground)]">
                Samsun ve çevre ilçelere düzenli hizmet
              </p>
            </div>
            <div className="rounded-2xl bg-[var(--surface-strong)] p-4">
              <p className="text-sm text-[var(--muted)]">Güven veren süreç</p>
              <p className="mt-1 text-lg font-semibold text-[var(--foreground)]">
                Temizlikten teslimata net hizmet akışı
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6">
          <div className="overflow-hidden rounded-[34px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_22px_50px_rgba(36,49,44,0.08)]">
            <Image
              src="/images/hero.jpg"
              alt="Halı yıkama"
              width={900}
              height={600}
              className="h-[280px] w-full object-cover md:h-[340px]"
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

      <section className="mb-10 rounded-[34px] border border-[var(--border)] bg-[rgba(255,253,248,0.92)] p-6 shadow-[0_18px_40px_rgba(36,49,44,0.06)] md:p-8">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Bölge sayfaları
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              Hizmet bölgelerini ayrı ayrı inceleyin
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-[var(--muted)]">
            Her sayfada bölgeye özel açıklamalar, güçlü iç linkler ve görünür
            iletişim alanları bulunur.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {servicePages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className="group rounded-[26px] border border-[var(--border)] bg-white p-5 shadow-[0_12px_28px_rgba(36,49,44,0.05)] hover:-translate-y-0.5 hover:border-[var(--accent)] hover:shadow-[0_18px_36px_rgba(36,49,44,0.09)]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Hizmet alanı
              </p>
              <h3 className="mt-3 text-xl font-semibold text-[var(--foreground)]">
                {page.heading}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                {page.shortDescription}
              </p>
              <span className="mt-5 inline-flex text-sm font-semibold text-[var(--primary)]">
                Sayfaya git
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Hizmetler
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              Temizlik ihtiyaçlarınız için düzenli hizmet başlıkları
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-[var(--muted)]">
            Görseller korunarak daha düzenli kart yapısına alındı. Böylece hem
            mobilde hem masaüstünde daha profesyonel görünür.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {serviceItems.map((item) => (
            <article
              key={item.title}
              className="overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_16px_34px_rgba(36,49,44,0.06)]"
            >
              <Image
                src={item.image}
                alt={item.alt}
                width={300}
                height={220}
                className="h-52 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-xl font-semibold text-[var(--foreground)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_16px_34px_rgba(36,49,44,0.06)] md:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            İç link yapısı
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            SEO dostu sayfa akışı
          </h2>
          <p className="mt-4 text-base leading-7 text-[var(--muted)]">
            Ana servis sayfamız olan{" "}
            <Link
              href="/samsun-hali-yikama"
              className="font-semibold text-[var(--primary)] underline"
            >
              Samsun halı yıkama
            </Link>{" "}
            sayfasından tüm bölge sayfalarına geçebilir;{" "}
            <Link
              href="/atakum-hali-yikama"
              className="font-semibold text-[var(--primary)] underline"
            >
              Atakum
            </Link>
            ,{" "}
            <Link
              href="/ilkadim-hali-yikama"
              className="font-semibold text-[var(--primary)] underline"
            >
              İlkadım
            </Link>
            ,{" "}
            <Link
              href="/canik-hali-yikama"
              className="font-semibold text-[var(--primary)] underline"
            >
              Canik
            </Link>{" "}
            ve{" "}
            <Link
              href="/tekkekoy-hali-yikama"
              className="font-semibold text-[var(--primary)] underline"
            >
              Tekkeköy
            </Link>{" "}
            sayfaları arasında içerik bütünlüğü korunur.
          </p>
        </div>

        <div className="rounded-[30px] bg-[var(--primary)] p-6 text-white shadow-[0_24px_50px_rgba(31,77,58,0.18)] md:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#e8d7af]">
            Hemen iletişime geçin
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            Bölgeniz için hızlı bilgi alın
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#d7e5de] md:text-base">
            WhatsApp üzerinden servis bilgisi, fiyat ve teslimat süreci hakkında
            hızlı geri dönüş alabilirsiniz.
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
              href={telLinks.landline}
              className="inline-flex items-center justify-center rounded-2xl border border-[#e8d7af] px-5 py-3.5 font-semibold text-white hover:bg-[rgba(255,255,255,0.08)]"
            >
              0362 266 63 23
            </a>
          </div>
        </div>
      </section>

      <section className="rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_16px_34px_rgba(36,49,44,0.06)] md:p-8">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              İletişim
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              Samsun Mutlu Halı Yıkama ile iletişim
            </h2>
            <div className="mt-5 grid gap-2 text-base text-[var(--foreground)]">
              {phoneNumbers.map((phone) => (
                <p key={phone} className="font-medium">
                  {phone}
                </p>
              ))}
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-[var(--muted)]">
              {address}
            </p>
          </div>

          <div className="flex justify-start md:justify-end">
            <SocialLinks />
          </div>
        </div>
      </section>

      <StickyWhatsAppButton />
    </main>
  );
}
