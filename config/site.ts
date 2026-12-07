import { profile } from "./profile";

const DEFAULT_SITE_URL = "https://lokiii.me";

export const siteConfig = {
  name: profile.name,
  description: "A software engineer who codes and designs with purpose.",
  url: process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL,
  /** Default social preview image (1200px wide, kept small for link unfurlers). */
  ogImage: "/openGraph.jpg",

  author: {
    name: profile.name,
    email: profile.email,
    twitter: `@${profile.twitter}`,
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
