import { ServiceAreaPage } from "../components/ServiceAreaPage";
import { buildMetadata } from "../lib/site";

export const metadata = buildMetadata({
  title: "İlkadım Halı Yıkama",
  description:
    "İlkadım halı yıkama, koltuk yıkama, perde ve stor yıkama hizmeti. Hızlı servis ve uygun fiyat.",
  path: "/ilkadim-hali-yikama",
});

export default function Page() {
  return <ServiceAreaPage currentPath="/ilkadim-hali-yikama" />;
}
