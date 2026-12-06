import type { Metadata } from "next";
import Experience from "@/components/home/Experience";
import Hero from "@/components/home/Hero";
import ProjectsSection from "@/components/home/ProjectsSection";
import WebsitesSection from "@/components/home/WebsitesSection";
import About from "@/components/home/About";
import ContactSection from "@/components/home/ContactSection";

// The original homepage, kept at /classic now that the minimal design is the home page.
export const metadata: Metadata = { title: "Original portfolio" };

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectsSection />
      <WebsitesSection />
      <Experience />
      <About />
      <ContactSection />
    </>
  );
}
