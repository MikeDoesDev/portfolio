import { HOME, WEBSITES } from "@/content/copy";
import Accordion, { type AccordionItem } from "./Accordion";
import { experienceId, siteId, workChips } from "./connections";

export default function WebsitesSection() {
  const items: AccordionItem[] = WEBSITES.map(site => {
    const id = siteId(site.id);
    const { chips, sources } = workChips(site.tags, id);
    return {
      id, title: site.name, subtitle: site.label, meta: `${site.role} · ${site.date}`, body: site.description, chips,
      links: [
        { label: `Visit ${site.label}`, href: site.url, external: true },
        ...sources.map(source => ({ label: `From ${source.organization}`, href: `#${experienceId(source.organization)}` })),
      ],
    };
  });
  return <section id="websites" className="site-width section-space">
    <div className="section-heading"><h2>{HOME.websitesTitle}</h2><p>{HOME.websitesNote}</p></div>
    <Accordion items={items} />
  </section>;
}
