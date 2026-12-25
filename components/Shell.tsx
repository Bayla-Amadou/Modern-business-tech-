import Link from "next/link";
import type { ReactNode } from "react";
import { getContent, type Locale } from "@/lib/i18n";
import { site, whatsappUrl } from "@/lib/site";
import { Header } from "./Header";

/** Structure commune à toutes les pages d'une langue. */
export function Shell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = getContent(locale);
  const wa = whatsappUrl(t.ui.whatsappMessage);
  const links = t.nav.map((n) => ({ href: t.routes[n.page], label: n.label }));

  return (
    <html lang={t.lang}>
      <body>
        <a className="skip" href="#contenu">
          {t.ui.skip}
        </a>
        <Header
          home={t.routes.home}
          contact={t.routes.contact}
          links={links}
          labels={{ menu: t.ui.menu, close: t.ui.close, nav: t.ui.mainNav, discuss: t.ui.discuss, home: t.ui.home }}
        />
        <main id="contenu" tabIndex={-1}>
          {children}
        </main>
        <footer className="footer">
          <div className="wrap footer-in">
            <div>
              <p className="wordmark">
                MBTG <span>Lab</span>
              </p>
              <p>{t.ui.footer}</p>
            </div>
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
            <ul>
              <li>
                <Link href={t.routes.contact}>{t.meta.contact.title}</Link>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              {wa && (
                <li>
                  <a href={wa}>WhatsApp</a>
                </li>
              )}
            </ul>
            <p className="legal">© {new Date().getFullYear()} {site.group}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}

export function Closing({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  return (
    <section className="closing">
      <div className="wrap closing-in">
        <div>
          <h2>{t.closing.title}</h2>
          <p>{t.closing.text}</p>
        </div>
        <Link href={t.routes.contact} className="button invert">
          {t.ui.discuss}
        </Link>
      </div>
    </section>
  );
}

export function PageHead({ title, intro }: { title: string; intro: string }) {
  return (
    <div className="wrap page-head">
      <h1>{title}</h1>
      <p className="lede">{intro}</p>
    </div>
  );
}
