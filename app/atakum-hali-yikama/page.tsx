import { ServiceAreaPage } from "../components/ServiceAreaPage";
import { buildMetadata } from "../lib/site";

export const metadata = buildMetadata({
  title: "Atakum Halı Yıkama",
  description:
    "Atakum halı yıkama, koltuk yıkama, perde ve stor yıkama hizmeti. Hızlı servis ve uygun fiyat.",
  path: "/atakum-hali-yikama",
});

export default function Page() {
  return <ServiceAreaPage currentPath="/atakum-hali-yikama" />;
}
