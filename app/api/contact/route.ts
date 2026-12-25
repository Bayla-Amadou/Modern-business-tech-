import { fr } from "@/content/fr";
import { invalid, read } from "@/lib/contact";
import { site } from "@/lib/site";

/** Reçoit le formulaire de contact et l'envoie par e-mail avec Resend. */
export async function POST(req: Request) {
  const json = req.headers.get("content-type")?.includes("application/json");
  let data: { get(key: string): unknown };
  try {
    data = json ? new Map(Object.entries((await req.json()) ?? {})) : await req.formData();
  } catch {
    return Response.json({ error: "format" }, { status: 400 });
  }

  // Sans JavaScript, le navigateur affiche directement la réponse : on renvoie alors du texte.
  const { success, failure } = fr.contact.form;
  const reply = (status: number, body: object) =>
    json ? Response.json(body, { status }) : new Response(status === 200 ? success.title : `${failure} ${site.email}`, { status });

  // Champ invisible rempli : robot. On répond comme si tout allait bien.
  if (data.get("website")) return reply(200, { ok: true });

  const r = read(data);
  const errors = invalid(r);
  if (errors.length) return reply(422, { error: "invalid", fields: errors });

  const { RESEND_API_KEY: key, CONTACT_FROM: from } = process.env;
  if (!key || !from) {
    // Ne jamais annoncer un envoi réussi si rien n'est parti.
    console.error("Contact : RESEND_API_KEY ou CONTACT_FROM manquant, demande non envoyée.");
    return reply(503, { error: "not_configured" });
  }

  const type = fr.contact.form.type.options.find((o) => o.value === r.type)?.label ?? r.type;
  const text = [
    `Souhait : ${r.goal || "-"}`,
    `Nom : ${r.name}`,
    `Entreprise : ${r.company || "-"}`,
    `E-mail : ${r.email}`,
    `Téléphone / WhatsApp : ${r.phone || "-"}`,
    `Type de projet : ${type}`,
    "",
    r.message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: process.env.CONTACT_TO || site.email,
        reply_to: r.email,
        subject: `${r.goal || "Demande"} : ${type}, ${r.company || r.name}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend a répondu ${res.status}`);
  } catch (e) {
    console.error("Contact : échec de l'envoi.", e);
    return reply(502, { error: "delivery" });
  }
  return reply(200, { ok: true });
}
