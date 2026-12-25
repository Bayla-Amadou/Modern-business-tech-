import type { MetadataRoute } from "next";
import { getContent, locales } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((l) => Object.values(getContent(l).routes).map((path) => ({ url: site.url + (path === "/" ? "" : path) })));
}
