"use client";

import { League_Spartan } from "next/font/google";
import { useEffect, useRef } from "react";
import styles from "./minimal.module.css";

const spartan = League_Spartan({ subsets: ["latin"], weight: "800", variable: "--font-name-tag", display: "swap" });

// A "HELLO MY NAME IS" tag that writes the name into itself in wide marker script
// (after the WHELMED type study) on first load: stroke by stroke, solid round strokes,
// a few splatter dots, and big enough to run over the white panel onto the red.
// Letter skeletons: a width and strokes of points in a box, y from 0 (cap line) to 1
// (baseline), written in order like a hand would.
type Letter = { w: number; s: [number, number][][] };
const LETTERS: Record<string, Letter> = {
  A: { w: .95, s: [[[.02, 1], [.25, .45], [.47, .02], [.66, .5], [.86, 1]], [[.16, .62], [.55, .58], [.92, .55]]] },
  N: { w: .82, s: [[[.02, 1], [.06, .5], [.12, .04], [.35, .5], [.56, .96], [.64, .5], [.72, .02]]] },
  D: { w: 1.05, s: [[[.08, .02], [.04, .5], [.01, 1]], [[.03, .04], [.5, 0], [.9, .14], [1.02, .45], [.86, .84], [.45, 1], [.02, .98]]] },
  R: { w: .86, s: [[[.08, 0], [.05, .5], [.02, 1]], [[.05, .05], [.5, 0], [.72, .18], [.5, .46], [.06, .52]], [[.3, .52], [.55, .76], [.8, 1]]] },
  E: { w: .86, s: [[[.8, .03], [.4, 0], [.1, .03], [.06, .5], [.02, .98], [.4, 1], [.82, .97]], [[.08, .5], [.42, .48], [.7, .47]]] },
  W: { w: 1.08, s: [[[.02, .08], [.04, .62], [.16, .97], [.32, .9], [.44, .5], [.48, .28], [.52, .62], [.64, .97], [.82, .86], [.94, .4], [.98, .04]]] },
  C: { w: .92, s: [[[.88, .14], [.55, 0], [.18, .12], [.02, .52], [.2, .95], [.6, 1], [.88, .84]]] },
  O: { w: 1.02, s: [[[.55, .01], [.18, .12], [.02, .55], [.24, .97], [.66, .98], [.97, .62], [.86, .14], [.5, 0], [.32, .05]]] },
  G: { w: .98, s: [[[.88, .14], [.55, 0], [.18, .12], [.02, .52], [.2, .95], [.6, 1], [.9, .8], [.9, .58]], [[.94, .56], [.66, .56], [.44, .58]]] },
  I: { w: .26, s: [[[.16, 0], [.09, .5], [.03, 1]]] },
  S: { w: .9, s: [[[.86, .1], [.5, 0], [.14, .1], [.18, .4], [.66, .55], [.84, .8], [.5, 1], [.02, .9]]] },
};
const SLANT = .34, BRUSH = .21, GAP = .04, LEAD = .34, SPEED = 6; // speed in letter heights per second
const INK = "#141416";

function rng(seed: number) {
  return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
}

// Catmull–Rom through the points, sampled densely, so strokes are smooth curves.
function sample(points: [number, number][], step: number) {
  const out: [number, number][] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)], p1 = points[i], p2 = points[i + 1], p3 = points[Math.min(points.length - 1, i + 2)];
    const n = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      const at = (j: 0 | 1) => .5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3);
      out.push([at(0), at(1)]);
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

