"use client";

import { useEffect } from "react";

// Fades [data-reveal] elements up as they enter the viewport, as camstone does.
// Until this runs nothing is hidden, so the page reads fine without script, and
// reduced motion skips it entirely.
export default function Reveal() {
  useEffect(() => {
    const root = document.querySelector("[data-reveal-root]");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-shown", "");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -6% 0px" });
    root.querySelectorAll("[data-reveal]").forEach(element => observer.observe(element));
    root.setAttribute("data-reveal-ready", "");
    return () => observer.disconnect();
  }, []);
  return null;
}
