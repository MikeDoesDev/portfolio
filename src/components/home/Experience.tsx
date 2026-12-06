import Accordion, { type AccordionItem } from "./Accordion";
import { experienceChips, experienceId, homeExperience } from "./connections";

// Organizations without a logo get their initials on the same tile.
const initials = (name: string) => name.split(/[\s-]+/).filter(word => /^[A-Z]/.test(word)).slice(0, 3).map(word => word[0]).join("");

export default function Experience() {
  const items: AccordionItem[] = homeExperience.map(item => ({
    id: experienceId(item.organization),
    title: item.role, subtitle: item.organization, meta: item.date, body: item.description,
    logo: item.logo, initials: initials(item.organization),
    chips: experienceChips(item),
    links: item.related ? [item.related] : [],
  }));
  return <section id="experience" className="site-width section-space experience-section"><div className="section-heading"><h2>Experience & involvement</h2><p>Engineering, leadership, and teaching.</p></div><Accordion items={items} variant="logos" /></section>;
}
