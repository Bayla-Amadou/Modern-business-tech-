/** Règles communes au formulaire (navigateur) et à la route d'envoi (serveur). */
export const fields = ["goal", "name", "company", "email", "phone", "type", "message"] as const;
export type Field = (typeof fields)[number];
export type Request = Record<Field, string>;
export type RequiredField = "name" | "email" | "type" | "message";

const max: Record<Field, number> = { goal: 60, name: 120, company: 160, email: 200, phone: 60, type: 60, message: 5000 };

export function read(data: { get(key: string): unknown }): Request {
  return Object.fromEntries(
    fields.map((f) => {
      const raw = data.get(f);
      let value = typeof raw === "string" ? raw.trim().slice(0, max[f]) : "";
      if (f !== "message") value = value.replace(/[\r\n]+/g, " ");
      return [f, value];
    }),
  ) as Request;
}

export function invalid(r: Request): RequiredField[] {
  const bad: RequiredField[] = [];
  if (!r.name) bad.push("name");
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(r.email)) bad.push("email");
  if (!r.type) bad.push("type");
  if (!r.message) bad.push("message");
  return bad;
}
