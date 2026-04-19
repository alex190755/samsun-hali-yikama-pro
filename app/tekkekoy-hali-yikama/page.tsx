import { ServiceAreaPage } from "../components/ServiceAreaPage";
import { buildMetadata } from "../lib/site";

export const metadata = buildMetadata({
  title: "Tekkeköy Halı Yıkama",
  description:
    "Tekkeköy halı yıkama, koltuk yıkama, perde ve stor yıkama hizmeti. Hızlı servis ve uygun fiyat.",
  path: "/tekkekoy-hali-yikama",
});

export default function Page() {
  return <ServiceAreaPage currentPath="/tekkekoy-hali-yikama" />;
}
