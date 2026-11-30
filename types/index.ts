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
  craftComponentKey?: "menu" | "tabs" | "toast";
}

export interface LastUpdated {
  date: string;
  time: string;
}

export interface SectionsConfig {
  hero: boolean;
  manifesto: boolean;
  work: boolean;
  dossier: boolean;
  experience: boolean;
  archive: boolean;
  writing: boolean;
  gallery: boolean;
  art: boolean;
}

export interface UserData {
  personalInfo: PersonalInfo;
  sections: SectionsConfig;
  hero: HeroConfig;
  manifesto: string;
  about: string;
  dossier: DossierConfig;
  experience: Experience[];
  projects: Project[];
  faqs: FaqItem[];
  lastUpdated: LastUpdated;
}
