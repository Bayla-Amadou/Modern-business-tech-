/** Coordonnées et réglages communs à toutes les langues. */
const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

export const site = {
  name: "MBTG Lab",
  group: "MBTG Group",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  indexable: process.env.SITE_INDEXABLE === "true",
  email: "sales@mbtg.info",
  /** Chiffres uniquement. Vide tant que le numéro n'est pas renseigné. */
  whatsapp,
};

export function whatsappUrl(text: string) {
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : null;
}
