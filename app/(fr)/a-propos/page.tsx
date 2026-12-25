import { AboutPage } from "@/components/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("fr", "about");

export default function Page() {
  return <AboutPage locale="fr" />;
}
