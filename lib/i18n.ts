import { fr } from "@/content/fr";
import type { Content } from "@/content/types";

/**
 * Pour ajouter l'anglais : créer content/en.ts (même type Content), l'ajouter ici,
 * puis créer app/(en)/en/ sur le modèle de app/(fr)/. Voir README.
 */
export const locales = ["fr"] as const;
export type Locale = (typeof locales)[number];

const contents: Record<Locale, Content> = { fr };

export const getContent = (locale: Locale) => contents[locale];
