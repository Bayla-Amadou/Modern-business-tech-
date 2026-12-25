import { ContactPage } from "@/components/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("fr", "contact");

export default function Page() {
  return <ContactPage locale="fr" />;
}
