"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import Link from "next/link";

interface HeaderMenuProps {
  links: { href: string; label: string }[];
  cta: { href: string; label: string };
  menuLabel: string;
  /** Language switcher slot. */
  children?: ReactNode;
}

// Menu list + mobile toggle of the live site's header. Only the open/closed state is client-side.
export function HeaderMenu({ links, cta, menuLabel, children }: HeaderMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ul className={`nav-links${open ? " open" : ""}`}>
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
          </li>
        ))}
      </ul>
      {children}
      <Link className="btn btn--primary btn--sm desktop-only" href={cta.href}>{cta.label}</Link>
      <button
        className="nav-toggle"
        type="button"
        aria-label={menuLabel}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span /><span /><span />
      </button>
    </>
  );
}
