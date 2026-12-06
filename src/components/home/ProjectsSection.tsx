import { HOME } from "@/content/copy";
import { STATUS_LABEL } from "@/content/projects";
import Accordion, { type AccordionItem } from "./Accordion";
import { experienceId, homeProjects, projectId, workChips } from "./connections";

export default function ProjectsSection() {
  const items: AccordionItem[] = homeProjects.map(project => {
    const id = projectId(project.slug);
    const { chips, sources } = workChips(project.tags, id);
    return {
      id, title: project.title, subtitle: project.tagline, meta: `${STATUS_LABEL[project.status]} · ${project.timeframe}`, body: project.blurb, chips,
      links: [
        { label: "Read the project", href: `/projects/${project.slug}` },
        ...(project.links?.slice(0, 1) ?? []),
        ...sources.map(source => ({ label: `From ${source.organization}`, href: `#${experienceId(source.organization)}` })),
      ],
    };
  });
  return <section id="work" className="site-width section-space">
    <div className="section-heading"><h2>{HOME.workTitle}</h2><p>{HOME.workNote}</p></div>
    <Accordion items={items} />
  </section>;
}
