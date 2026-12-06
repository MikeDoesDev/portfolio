import type { OrbitLink } from "@/components/about/OrbitCluster";
import { EXPERIENCE } from "@/content/copy";
import { getProject, STATUS_LABEL } from "@/content/projects";
import { EMAIL, GITHUB_URL, INSTAGRAM_URL, LETTERBOXD_URL, LINKEDIN_URL } from "@/lib/site";

/** Content for /minimal. Add entries to the lists below; no component edits needed.
 * Existing entries reuse verified portfolio copy. Override their fields here to
 * customize this version without changing the original portfolio.
 */

/** Placeholder copy, to be replaced line by line. Search for SAMPLE to find every spot. */
const SAMPLE = "Sample text. Two or three sentences about what you did here and what came of it.";

// Roles that stay off this page, matched by organization.
const HIDDEN_ROLES = ["Handshake", "Self-employed", "John Newcombe Tennis Ranch", "TAMU FORME"];

export const MINIMAL_PROFILE = {
  greeting: "Hi I’m Andrew",
  name: "“Michael” Coggins",
  status: "Incoming", // drop once the co-op starts on January 18, 2027
  role: "Software Engineering Co-op",
  employer: "Collins Aerospace",
  employerParent: "RTX", // shown after the employer in grey italics
  hometown: "Longview, Texas",
  currentLocation: "Longview, Texas",
  introduction: "I’m an Electrical and Computer Engineering student at Texas A&M, and I’ve wanted to be an engineer since I was a kid building LEGO with my dad and working on cars together. I like building things that make life easier and more efficient, and I’m most interested in embedded systems, computer vision, and AI. Outside of school, I stay active working out, playing pickup soccer, and teaching tennis, and I travel whenever I get the chance.",
  photo: "/media/about/headshot.webp",
  email: EMAIL,
  socials: [
    { label: "Gmail", href: `mailto:${EMAIL}`, icon: "email" },
    { label: "Instagram", href: INSTAGRAM_URL, icon: "instagram", external: true },
    { label: "GitHub", href: GITHUB_URL, icon: "github", external: true },
    { label: "Letterboxd", href: LETTERBOXD_URL, icon: "letterboxd", external: true },
    { label: "LinkedIn", href: LINKEDIN_URL, icon: "linkedin", external: true },
  ] satisfies OrbitLink[],
};

export interface MinimalExperience {
  id: string;
  role: string;
  organization: string;
  /** Parent company, shown after the organization in grey italics. */
  parent?: string;
  location?: string;
  date: string;
  current?: boolean;
  logo?: string;
  initials: string;
  description?: string;
  tags?: string[];
}

// Per-entry location and description for the home page, keyed by organization. An
// entry without a description here still shows the SAMPLE placeholder.
const EXPERIENCE_DETAILS: Record<string, { organization?: string; location?: string; date?: string; description?: string }> = {
  "Texas A&M Baja SAE": {
    location: "College Station, TX",
    description: "I lead the business side of our off-road racing team, running recruitment and operations across accounting, sponsor relations, social media, and financing. I’m the main point of contact for our project managers and university sponsors, keeping the business work lined up with what the engineers need to build and race the car. I pitch companies for the funding and donated materials the team depends on, and I built our website, tamubaja.com.",
  },
  "Queen’s University Belfast": {
    location: "Belfast, Northern Ireland",
    description: "I spent the summer studying computer architecture in Belfast, where I built a single-cycle LEGv8 processor in Verilog for the course. I also visited AMD in Dublin and met with R&D leaders to learn about their compute stack and FPGA-accelerated neural networks.",
  },
  "One Army": {
    location: "College Station, TX",
    description: "I’m one of eight Class Candidate Advisors, leading a group of seven or eight new members through a semester-long class project: a fundraiser, a service project in Bryan–College Station, and rebuilding one of last year’s Gladiator Dash obstacles. Together, we raised a record $185,000 in 2026. I also worked with a team to build gladiatordash.com, the website for our charity race.",
  },
  "TAMU Fish Camp": {
    organization: "Texas A&M Fish Camp",
    location: "Palestine, TX",
    date: "Feb 2026 – Nov 2026",
    description: "Fish Camp welcomes incoming freshmen to Texas A&M before their first semester. After a year as a first-year counselor, I came back as a second-year counselor, mentoring the new counselors and helping lead our preparation for camp. At camp, I worked to give freshmen a steady footing as they began one of the biggest transitions of their lives: starting college.",
  },
  IEEE: {
    location: "College Station, TX",
    description: "As a member of the Texas A&M student chapter, I go to IEEE seminars, workshops, and industry events, take on small hands-on projects, and meet other electrical engineering students.",
  },
};

