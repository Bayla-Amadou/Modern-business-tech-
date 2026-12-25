"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { FormContent } from "@/content/types";
import { invalid, read, type Request, type RequiredField } from "@/lib/contact";

type State = "idle" | "sending" | "sent" | "failed";

export function ContactForm({ f, email, whatsapp }: { f: FormContent; email: string; whatsapp: string }) {
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);
  const [state, setState] = useState<State>("idle");
  const [bad, setBad] = useState<RequiredField[]>([]);
  const [last, setLast] = useState<Request | null>(null);

  // Présélectionne le type de projet quand on arrive d'une page de service.
  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get("projet");
    const select = form.current?.elements.namedItem("type") as HTMLSelectElement | null;
    if (select && !select.value && f.type.options.some((o) => o.value === type)) select.value = type!;
  }, [f]);

  useEffect(() => {
    if (state === "sent") done.current?.focus();
  }, [state]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const el = e.currentTarget;
    const data = new FormData(el);
    const request = read(data);
    const errors = invalid(request);
    setBad(errors);
    if (errors.length) {
      (el.elements.namedItem(errors[0]) as HTMLElement).focus();
      return;
    }
    setLast(request);
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...request, website: data.get("website") }),
      });
      setState(res.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  }

  if (state === "sent") {
    return (
      <div className="form sent">
        <h2 ref={done} tabIndex={-1}>{f.success.title}</h2>
        <p>{f.success.text}</p>
        <button type="button" className="button outline" onClick={() => setState("idle")}>
          {f.success.again}
        </button>
      </div>
    );
  }

  const label = f.type.options.find((o) => o.value === last?.type)?.label ?? "";
  const text = last
    ? [`${f.goal.label} : ${last.goal}`, `${f.name} : ${last.name}`, ...(last.company ? [`${f.company} : ${last.company}`] : []), `${f.email} : ${last.email}`, ...(last.phone ? [`${f.phone} : ${last.phone}`] : []), `${f.type.label} : ${label}`, "", last.message].join("\n")
    : "";

  const attrs = (name: RequiredField) => ({
    id: name,
    name,
    required: true,
    "aria-invalid": bad.includes(name) || undefined,
    "aria-describedby": bad.includes(name) ? `${name}-error` : undefined,
  });
  const error = (name: RequiredField) =>
    bad.includes(name) && (
      <p className="error" id={`${name}-error`}>{f.errors[name]}</p>
    );
  const optional = <span className="muted"> ({f.optional})</span>;

  return (
    <form ref={form} className="form" method="post" action="/api/contact" noValidate onSubmit={submit}>
      <fieldset className="choice">
        <legend>{f.goal.label}</legend>
        {f.goal.options.map((o, i) => (
          <label key={o}>
            <input type="radio" name="goal" value={o} defaultChecked={i === 0} />
            <span>{o}</span>
          </label>
        ))}
      </fieldset>
      <div className="pair">
        <div>
          <label htmlFor="name">{f.name}</label>
          <input type="text" autoComplete="name" {...attrs("name")} />
          {error("name")}
        </div>
        <div>
          <label htmlFor="company">{f.company}{optional}</label>
          <input type="text" id="company" name="company" autoComplete="organization" />
        </div>
      </div>
      <div className="pair">
        <div>
          <label htmlFor="email">{f.email}</label>
          <input type="email" autoComplete="email" {...attrs("email")} />
          {error("email")}
        </div>
        <div>
          <label htmlFor="phone">{f.phone}{optional}</label>
          <input type="tel" id="phone" name="phone" autoComplete="tel" />
        </div>
      </div>
      <div>
        <label htmlFor="type">{f.type.label}</label>
        <select defaultValue="" {...attrs("type")}>
          <option value="" disabled>{f.type.placeholder}</option>
          {f.type.options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        {error("type")}
      </div>
      <div>
        <label htmlFor="message">{f.message}</label>
        <p className="hint" id="message-hint">{f.messageHint}</p>
        <textarea rows={6} {...attrs("message")} aria-describedby={bad.includes("message") ? "message-hint message-error" : "message-hint"} />
        {error("message")}
      </div>
      <div className="trap" aria-hidden="true">
        <label htmlFor="website">Ne pas remplir</label>
        <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" className="button" aria-disabled={state === "sending"}>
        {state === "sending" ? f.sending : f.submit}
      </button>
      <div role="alert">
        {state === "failed" && (
          <div className="failed">
            <p>{f.failure}</p>
            <a className="link" href={`mailto:${email}?subject=${encodeURIComponent(label)}&body=${encodeURIComponent(text)}`}>{f.sendByEmail}</a>
            {whatsapp && (
              <a className="link" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`}>{f.sendByWhatsapp}</a>
            )}
          </div>
        )}
      </div>
      <p className="muted small-text">{f.privacy}</p>
    </form>
  );
}
