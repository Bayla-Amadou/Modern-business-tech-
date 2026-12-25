import { ProjectsPage } from "@/components/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("fr", "projects");

export default function Page() {
  return <ProjectsPage locale="fr" />;
}
