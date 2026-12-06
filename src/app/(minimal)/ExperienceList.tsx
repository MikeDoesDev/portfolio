"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import type { MinimalExperience } from "@/content/minimal";
import OrganizationBadge from "./OrganizationBadge";
import styles from "./minimal.module.css";

// camstone's experience list: the first entry starts open, one open at a time.
export default function ExperienceList({ entries }: { entries: MinimalExperience[] }) {
  const [openId, setOpenId] = useState<string | null>(entries[0]?.id ?? null);

  return (
    <ul className={styles.timeline}>
      {entries.map((entry, index) => {
        const open = openId === entry.id;
        const expandable = Boolean(entry.description || entry.tags?.length);
        const heading = (
          <>
            <OrganizationBadge logo={entry.logo} initials={entry.initials} />
            <span className={styles.experienceIdentity}>
              <span className={styles.roleLine}>
                <span className={styles.role}>{entry.role}</span>
                <span className={styles.date}>{entry.date}</span>
              </span>
              <span className={styles.organization}>{entry.organization}{entry.parent && <> <em className={styles.parent}>({entry.parent})</em></>}{entry.location && ` · ${entry.location}`}</span>
              <span className={styles.dateBelow}>{entry.date}</span>
            </span>
            {expandable && <svg className={styles.chevron} viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>}
          </>
        );
        return (
          <li key={entry.id} className={styles.experienceItem} data-open={open || undefined} data-reveal style={{ "--reveal-delay": `${index * 60}ms` } as CSSProperties}>
            <h3>
              {expandable ? (
                <button type="button" className={styles.experienceTrigger} id={`experience-${entry.id}`} aria-expanded={open} aria-controls={`details-${entry.id}`} onClick={() => setOpenId(open ? null : entry.id)}>{heading}</button>
              ) : <span className={styles.experienceTrigger}>{heading}</span>}
            </h3>
            {expandable && (
              <div id={`details-${entry.id}`} className={styles.experiencePanel} role="region" aria-labelledby={`experience-${entry.id}`} inert={!open}>
                <div className={styles.panelClip}>
                  <div className={styles.experienceBody}>
                    {entry.description && <p>{entry.description}</p>}
                    {!!entry.tags?.length && <ul className={styles.tags} aria-label="Skills">{entry.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
                  </div>
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
