import type { Metadata } from "next";
import type { PageKey } from "@/content/types";
import { getContent, type Locale } from "./i18n";
import { site } from "./site";

export function pageMetadata(locale: Locale, page: PageKey): Metadata {
  const t = getContent(locale);
  const { title, description } = t.meta[page];
  const path = t.routes[page];
  return {
    title: page === "home" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: t.ogLocale, type: "website" },
  };
}
