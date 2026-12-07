import { profile } from "./profile";
import { palette } from "./theme";

// Set NEXT_PUBLIC_SITE_URL in .env to your live URL before deploying
// (your *.workers.dev address or custom domain); it's baked in at build time.
const DEFAULT_SITE_URL = "http://localhost:3000";

export const siteConfig = {
  name: profile.name,
  /** Default <title>; subpages use `titleTemplate`. */
  title: `${profile.name} — Software Engineer · Backend, AI & Web`,
  titleTemplate: `%s · ${profile.name}`,
  description:
    "Software engineer in Pune building backend services, AI features (RAG, voice agents) and web & mobile apps. Open to freelance projects, remote-friendly.",
  keywords: [
    "software engineer",
    "backend engineer",
    "AI engineer",
    "RAG",
    "voice agents",
    "full-stack developer",
    "web development",
    "mobile apps",
    "freelance developer",
    "Pune",
    "India",
  ],
  category: "technology",
  locale: "en_IN",
  language: "en-IN",
  jobTitle: "Software Engineer",
  location: { city: "Pune", region: "Maharashtra", country: "IN" },
  alumniOf: "Army Institute of Technology, Pune",
  /** Browser UI colours (viewport export) and manifest. */
  themeColor: { light: palette.cream, dark: palette.loam },
  /** Optional ISO date for sitemap/JSON-LD lastModified; defaults to build time. */
  lastUpdated: process.env.NEXT_PUBLIC_LAST_UPDATED,
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  url: process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL,
  /** Default social preview image (1200px wide, kept small for link unfurlers). */
  ogImage: "/openGraph.jpg",

  author: {
    name: profile.name,
    email: profile.email,
    twitter: profile.twitter ? `@${profile.twitter}` : undefined,
    github: profile.github,
    linkedin: profile.linkedin,
  },

  // Each tracker only loads when its env var is set.
  analytics: {
    visitors: {
      token: process.env.NEXT_PUBLIC_VISITORS_TOKEN,
    },
    umami: {
      websiteId: process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID,
      url: process.env.NEXT_PUBLIC_UMAMI_URL,
    },
    clarity: {
      projectId: process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID,
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
