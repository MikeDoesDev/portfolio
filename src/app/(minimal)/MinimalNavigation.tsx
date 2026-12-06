"use client";

import { League_Spartan } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import styles from "./minimal.module.css";

// Chunky lowercase for the "amc" badge, after the Palace racing team logo.
const spartan = League_Spartan({ subsets: ["latin"], weight: "800", variable: "--font-monogram", display: "swap" });

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
] as const;

// camstone's nav: initials fade in once the name scrolls under the bar, a hairline
// border appears after the first scroll, an underline slides to the active section,
// and a 1px progress line runs along the bottom.
export default function MinimalNavigation() {
  const [active, setActive] = useState<string>("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const links = useRef<HTMLDivElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const bar = header.current;
      if (!bar) return;
      const maximum = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = maximum > 0 ? Math.min(1, Math.max(0, window.scrollY / maximum)) : 0;
      bar.style.setProperty("--progress", String(fraction));
      bar.toggleAttribute("data-scrolled", window.scrollY > 8);
      const name = document.getElementById("about-heading");
      bar.toggleAttribute("data-past-hero", !!name && name.getBoundingClientRect().bottom < 56);
      let current: string = "about";
      for (const { id } of sections) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 150) current = id;
      }
      if (fraction >= 0.999 && maximum > 0) current = "projects";
      setActive(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resize.disconnect();
    };
  }, []);

  // Slide the underline under whichever link is active.
  useEffect(() => {
    const link = links.current?.querySelector<HTMLAnchorElement>(`a[href="#${active}"]`);
    const line = indicator.current;
    if (!link || !line) return;
    line.style.left = `${link.offsetLeft}px`;
    line.style.width = `${link.offsetWidth}px`;
  }, [active]);

  return (
    <header ref={header} className={styles.header}>
      <nav className={styles.navInner} aria-label="Portfolio sections">
        <a className={`${spartan.variable} ${styles.monogram}`} href="#about" aria-label="Andrew Michael Coggins, back to top"><span>a</span><span>m</span><span>c</span></a>
        <div ref={links} className={styles.navLinks}>
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>
          ))}
          <span ref={indicator} className={styles.navIndicator} aria-hidden="true" />
        </div>
        <button type="button" className={styles.menuButton} aria-expanded={menuOpen} aria-controls="minimal-menu" aria-label="Menu" onClick={() => setMenuOpen(open => !open)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{menuOpen ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}</svg>
        </button>
      </nav>
      <div id="minimal-menu" className={styles.mobileMenu} data-open={menuOpen || undefined}>
        {sections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
      </div>
      <div className={styles.progress} aria-hidden="true" />
    </header>
  );
}
