import Link from "next/link";
import { getContent, type Locale } from "@/lib/i18n";
import { site, whatsappUrl } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import { HeroDemo, ServiceDemo } from "./Demos";
import { Closing, PageHead } from "./Shell";
import { Visual } from "./Visual";

type P = { locale: Locale };

export function HomePage({ locale }: P) {
  const t = getContent(locale);
  return (
    <>
      <section className="wrap hero">
        <div>
          <h1>{t.home.title}</h1>
          <p className="lede">{t.home.intro}</p>
          <div className="actions">
            <Link href={t.routes.services} className="button">
              {t.home.primary}
            </Link>
            <Link href={t.routes.contact} className="button outline">
              {t.ui.discuss}
            </Link>
          </div>
        </div>
        <HeroDemo d={t.demo} />
      </section>

      <section className="wrap band split">
        <div className="section-head">
          <h2>{t.home.services.title}</h2>
          <p>{t.home.services.intro}</p>
          <Link href={t.routes.services} className="link">
            {t.home.services.more}
          </Link>
        </div>
        <ul className="rows">
          {t.services.items.map((s) => (
            <li key={s.id}>
              <Link href={`${t.routes.services}#${s.id}`}>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
                <p className="muted">{s.examples.map((e) => e.title).join(", ")}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap band">
        <div className="section-head wide">
          <h2>{t.home.work.title}</h2>
          <div>
            <p>{t.home.work.intro}</p>
            <Link href={t.routes.work} className="link">
              {t.home.work.more}
            </Link>
          </div>
        </div>
        <ul className="work-grid">
          {t.work.items.map((w) => (
            <li key={w.slug}>
              <Link href={`${t.routes.work}#${w.slug}`}>
                <Visual image={w.image} name={w.name} pending={t.ui.imagePending} sizes="(min-width: 800px) 33vw, 100vw" />
                <h3>{w.name}</h3>
                <p className="muted">{w.kind}</p>
                <ul className="list">
                  {w.delivered.slice(0, 3).map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="soft">
        <div className="wrap band split">
          <div className="section-head">
            <h2>{t.home.projects.title}</h2>
            <p>{t.home.projects.intro}</p>
            <Link href={t.routes.projects} className="link">
              {t.home.projects.more}
            </Link>
          </div>
          <ul className="rows">
            {t.projects.items.map((p) => (
              <li key={p.slug}>
                <Link href={`${t.routes.projects}#${p.slug}`}>
                  <h3>
                    {p.name} <span className="tag">{p.status}</span>
                  </h3>
                  <p>{p.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Closing locale={locale} />
    </>
  );
}

export function ServicesPage({ locale }: P) {
  const t = getContent(locale);
  return (
    <>
      <PageHead title={t.services.title} intro={t.services.intro} />
      {t.services.items.map((s) => (
        <section key={s.id} id={s.id} className="wrap service">
          <div>
            <h2>{s.title}</h2>
            <p className="big">{s.summary}</p>
            <p>{s.detail}</p>
            <Link href={`${t.routes.contact}?projet=${s.id}`} className="button">
              {s.cta}
            </Link>
          </div>
          <ServiceDemo id={s.id} d={t.demo} />
          <dl className="examples">
            {s.examples.map((e) => (
              <div key={e.title}>
                <dt>{e.title}</dt>
                <dd>{e.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <Closing locale={locale} />
    </>
  );
}

export function WorkPage({ locale }: P) {
  const t = getContent(locale);
  return (
    <>
      <PageHead title={t.work.title} intro={t.work.intro} />
      {t.work.items.map((w) => (
        <article key={w.slug} id={w.slug} className="wrap case">
          <Visual image={w.image} name={w.name} pending={t.ui.imagePending} sizes="(min-width: 1200px) 1120px, 100vw" />
          <div className="case-text">
            <div>
              <h2>{w.name}</h2>
              <p className="muted">{w.kind}</p>
              <p className="big">{w.summary}</p>
              {w.url && (
                <a href={w.url} className="link" target="_blank" rel="noopener">
                  {t.ui.visit}
                  <span className="sr"> {w.name} ({t.ui.newTab})</span>
                </a>
              )}
            </div>
            <div>
              <h3>{t.ui.delivered}</h3>
              <ul className="list">
                {w.delivered.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      ))}
      <Closing locale={locale} />
    </>
  );
}

export function ProjectsPage({ locale }: P) {
  const t = getContent(locale);
  return (
    <>
      <PageHead title={t.projects.title} intro={t.projects.intro} />
      {t.projects.items.map((p) => (
        <article key={p.slug} id={p.slug} className="wrap project">
          <Visual image={p.image} name={p.name} pending={t.ui.imagePending} sizes="(min-width: 800px) 50vw, 100vw" />
          <div>
            <h2>{p.name}</h2>
            <p>
              <span className="tag">{p.status}</span>
            </p>
            <p className="big">{p.summary}</p>
            {p.detail.map((d) => (
              <p key={d}>{d}</p>
            ))}
            <Link href={t.routes.contact} className="link">
              {t.projects.cta}
            </Link>
          </div>
        </article>
      ))}
      <Closing locale={locale} />
    </>
  );
}

export function AboutPage({ locale }: P) {
  const { about: a } = getContent(locale);
  return (
    <>
      <PageHead title={a.title} intro={a.intro} />
      <div className="wrap about">
        {[a.group, a.lab, a.vision].map((s) => (
          <section key={s.title} className="split">
            <h2>{s.title}</h2>
            <div>
              {s.text.map((p) => (
                <p key={p} className="big">{p}</p>
              ))}
            </div>
          </section>
        ))}
        <section className="split">
          <h2>{a.method.title}</h2>
          <ol className="steps">
            {a.method.steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
      <Closing locale={locale} />
    </>
  );
}

export function ContactPage({ locale }: P) {
  const t = getContent(locale);
  const wa = whatsappUrl(t.ui.whatsappMessage);
  return (
    <div className="wrap contact">
      <div>
        <h1>{t.contact.title}</h1>
        <p className="lede">{t.contact.intro}</p>
        <div className="direct">
          <p>{t.contact.direct}</p>
          {wa ? (
            <a href={wa} className="button outline">{t.ui.whatsapp}</a>
          ) : (
            <span className="button outline off">{t.ui.whatsappPending}</span>
          )}
          <a href={`mailto:${site.email}`} className="link">{site.email}</a>
        </div>
      </div>
      <ContactForm f={t.contact.form} email={site.email} whatsapp={site.whatsapp} />
    </div>
  );
}