export const MINIMAL_EXPERIENCE: MinimalExperience[] = [
  {
    id: "rtx",
    role: MINIMAL_PROFILE.role,
    organization: "Collins Aerospace",
    parent: "RTX",
    location: "Cedar Rapids, IA",
    initials: "RTX",
    date: "Incoming · Jan – Aug 2027", // starts January 18, 2027 (req 01872683)
    current: false,
    logo: "/media/logos/rtx.webp",
    description: "I’ll be developing and optimizing embedded flight software at Collins Aerospace, writing high-performance, deterministic code for safety-critical systems on commercial aircraft and military platforms, where software has to respond the same way, on time, every time it runs.",
  },
  ...EXPERIENCE.filter(entry => !HIDDEN_ROLES.includes(entry.organization)).map((entry) => ({
    id: entry.organization.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, ""),
    role: entry.role,
    organization: EXPERIENCE_DETAILS[entry.organization]?.organization ?? entry.organization,
    location: EXPERIENCE_DETAILS[entry.organization]?.location,
    initials: entry.organization === "Self-employed" ? "MC" : entry.organization.split(/\s+/).map(word => word[0]).join("").slice(0, 3),
    date: EXPERIENCE_DETAILS[entry.organization]?.date ?? entry.date.replace(/–/g, " – ").replace("present", "Present"),
    current: !EXPERIENCE_DETAILS[entry.organization]?.date && /present/i.test(entry.date),
    logo: entry.logo,
    description: EXPERIENCE_DETAILS[entry.organization]?.description ?? SAMPLE,
    tags: entry.skills,
  })),
];

export interface MinimalProjectLink {
  label: string;
  href: string;
  /** Also use for local static HTML demos that should open in their own tab. */
  external?: boolean;
  kind?: "source" | "documentation" | "demo";
}

export interface MinimalProject {
  id: string;
  title: string;
  timeframe: string;
  description: string;
  tags: string[];
  status?: string;
  /** Only link source code when its repository is public and verified. */
  links: MinimalProjectLink[];
  sourceNote?: string;
}

export interface MinimalProjectGroup {
  id: string;
  title: string;
  description: string;
  initials: string;
  logo?: string;
  projects: MinimalProject[];
}

// Home-page copy per project; a project without a description here shows SAMPLE.
const PROJECT_DETAILS: Record<string, { description?: string; tags?: string[]; timeframe?: string; finished?: boolean }> = {
  "single-cycle-processor": {
    description: "For my computer architecture course at Queen’s University Belfast (ECEN 350), I completed the control logic and datapath of a course-provided single-cycle LEGv8 processor in Verilog. I then added the MOVZ instruction so it could build and store a 64-bit constant, and verified the design in simulation, where both test programs passed.",
    tags: ["Verilog", "Computer architecture", "Simulation", "Linux", "Hardware verification"],
  },
  // Michael's parts only. The course supplied the bicubic kernel, Harris corners and
  // homography estimation; RANSAC and the browser port came later and aren't shown here.
  "image-processing": {
    timeframe: "Fall 2025",
    finished: true,
    description: "For CSCE 120, I wrote two image tools in C++. The scaler resizes an image by mapping each output pixel back onto the original and blending its neighbors with bicubic interpolation. The stitcher joins two overlapping photos into a panorama: I matched corners between the photos by comparing 17×17 pixel patches, paired them greedily, warped one photo onto the other with the homography, and blended the overlap. The course provided the bicubic kernel, corner detection, and homography estimation.",
    tags: ["C++", "Computer vision", "Image processing", "Algorithms", "Code review"],
  },
};

function project(slug: string, sourceNote?: string): MinimalProject {
  const entry = getProject(slug), details = PROJECT_DETAILS[slug];
  return {
    id: slug,
    title: entry.title,
    timeframe: details?.timeframe ?? entry.timeframe,
    description: details?.description ?? SAMPLE,
    tags: details?.tags ?? entry.tags,
    status: details?.finished || entry.status === "shipped" ? undefined : STATUS_LABEL[entry.status],
    // "Read more" and demo links come back later.
    links: [],
    sourceNote,
  };
}

// Add a repository link using { label: "GitHub", href: "https://github.com/…", kind: "source" }.
// Missing repository links are intentionally omitted, never replaced with fake URLs.
export const MINIMAL_PROJECT_GROUPS: MinimalProjectGroup[] = [
  {
    id: "projects", title: "Projects", initials: "MC",
    description: "Things I’ve built for school or in my free time.",
    projects: [project("single-cycle-processor", "Course source code is private."), project("image-processing", "Course source code is private.")],
  },
];