export default function NameTag({ lines, id }: { lines: string[]; id: string }) {
  const tagRef = useRef<HTMLSpanElement>(null);
  const panelRef = useRef<HTMLSpanElement>(null);
  const inkRef = useRef<HTMLCanvasElement>(null);
  const text = lines.join("|"); // a stable dependency, unlike a new array each render

  useEffect(() => {
    const tag = tagRef.current, panel = panelRef.current, ink = inkRef.current;
    const g = ink?.getContext("2d");
    if (!tag || !panel || !ink || !g) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, played = false;
    const rows = text.split("|");

    const write = (animate: boolean) => {
      cancelAnimationFrame(frame);
      // The tag is rotated, so measure in its own (unrotated) layout box.
      const T = { width: tag.offsetWidth, height: tag.offsetHeight };
      const r = { left: panel.offsetLeft, top: panel.offsetTop, width: panel.offsetWidth, height: panel.offsetHeight };
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      ink.width = T.width * dpr; ink.height = T.height * dpr;
      g.setTransform(dpr, 0, 0, dpr, r.left * dpr, r.top * dpr); // draw in panel coordinates
      const random = rng(11);

      // Fit two lines to the panel, a little tilted like handwriting.
      const widthOf = (line: string) => [...line].reduce((sum, ch) => sum + (LETTERS[ch]?.w ?? .4) + GAP, -GAP);
      const H = Math.min((r.height * .8) / (rows.length + LEAD * (rows.length - 1)), ...rows.map(l => (r.width * .92) / widthOf(l)));
      const W = H * BRUSH, tilt = -3.5 * Math.PI / 180, cx = r.width / 2, cy = r.height / 2;
      const blockH = H * (rows.length + LEAD * (rows.length - 1));
      const place = (x: number, y: number): [number, number] => {
        const dx = x - cx, dy = y - cy;
        return [cx + dx * Math.cos(tilt) - dy * Math.sin(tilt), cy + dx * Math.sin(tilt) + dy * Math.cos(tilt)];
      };

      type Stroke = { pts: [number, number][]; letterEnd: boolean; start: number; end: number; drawn: number; dots: { dx: number; dy: number; r: number }[] };
      const strokes: Stroke[] = [];
      rows.forEach((line, li) => {
        let x = (r.width - widthOf(line) * H) / 2 + (li ? H * .25 : -H * .15);
        const base = (r.height - blockH) / 2 + H * (li * (1 + LEAD) + 1);
        for (const ch of line) {
          const L = LETTERS[ch];
          if (L) {
            for (const s of L.s) {
              const pts = s.map(([u, v]) => place(x + (u + (1 - v) * SLANT) * H + (random() - .5) * H * .025, base - (1 - v) * H + (random() - .5) * H * .025));
              strokes.push({ pts: sample(pts, 1.5), letterEnd: false, start: 0, end: 0, drawn: 1, dots: [] });
            }
            strokes[strokes.length - 1].letterEnd = true;
          }
          x += ((L?.w ?? .4) + GAP) * H;
        }
      });

      // Timeline: strokes back to back at marker speed, with short lifts between.
      let t = 0;
      for (const s of strokes) {
        const len = s.pts.reduce((sum, p, i) => (i ? sum + Math.hypot(p[0] - s.pts[i - 1][0], p[1] - s.pts[i - 1][1]) : 0), 0);
        s.start = t; s.end = t + (len / (H * SPEED)) * 1000; t = s.end + (s.letterEnd ? 110 : 45);
        // A few splatter dots land as the marker touches down.
        s.dots = random() < .35 ? Array.from({ length: 2 + Math.floor(random() * 3) }, () => ({ dx: (random() - .5) * H * .5, dy: (random() - .5) * H * .4, r: .6 + random() * 1.9 })) : [];
      }
      const total = t;

      const paint = (now: number) => {
        g.strokeStyle = INK; g.fillStyle = INK; g.lineCap = "round";
        for (const s of strokes) {
          const p = Math.min(1, Math.max(0, (now - s.start) / (s.end - s.start)));
          if (p <= 0) continue;
          const upto = Math.floor(p * (s.pts.length - 1));
          if (s.drawn === 1) for (const d of s.dots) { g.globalAlpha = .9; g.beginPath(); g.arc(s.pts[0][0] + d.dx, s.pts[0][1] + d.dy, d.r, 0, 7); g.fill(); }
          g.globalAlpha = 1;
          for (let i = s.drawn; i <= upto; i++) {
            const [ax, ay] = s.pts[i - 1], [bx, by] = s.pts[i], u = i / (s.pts.length - 1);
            g.lineWidth = W * (.88 + .2 * Math.sin(Math.PI * u)); // a touch heavier mid-stroke
            g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke();
          }
          s.drawn = Math.max(s.drawn, upto + 1);
        }
      };

      g.clearRect(-r.left, -r.top, T.width, T.height);
      if (!animate) { paint(total + 1); return; }
      let start = 0;
      const tick = (now: number) => {
        if (!start) start = now;
        paint(now - start);
        if (now - start < total + 50) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    // Write once with the real fonts in place; later resizes redraw the finished name.
    const observer = new ResizeObserver(() => {
      if (!played) { played = true; write(!still); } else write(false);
    });
    let timer = 0;
    document.fonts.ready.then(() => { timer = window.setTimeout(() => observer.observe(tag), 250); });
    return () => { cancelAnimationFrame(frame); window.clearTimeout(timer); observer.disconnect(); };
  }, [text]);

  return (
    <h1 id={id} className={`${spartan.variable} ${styles.nameTagHeading}`}>
      <span className={styles.srOnly}>{lines.join(" ")}</span>
      <span ref={tagRef} className={styles.nameTag} aria-hidden="true">
        <span className={styles.nameTagHello}><b>HELLO</b><span>MY NAME IS</span></span>
        <span ref={panelRef} className={styles.nameTagPanel} />
        <canvas ref={inkRef} />
      </span>
    </h1>
  );
}
