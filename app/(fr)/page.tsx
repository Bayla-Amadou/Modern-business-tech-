import { HomePage } from "@/components/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("fr", "home");

export default function Page() {
  return <HomePage locale="fr" />;
}
