import { ServiceAreaPage } from "../components/ServiceAreaPage";
import { buildMetadata } from "../lib/site";

export const metadata = buildMetadata({
  title: "Canik Halı Yıkama",
  description:
    "Canik halı yıkama, koltuk yıkama, perde ve stor yıkama hizmeti. Hızlı servis ve uygun fiyat.",
  path: "/canik-hali-yikama",
});

export default function Page() {
  return <ServiceAreaPage currentPath="/canik-hali-yikama" />;
}
