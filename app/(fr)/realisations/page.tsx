import { WorkPage } from "@/components/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("fr", "work");

export default function Page() {
  return <WorkPage locale="fr" />;
}
