import { ServiceAreaPage } from "../components/ServiceAreaPage";
import { buildMetadata } from "../lib/site";

export const metadata = buildMetadata({
  title: "Samsun Halı Yıkama",
  description:
    "Samsun halı yıkama, koltuk yıkama, stor perde ve yorgan temizliği hizmeti. Tekkeköy, İlkadım, Canik ve Atakum bölgelerine servis.",
  path: "/samsun-hali-yikama",
});

export default function SamsunHaliYikamaPage() {
  return <ServiceAreaPage currentPath="/samsun-hali-yikama" />;
}
