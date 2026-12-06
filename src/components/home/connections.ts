import { EXPERIENCE, WEBSITES } from "@/content/copy";
import { PROJECTS } from "@/content/projects";

// How the homepage sections point at each other. An experience entry names its
// work in `related.href`; that one link ties the two together in both directions.

export const projectId = (slug: string) => `project-${slug}`;
export const siteId = (id: string) => `site-${id}`;
export const experienceId = (organization: string) => `exp-${organization.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

export const homeExperience = EXPERIENCE.filter(item => item.home !== false);
export const homeProjects = PROJECTS.filter(project => project.home !== false);

// Everything an experience skill chip can point at.
const WORK = [
  ...homeProjects.map(p => ({ tags: p.tags, href: `#${projectId(p.slug)}`, title: p.title })),
  ...WEBSITES.map(site => ({ tags: site.tags, href: `#${siteId(site.id)}`, title: site.name })),
];

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

/** Experience chips: a skill that is also a tag on a piece of work links to it,
 *  preferring the entry's own related work when a tag (Next.js) is shared. */
export function experienceChips(item: (typeof homeExperience)[number]) {
  const work = [...WORK].sort((a, b) => Number(b.href === item.related?.href) - Number(a.href === item.related?.href));
  return (item.skills ?? []).map(skill => {
    const hit = work.find(w => w.tags.some(tag => same(tag, skill)));
    return { label: skill, href: hit?.href, title: hit && `Used in ${hit.title}` };
  });
}

/** Work chips: a tag links back to the experience entry this work came from,
 *  when that entry lists the same skill. */
export function workChips(tags: string[], anchor: string) {
  const sources = homeExperience.filter(item => item.related?.href === `#${anchor}`);
  return {
    sources,
    chips: tags.map(tag => {
      const source = sources.find(item => item.skills?.some(skill => same(skill, tag)));
      return { label: tag, href: source && `#${experienceId(source.organization)}`, title: source && `From ${source.organization}` };
    }),
  };
}
