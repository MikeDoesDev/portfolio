import type { Metadata, Viewport } from "next";
import { Newsreader } from "next/font/google";
import MinimalNavigation from "./MinimalNavigation";
import Reveal from "./Reveal";
import styles from "./minimal.module.css";

const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-minimal-heading", display: "swap" });

export const metadata: Metadata = {
  description: "Andrew “Michael” Coggins. incoming Software Engineering Co-op at Collins Aerospace (RTX), Electrical and Computer Engineering at Texas A&M. Experience, projects, and a little about me.",
};

export const viewport: Viewport = { themeColor: "#fafafa" };

export default function MinimalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${newsreader.variable} ${styles.site}`} data-reveal-root>
      <a href="#minimal-content" className={styles.skipLink}>Skip to content</a>
      <MinimalNavigation />
      <main id="minimal-content" tabIndex={-1}>{children}</main>
      <Reveal />
    </div>
  );
}
