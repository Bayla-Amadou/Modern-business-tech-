import { ServicesPage } from "@/components/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("fr", "services");

export default function Page() {
  return <ServicesPage locale="fr" />;
}
