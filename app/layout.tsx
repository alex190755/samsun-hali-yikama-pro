import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { businessName, siteUrl } from "./lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: businessName,
    template: `%s | ${businessName}`,
  },
  description:
    "Samsun Mutlu Halı Yıkama; Tekkeköy, İlkadım, Canik ve Atakum bölgelerinde halı yıkama, koltuk yıkama, stor perde ve yorgan yıkama hizmeti sunar.",
  applicationName: businessName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/",
    siteName: businessName,
    title: businessName,
    description:
      "Samsun'da halı yıkama, koltuk yıkama, stor perde ve yorgan yıkama hizmeti.",
    images: [
      {
        url: "/images/hero.jpg",
        width: 900,
        height: 600,
        alt: "Samsun Mutlu Halı Yıkama hizmet görseli",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
