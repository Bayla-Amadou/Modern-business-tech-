import type { Demo, ServiceId } from "@/content/types";

/* Maquettes de démonstration : décoratives, donc décrites par leur légende. */

function Chat({ d }: { d: Demo }) {
  return (
    <div className="demo-panel demo-chat">
      <p className="demo-bar">{d.chat.title}</p>
      <p className="bubble in">{d.chat.client}</p>
      <p className="bubble out">{d.chat.bot}</p>
      <p className="bubble in">{d.chat.reply}</p>
      <p className="bubble out">{d.chat.confirm}</p>
    </div>
  );
}

function Request({ d }: { d: Demo }) {
  return (
    <div className="demo-panel demo-request">
      <p className="demo-bar">
        {d.request.title}
        <span className="tag">{d.request.status}</span>
      </p>
      {d.request.rows.map(([k, v]) => (
        <p key={k} className="demo-row">
          <span>{k}</span>
          <span>{v}</span>
        </p>
      ))}
    </div>
  );
}

function Site({ d }: { d: Demo }) {
  return (
    <div className="demo-panel demo-site">
      <p className="demo-site-nav">
        <strong>{d.site.brand}</strong>
        <span>{d.site.nav.join("   ")}</span>
      </p>
      <p className="demo-site-title">{d.site.title}</p>
      <p>{d.site.text}</p>
      <div className="demo-site-form">
        {d.site.fields.map(([k, v]) => (
          <p key={k}>
            <span>{k}</span>
            {v}
          </p>
        ))}
        <p className="demo-button">{d.site.button}</p>
      </div>
    </div>
  );
}

function App({ d }: { d: Demo }) {
  return (
    <div className="demo-panel demo-app">
      <p className="demo-bar">{d.app.title}</p>
      <p className="demo-tabs">
        {d.app.tabs.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </p>
      {[d.app.head, ...d.app.rows].map((row, i) => (
        <p key={row[0]} className={i ? "demo-line" : "demo-line head"}>
          {row.map((cell) => (
            <span key={cell}>{cell}</span>
          ))}
        </p>
      ))}
    </div>
  );
}

export function HeroDemo({ d }: { d: Demo }) {
  return (
    <figure className="demo demo-hero">
      <div className="demo-stage" aria-hidden="true">
        <Chat d={d} />
        <Request d={d} />
      </div>
      <figcaption>{d.caption}</figcaption>
    </figure>
  );
}

export function ServiceDemo({ id, d }: { id: ServiceId; d: Demo }) {
  const View = { sites: Site, automatisation: Chat, logiciels: App }[id];
  return (
    <figure className="demo">
      <div className="demo-stage" aria-hidden="true">
        <View d={d} />
      </div>
      <figcaption>{d.caption}</figcaption>
    </figure>
  );
}
