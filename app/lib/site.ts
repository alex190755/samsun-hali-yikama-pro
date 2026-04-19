import type { Metadata } from "next";

export const businessName = "Samsun Mutlu Halı Yıkama";
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const socialLinks = {
  instagram: "https://www.instagram.com/samsunmutluhaliyikama/",
  facebook: "https://www.facebook.com/samsunmutluhaliyikama",
} as const;

export const phoneNumbers = [
  "0362 266 63 23",
  "0541 238 40 12",
  "0505 238 40 12",
] as const;

export const telLinks = {
  landline: "tel:03622666323",
  mobile1: "tel:05412384012",
  mobile2: "tel:05052384012",
} as const;

export const whatsappLinks = {
  mobile1: "https://wa.me/905412384012",
  mobile2: "https://wa.me/905052384012",
  generic:
    "https://wa.me/905412384012?text=Merhaba%20bilgi%20almak%20istiyorum.",
} as const;

export const address =
  "19 Mayıs Sanayi Sitesi Ray Cad. No: 71 Kirazlık / Samsun";

export const areas = ["Tekkeköy", "İlkadım", "Canik", "Atakum"] as const;

export const servicePages = [
  {
    href: "/samsun-hali-yikama",
    title: "Samsun Halı Yıkama",
    navLabel: "Samsun",
    areaName: "Samsun",
    heading: "Samsun Halı Yıkama",
    shortDescription:
      "Samsun genelinde halı yıkama, koltuk yıkama, stor perde ve yorgan yıkama hizmetleri.",
    details:
      "Samsun Mutlu Halı Yıkama olarak Tekkeköy, İlkadım, Canik ve Atakum bölgelerine düzenli servis sağlıyor; halı, koltuk, perde ve yorgan temizliğinde hızlı teslimat sunuyoruz.",
    heroAlt: "Samsun halı yıkama hizmeti",
    whatsappMessage:
      "Merhaba Samsun halı yıkama hizmeti için bilgi almak istiyorum.",
  },
  {
    href: "/atakum-hali-yikama",
    title: "Atakum Halı Yıkama",
    navLabel: "Atakum",
    areaName: "Atakum",
    heading: "Atakum Halı Yıkama",
    shortDescription:
      "Atakum bölgesinde halı, koltuk, stor perde ve yorgan yıkama hizmeti.",
    details:
      "Atakum'da halıların dokusuna uygun yıkama, kontrollü kurutma ve zamanında teslimat süreçleriyle profesyonel temizlik hizmeti veriyoruz.",
    heroAlt: "Atakum halı yıkama",
    whatsappMessage:
      "Merhaba Atakum halı yıkama hizmeti için bilgi almak istiyorum.",
  },
  {
    href: "/ilkadim-hali-yikama",
    title: "İlkadım Halı Yıkama",
    navLabel: "İlkadım",
    areaName: "İlkadım",
    heading: "İlkadım Halı Yıkama",
    shortDescription:
      "İlkadım bölgesinde halı, koltuk, stor perde ve yorgan yıkama hizmeti.",
    details:
      "İlkadım'da halı tipine uygun temizlik işlemleri uyguluyor, hijyenik sonuç ve düzenli teslimat odaklı servis sunuyoruz.",
    heroAlt: "İlkadım halı yıkama",
    whatsappMessage:
      "Merhaba İlkadım halı yıkama hizmeti için bilgi almak istiyorum.",
  },
  {
    href: "/canik-hali-yikama",
    title: "Canik Halı Yıkama",
    navLabel: "Canik",
    areaName: "Canik",
    heading: "Canik Halı Yıkama",
    shortDescription:
      "Canik bölgesinde halı, koltuk, stor perde ve yorgan yıkama hizmeti.",
    details:
      "Canik'te her halının yapısına uygun yıkama süreci uyguluyor, ev tekstili temizliğinde hızlı servis ve temiz sonuç hedefliyoruz.",
    heroAlt: "Canik halı yıkama",
    whatsappMessage:
      "Merhaba Canik halı yıkama hizmeti için bilgi almak istiyorum.",
  },
  {
    href: "/tekkekoy-hali-yikama",
    title: "Tekkeköy Halı Yıkama",
    navLabel: "Tekkeköy",
    areaName: "Tekkeköy",
    heading: "Tekkeköy Halı Yıkama",
    shortDescription:
      "Tekkeköy bölgesinde halı, koltuk, stor perde ve yorgan yıkama hizmeti.",
    details:
      "Tekkeköy'de hızlı servis, uygun fiyat ve profesyonel ekipmanla halı temizliği, koltuk yıkama ve perde yıkama hizmeti veriyoruz.",
    heroAlt: "Tekkeköy halı yıkama",
    whatsappMessage:
      "Merhaba Tekkeköy halı yıkama hizmeti için bilgi almak istiyorum.",
  },
] as const;

export const pagePaths = ["/", ...servicePages.map((page) => page.href)] as const;

export function createWhatsAppLink(message: string) {
  return `https://wa.me/905412384012?text=${encodeURIComponent(message)}`;
}

export function buildMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: businessName,
      locale: "tr_TR",
      type: "website",
      images: [
        {
          url: "/images/hero.jpg",
          width: 900,
          height: 600,
          alt: `${title} için profesyonel halı yıkama hizmeti`,
        },
      ],
    },
  };
}
