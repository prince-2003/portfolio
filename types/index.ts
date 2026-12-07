export type ArchiveCategory = "PRODUCT" | "SYSTEMS" | "DESIGN" | "UI CRAFTS";

export interface TechStack {
  name: string;
  logoUrl: string;
  invertInDarkMode?: boolean;
  invertInLightMode?: boolean;
}

export interface PersonalInfo {
  name: string;
  profession: string;
  email: string;
  github: string;
  twitter: string;
  linkedin?: string;
}

export interface HeroConfig {
  roleLine: string;
  brandLine: string;
  edition: string;
  location: string;
}

export interface DossierConfig {
  specimenId: string;
  locationTag: string;
  fullName: string;
  disciplineLine: string;
  bioLede: string;
  stackRowValue: string;
  verifiedRowValue: string;
  windowRowValue: string;
  resumeUrl?: string;
  email: string;
  /** Four labels for the clickable phase cues, in phase order. */
  phaseCues: [string, string, string, string];
  /** Four status-line labels shown as the dossier advances, in phase order. */
  phaseStatus: [string, string, string, string];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  startDate: string;
  endDate: string;
  link: string;
  description: string;
  tag?: string;
  proofUrl?: string;
  proofLabel?: string;
}

export interface Project {
  id?: string;
  title: string;
  description: string;
  tags: string[];
  Livelink?: string;
  gitHubLink: string | null;
  imageSrc?: string;
  date: string;
  working?: boolean;
  featured?: boolean;
  category?: ArchiveCategory;
  highlights?: string[];
}

export type CraftComponentKey = "menu" | "tabs" | "toast";

export interface ArchiveLedgerItem {
  id: string;
  index: string;
  title: string;
  category: ArchiveCategory;
  discipline: string;
  stack: string;
  statusMark: string;
  summary: string;
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
  craftComponentKey?: CraftComponentKey;
}

/* ------------------------------------------------------------------ */
/* Home page sections                                                  */
/* ------------------------------------------------------------------ */

export type HomeSectionId =
  | "hero"
  | "manifesto"
  | "work"
  | "dossier"
  | "experience"
  | "archive"
  | "writing";

interface SectionBase {
  enabled: boolean;
}

/** A section that can appear in the top navigation. */
interface NavigableSection extends SectionBase {
  /** Text shown above the heading, e.g. "SELECTED BUILDS". It is auto-numbered. */
  label: string;
  heading: string;
  /** Nav link text. Leave undefined to keep the section out of the nav. */
  navLabel?: string;
}

/** Pinned stages scroll for `scrollSvh` viewport-heights while they animate. */
interface PinnedStage {
  scrollSvh: number;
}

export interface HomeSectionsConfig {
  /** Render order of the home page. Section numbers follow this order. */
  order: HomeSectionId[];
  hero: SectionBase & PinnedStage;
  manifesto: SectionBase & PinnedStage & { label: string };
  work: NavigableSection & PinnedStage & { hint: string };
  dossier: NavigableSection & PinnedStage;
  experience: NavigableSection & {
    /** Base scroll length plus extra length per experience entry. */
    scrollSvhBase: number;
    scrollSvhPerEntry: number;
  };
  archive: NavigableSection & { filters: Array<"ALL" | ArchiveCategory> };
  writing: NavigableSection & {
    emptyText: string;
    faqLabel: string;
    faqHeading: string;
  };
}

export interface PageLinkConfig {
  enabled: boolean;
  href: string;
  /** Nav link text. Leave undefined to keep the page out of the top nav. */
  navLabel?: string;
  /** Footer "routes" link text. Leave undefined to keep it out of the footer. */
  footerLabel?: string;
}

export type PageId = "gallery" | "art" | "proofOfWork";

export interface FooterConfig {
  label: string;
  heading: string;
  blurb: string;
  colophon: string;
  /** Footer link back to the work rail. Shown when the work section is enabled. */
  workRailLabel: string;
}

export interface UserData {
  personalInfo: PersonalInfo;
  sections: HomeSectionsConfig;
  pages: Record<PageId, PageLinkConfig>;
  hero: HeroConfig;
  manifesto: string;
  dossier: DossierConfig;
  experience: Experience[];
  projects: Project[];
  crafts: ArchiveLedgerItem[];
  faqs: FaqItem[];
  footer: FooterConfig;
}

/* ------------------------------------------------------------------ */
/* Galleries                                                           */
/* ------------------------------------------------------------------ */

export interface GalleryImage {
  src: string;
  width?: number;
  height?: number;
  alt: string;
  title?: string;
  description?: string;
}

export interface GalleryPageConfig {
  title: string;
  description: string;
  ogImage?: string;
  items: GalleryImage[];
}

export interface ArtPlate {
  url: string;
  title: string;
}
