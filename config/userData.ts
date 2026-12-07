import { profile, profileLinks } from "@/config/profile";
import { techStack } from "@/config/techStack";
import type { UserData } from "@/types";

const coreStackSummary = techStack
  .slice(0, 6)
  .map((item) => item.name.toUpperCase())
  .join(" · ");

const displayName = profile.name.toUpperCase();

const userData: UserData = {
  personalInfo: {
    name: displayName,
    profession: "SOFTWARE ENGINEER",
    email: profile.email,
    github: profileLinks.github,
    twitter: profileLinks.twitter,
    linkedin: profileLinks.linkedin,
  },

  /**
   * Home page sections. Reorder `order` to move sections around; set
   * `enabled: false` to hide one. Section numbers ("03 / ...") and the nav
   * follow automatically.
   */
  sections: {
    order: [
      "hero",
      "manifesto",
      "work",
      "dossier",
      "experience",
      "archive",
      "writing",
    ],
    hero: { enabled: true, scrollSvh: 280 },
    manifesto: { enabled: true, label: "ENGINEERING THESIS", scrollSvh: 260 },
    work: {
      enabled: true,
      label: "SELECTED BUILDS",
      heading: "SPECIMEN WORK RAIL",
      hint: "SCROLL OR STEP TO WALK THE RAIL →",
      navLabel: "WORK",
      scrollSvh: 340,
    },
    dossier: {
      enabled: true,
      label: "DEVELOPER DOSSIER",
      heading: "LIVE SPEC SHEET",
      navLabel: "DOSSIER",
      scrollSvh: 420,
    },
    experience: {
      enabled: true,
      label: "EXPERIENCE TOPOGRAPHY",
      heading: "FIELD CHRONOLOGY",
      navLabel: "EXPERIENCE",
      scrollSvhBase: 140,
      scrollSvhPerEntry: 55,
    },
    archive: {
      enabled: true,
      label: "RULED ARCHIVE & UI CRAFTS",
      heading: "INDEX LEDGER",
      navLabel: "ARCHIVE",
      filters: ["ALL", "PRODUCT", "SYSTEMS", "DESIGN", "UI CRAFTS"],
    },
    writing: {
      enabled: true,
      label: "WRITING & NOTES",
      heading: "FIELD DISPATCHES",
      navLabel: "WRITING",
      emptyText: "NO DISPATCHES PUBLISHED YET",
      faqLabel: "SPECIFICATIONS & FAQ",
      faqHeading: "COMMON QUERIES",
    },
  },

  /** Standalone pages linked from the nav and footer. */
  pages: {
    proofOfWork: {
      enabled: true,
      href: "/work",
      footerLabel: "PROOF OF WORK",
    },
    gallery: {
      enabled: true,
      href: "/design",
      navLabel: "GALLERY",
      footerLabel: "DESIGN GALLERY",
    },
    art: {
      enabled: true,
      href: "/art",
      navLabel: "ART",
      footerLabel: "ART ARCHIVE",
    },
  },

  hero: {
    roleLine: "SOFTWARE & SYSTEMS ENGINEER",
    brandLine: displayName,
    edition: "ED. 2026",
    location: "INDIA · REMOTE",
  },
  manifesto:
    "I BUILD STANDOUT PRODUCTS BY BLENDING PROBLEM-SOLVING WITH DESIGN THINKING.",
  dossier: {
    specimenId: "SPECIMEN NO. 01",
    locationTag: "IN · UTC+5:30",
    fullName: displayName,
    disciplineLine: "SOFTWARE & FRONTEND SYSTEMS",
    bioLede:
      "A software engineer who codes and designs with purpose. Building resilient interfaces, developer tooling, and high-throughput web products.",
    stackRowValue: coreStackSummary,
    verifiedRowValue: "20+ PROD FEATURES · KEYCHAIN",
    windowRowValue: "2026 · OPEN TO CONVERSATIONS",
    // Drop your PDF at public/resume.pdf and set resumeUrl: "/resume.pdf"
    resumeUrl: undefined,
    email: profile.email,
    phaseCues: [
      "01 // INDEX CORE STACK",
      "02 // VERIFY PRODUCTION PROOF",
      "03 // STAMP AVAILABILITY WINDOW",
      "04 // OPEN PERFORATION STUB",
    ],
    phaseStatus: [
      "LOADING DOSSIER // 01",
      "BENCHMARK CONFIRMED // 02",
      "STAMPING WINDOW // 03",
      "PERFORATION OPEN // READY",
    ],
  },
  experience: [
    {
      id: 1,
      role: "Frontend Engineer",
      company: "Keychain",
      startDate: "Sep 2025",
      endDate: "Present",
      link: "https://www.keychain.com/",
      tag: "ERP · PRODUCTION",
      description:
        "Shipped 20+ features across Food Safety, Inventory, Procurement, and Forms modules — including vendor items mapping, automatic lot numbering, dynamic form titles, global tagging system, bulk form actions, and storage location improvements.\nBuilt a demo account automation system reducing provisioning time from 1 full engineering day to under 30 minutes, directly accelerating sales velocity.\nImplemented the ability to change form field types in the Form Builder with dependency-aware safeguards (conditions, automations, dynamic titles, ERP links), reducing form rebuild cycles during setup.\nDrove epoch time migration across the Documents module, eliminating timezone-related date bugs and standardizing time handling across the codebase.\nWorking in the onboarding team to ingest customer data into the ERP platform, including items and SKUs, inventory data, data translation, and validation error resolution.",
    },
    {
      id: 2,
      role: "Frontend Engineer",
      company: "Induced AI",
      startDate: "Apr 2025",
      endDate: "Sep 2025",
      link: "https://www.induced.ai/",
      tag: "AI WORKFLOWS",
      proofUrl: "/work",
      proofLabel: "PROOF OF WORK ↗",
      description:
        "Worked on the Venus codebase to ship features like AI chat, the screener page, and citations in markdown content, plus bug fixes.\nBuilt and maintained internal platforms like Tmhcc, enabling multi-agent data processing workflows.\nWorked on Validex, a rule-based document validation engine supporting custom presets for compliance checking.\nBuilt Docs, a unified documentation system using MDX, OpenAPI, and Fuma Docs with a live API playground.\nLeveraged Zustand, React Query, Next.js, and Tailwind CSS across projects to ensure state management, responsive UIs, and efficient data fetching.",
    },
    {
      id: 3,
      role: "SDE Intern",
      company: "Unolo",
      startDate: "Feb 2025",
      endDate: "Apr 2025",
      link: "https://unolo.com",
      tag: "WORKFORCE SAAS",
      description:
        "Led end-to-end development of a custom field feature for employee management, improving flexibility.\nIntegrated automated punch-out status functionality and timeline visualization, reducing manual tracking time.\nEnhanced UX by adding confirmation dialogs, filters, and permission attributes for improved security.",
    },
    {
      id: 4,
      role: "UI/UX Designer",
      company: "Snipe",
      startDate: "Aug 2024",
      endDate: "Jan 2025",
      link: "https://snipeit.ai",
      tag: "PRODUCT DESIGN",
      description:
        "Designed end-to-end product interfaces, design systems, and user flows.",
    },
  ],
  projects: [
    {
      id: "engg-space",
      title: "Engg.space",
      description:
        "A space for engineers to browse their next job from recently funded startups.",
      tags: [
        "Next.js",
        "TypeScript",
        "Turso",
        "Drizzle ORM",
        "BetterAuth",
        "Cloudflare Workers",
        "Chrome Extension",
      ],
      Livelink: "https://engg.space/?utm_source=lokendra.tech",
      gitHubLink: null,
      imageSrc: "https://lokendrakushwah12.github.io/cdn/engg.png",
      date: "FEB 2026",
      working: true,
      featured: true,
      category: "PRODUCT",
      highlights: [
        "Edge-first job discovery powered by Turso, Drizzle ORM, and Cloudflare Workers.",
        "BetterAuth session pipeline paired with a companion Chrome Extension.",
        "Curated signal filtering for recently funded engineering teams.",
      ],
    },
    {
      id: "stashr",
      title: "STASHR",
      description: "Organize Your Bookmarks",
      tags: ["Next.js", "React Query", "Typescript", "Tailwind CSS", "MongoDB"],
      Livelink: "https://stashr.in/?utm_source=lokendra.tech",
      gitHubLink: "https://github.com/Lokendrakushwah12/stashr",
      imageSrc: "https://lokendrakushwah12.github.io/cdn/stashr.webp",
      date: "AUG 2025",
      working: false,
      featured: true,
      category: "PRODUCT",
      highlights: [
        "Fast keyboard-first bookmark organization with optimistic React Query updates.",
        "Structured collections and tag indexing backed by MongoDB.",
        "Clean editorial reading and retrieval interface built in Next.js.",
      ],
    },
    {
      id: "meet-bot",
      title: "MEET-BOT",
      description: "Real-Time Meeting Transcription Made Effortless",
      tags: ["Node.js", "WebSocket", "Redis", "Puppeteer"],
      gitHubLink: "https://github.com/Lokendrakushwah12/meet-bot",
      imageSrc: "https://lokendrakushwah12.github.io/cdn/meet-bot.webp",
      date: "MAR 2025",
      working: false,
      featured: true,
      category: "SYSTEMS",
      highlights: [
        "Automated headless browser meeting joiner orchestrated via Puppeteer.",
        "Low-latency WebSocket audio streaming and transcript relay.",
        "Redis-backed job coordination for concurrent meeting sessions.",
      ],
    },
    {
      id: "anubhav",
      title: "ANUBHAV",
      description:
        "It is a web-based platform that offers articles and resources focused on college placements and interview experiences.",
      tags: [
        "React.js",
        "Tailwind CSS",
        "Framer Motion",
        "Node.js",
        "Express.js",
      ],
      Livelink: "https://anubhav.ossclub.in",
      gitHubLink: "https://github.com/aitoss/Anubhav-frontend-23",
      imageSrc: "https://lokendrakushwah12.github.io/cdn/anubhav.webp",
      date: "OCT 2024",
      working: false,
      featured: true,
      category: "PRODUCT",
      highlights: [
        "Community-driven archive of verified placement and interview write-ups.",
        "Structured search and filtering across companies, roles, and topics.",
        "Full-stack React and Express.js publishing workflow.",
      ],
    },
    {
      id: "pixa-ui",
      title: "PIXA/UI",
      description:
        "Pixa/UI - Curated collection of versatile Next.js components.",
      tags: ["Next.js", "Tailwind CSS", "Framer Motion", "NPM Package"],
      Livelink: "https://pixaui.com/?utm_source=lokendra.tech",
      gitHubLink: "https://github.com/Lokendrakushwah12/pixa-ui",
      imageSrc: "https://lokendrakushwah12.github.io/cdn/pixa.png",
      date: "AUG 2024",
      working: true,
      featured: true,
      category: "DESIGN",
      highlights: [
        "Reusable, accessible Next.js UI primitives distributed as an NPM package.",
        "Composable motion patterns built with Tailwind CSS and Framer Motion.",
        "Interactive documentation and live component previews.",
      ],
    },
  ],
  crafts: [
    {
      id: "craft-menu",
      index: "C1",
      title: "MENU CRAFT",
      category: "UI CRAFTS",
      discipline: "INTERACTION · BASE UI",
      stack: "REACT · BASE UI · TAILWIND",
      statusMark: "CRAFT / 01",
      summary:
        "Keyboard-accessible dropdown menu primitive with crisp state transitions and audio-tactile feedback.",
      highlights: [
        "Full keyboard navigation and focus-ring discipline.",
        "Zero-radius warm-print surface overrides inside the inspection bay.",
      ],
      craftComponentKey: "menu",
    },
    {
      id: "craft-tabs",
      index: "C2",
      title: "INTERACTIVE TABS",
      category: "UI CRAFTS",
      discipline: "NAVIGATION · STATE",
      stack: "REACT · BASE UI · MOTION",
      statusMark: "CRAFT / 02",
      summary:
        "Composable tab strip with shared active indicator and keyboard arrow-key support.",
      highlights: [
        "Deterministic tab selection without layout shift.",
        "Accessible ARIA tablist semantics.",
      ],
      craftComponentKey: "tabs",
    },
    {
      id: "craft-toast",
      index: "C3",
      title: "TOAST SYSTEM",
      category: "UI CRAFTS",
      discipline: "FEEDBACK · PORTAL",
      stack: "REACT · BASE UI · TOAST MANAGER",
      statusMark: "CRAFT / 03",
      summary:
        "Imperative toast notification queue supporting default, info, success, warning, loading, and error states.",
      highlights: [
        "Backed by root ToastProvider and imperative toastManager.",
        "Accessible status announcements without blocking interaction.",
      ],
      craftComponentKey: "toast",
    },
  ],
  faqs: [
    {
      question: "What kind of engineering work do you focus on?",
      answer:
        "Product-minded frontend and full-stack systems engineering: complex SaaS workflows, design systems, edge-deployed Next.js applications, and high-craft interactive interfaces.",
    },
    {
      question: "How is this portfolio built and deployed?",
      answer:
        "Built with Next.js App Router, Tailwind CSS v4, procedural 2D HTML5 Canvas plates, and deployed on Cloudflare Workers via OpenNext.",
    },
    {
      question: "How can we get in touch?",
      answer:
        "Use the Copy Email action in the Developer Dossier or Footer, or reach out directly via GitHub and X.",
    },
  ],
  footer: {
    label: "DISPATCH & CONTACT",
    heading: "LET'S BUILD SOMETHING DURABLE",
    blurb:
      "Direct engineering inquiries, collaborations, or product architecture reviews.",
    colophon: "ANTON · INTER · MARTIAN MONO",
    workRailLabel: "WORK RAIL",
  },
};

export default userData;

