import Link from "next/link";
import type { CSSProperties } from "react";
import OrbitCluster from "@/components/about/OrbitCluster";
import { MINIMAL_EXPERIENCE, MINIMAL_PROFILE as profile, MINIMAL_PROJECT_GROUPS } from "@/content/minimal";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/site";
import ExperienceList from "./ExperienceList";
import ExperienceSticker from "./ExperienceSticker";
import NameTag from "./NameTag";
import OrganizationBadge from "./OrganizationBadge";
import ProjectsSticker from "./ProjectsSticker";
import styles from "./minimal.module.css";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

function GitHubIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7M15 22v-3.9c0-1.1-.4-1.8-.8-2.2 2.7-.3 5.6-1.3 5.6-6A4.7 4.7 0 0 0 18.5 6c.1-.3.6-1.8-.1-3.8 0 0-1.1-.4-3.9 1.4a13.4 13.4 0 0 0-7 0C4.8 1.8 3.6 2.2 3.6 2.2 2.9 4.2 3.4 5.7 3.5 6a4.7 4.7 0 0 0-1.3 3.9c0 4.7 2.9 5.7 5.6 6-.4.4-.8 1.1-.8 2.2V22" /></svg>;
}

// The hero's text links, with lucide-style icons like camstone's.
const HERO_LINKS = [
  { label: "Email", href: `mailto:${profile.email}`, icon: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></> },
  { label: "LinkedIn", href: LINKEDIN_URL, external: true, icon: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></> },
  { label: "GitHub", href: GITHUB_URL, external: true, icon: <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4M9 18c-4.51 2-5-2-7-2" /> },
];

export default function MinimalPage() {
  const place = profile.hometown === profile.currentLocation ? profile.hometown : `${profile.currentLocation}`;
  return (
    <>
      <section id="about" className={`${styles.container} ${styles.about}`} aria-labelledby="about-heading">
        <div className={styles.introduction}>
          <NameTag lines={["ANDREW", "COGGINS"]} id="about-heading" />
          <div data-reveal style={delay(60)}>
            <p className={styles.position}>{profile.status} {profile.role} at <strong>{profile.employer}</strong> <em className={styles.parent}>({profile.employerParent})</em><span className={styles.dot} aria-hidden="true">·</span><span className={styles.place}>{place}</span></p>
          </div>
          <div data-reveal style={delay(120)}><p className={styles.bio}>{profile.introduction}</p></div>
          <div data-reveal style={delay(180)} className={styles.heroLinks}>
            {HERO_LINKS.filter(link => link.href).map(link => (
              <a key={link.label} href={link.href} {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}>
                <svg viewBox="0 0 24 24" aria-hidden="true">{link.icon}</svg>{link.label}
              </a>
            ))}
          </div>
        </div>
        <div data-reveal style={delay(120)}>
          <OrbitCluster className={styles.orbit} links={profile.socials} photoSrc={profile.photo} photoAlt="Andrew Michael Coggins" radius={130} fullSpeed={7} />
        </div>
      </section>

      <section id="experience" className={`${styles.container} ${styles.section}`} aria-labelledby="experience-heading">
        <h2 id="experience-heading" className={styles.stickerHeading} data-reveal><span className={styles.srOnly}>Experience</span><ExperienceSticker /></h2>
        <ExperienceList entries={MINIMAL_EXPERIENCE} />
      </section>

      <section id="projects" className={`${styles.container} ${styles.section}`} aria-labelledby="projects-heading">
        <h2 id="projects-heading" className={styles.stickerHeading} data-reveal><span className={styles.srOnly}>Projects</span><ProjectsSticker /></h2>
        <div className={styles.projectGroups}>
          {MINIMAL_PROJECT_GROUPS.map(group => (
            <section key={group.id} id={group.id} className={styles.projectGroup} aria-labelledby={`group-${group.id}`}>
              <div className={styles.groupSummary} data-reveal>
                {group.logo && <OrganizationBadge logo={group.logo} initials={group.initials} />}
                <h3 id={`group-${group.id}`}>{group.title}</h3>
                <p>{group.description}</p>
              </div>
              <div className={styles.projectList}>
                {group.projects.map((project, index) => (
                  <article className={styles.project} key={project.id} data-reveal style={delay(index * 60)}>
                    <div className={styles.projectHeading}>
                      <h4>{project.title}</h4>
                      <span className={styles.projectMeta}>{project.timeframe}</span>
                    </div>
                    {project.status && <p className={styles.projectStatus}>{project.status}</p>}
                    <p className={styles.projectDescription}>{project.description}</p>
                    <ul className={styles.tags} aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
                    {project.links.length > 0 && <div className={styles.projectLinks}>
                      {project.links.map(link => {
                        const label = <>{link.kind === "source" && <GitHubIcon />}{link.label}</>;
                        return link.external || /^https?:\/\//.test(link.href)
                          ? <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{label}</a>
                          : <Link key={link.href} href={link.href}>{label}</Link>;
                      })}
                    </div>}
                    {project.sourceNote && <p className={styles.sourceNote}>{project.sourceNote}</p>}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p>© {new Date().getFullYear()} Andrew Michael Coggins</p>
          <div className={styles.footerLinks}><a href="#about">Back to top ↑</a></div>
        </div>
      </footer>
    </>
  );
}
