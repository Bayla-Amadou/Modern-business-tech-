"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Props = {
  home: string;
  contact: string;
  links: { href: string; label: string }[];
  labels: { menu: string; close: string; nav: string; discuss: string; home: string };
};

export function Header({ home, contact, links, labels }: Props) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="wrap header-in">
        <Link href={home} className="wordmark" aria-label={`MBTG Lab, ${labels.home}`} onClick={close}>
          MBTG <span>Lab</span>
        </Link>
        <button ref={button} type="button" className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? labels.close : labels.menu}
        </button>
        <nav id="menu" className={open ? "nav open" : "nav"} aria-label={labels.nav}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined} onClick={close}>
              {l.label}
            </Link>
          ))}
          <Link href={contact} className="button small" aria-current={path === contact ? "page" : undefined} onClick={close}>
            {labels.discuss}
          </Link>
        </nav>
      </div>
    </header>
  );
}
