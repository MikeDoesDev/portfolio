"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export interface AccordionItem {
  /** Anchor id, so chips and links elsewhere on the page can open this entry. */
  id: string;
  title: string; subtitle: string; meta: string; body: string;
  /** Logo tiles and the timeline line only appear in the "logos" variant. */
  logo?: string; initials?: string;
  /** href is set when the chip ties this entry to another one on the page. */
  chips: { label: string; href?: string; title?: string }[];
  links: { label: string; href: string; external?: boolean }[];
}

// Shared by Experience, Projects, and Websites, after camstone.vercel.app: one
// entry open at a time, panels animating through a 0fr/1fr grid row in
// globals.css, closed panels inert. Arriving at an entry's #id opens it.
export default function Accordion({ items, variant = "plain" }: { items: AccordionItem[]; variant?: "logos" | "plain" }) {
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const sync = () => {
      const index = items.findIndex(item => `#${item.id}` === window.location.hash);
      if (index >= 0) setOpen(index);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [items]);

  return <div className={`xp-list${variant === "logos" ? " has-logos" : ""}`}>{items.map((item, index) => {
    const isOpen = open === index;
    return <div className="xp-item" id={item.id} data-open={isOpen || undefined} key={item.id}>
      <button type="button" className="xp-head" id={`${item.id}-head`} aria-expanded={isOpen} aria-controls={`${item.id}-panel`} onClick={() => setOpen(isOpen ? -1 : index)}>
        {variant === "logos" && <span className="xp-logo" aria-hidden="true">{item.logo ? <Image src={item.logo} alt="" width={48} height={48} /> : item.initials}</span>}
        <span className="xp-text">
          <span className="xp-top"><strong>{item.title}</strong><span className="xp-date">{item.meta}</span></span>
          <span className="xp-org">{item.subtitle}</span>
        </span>
        <svg className="xp-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      <div className="xp-panel" id={`${item.id}-panel`} role="region" aria-labelledby={`${item.id}-head`} inert={!isOpen}>
        <div><div className="xp-body">
          <p>{item.body}</p>
          {item.chips.length > 0 && <ul className="xp-chips">{item.chips.map(chip => <li key={chip.label}>{chip.href
            ? <a className="xp-chip is-used" href={chip.href} title={chip.title}>{chip.label}</a>
            : <span className="xp-chip">{chip.label}</span>}</li>)}</ul>}
          {item.links.length > 0 && <div className="xp-links">{item.links.map(link => link.external || link.href.startsWith("#")
            ? <a className="xp-related" key={link.href} href={link.href} {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{link.label} <span aria-hidden="true">{link.external ? "↗" : "→"}</span></a>
            : <Link className="xp-related" key={link.href} href={link.href}>{link.label} <span aria-hidden="true">→</span></Link>)}</div>}
        </div></div>
      </div>
    </div>;
  })}</div>;
}
