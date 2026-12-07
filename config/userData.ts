import { profile, profileLinks } from "@/config/profile";
import { techStack } from "@/config/techStack";
import type { UserData } from "@/types";

const coreStackSummary = techStack
  .slice(0, 5)
  .map((item) => item.name.toUpperCase())
  .join(" · ");

const availability = "OPEN FOR FREELANCE PROJECTS";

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
    hero: { enabled: true, scrollSvh: 200 },
    manifesto: { enabled: true, label: "THE PROMISE", scrollSvh: 260 },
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
      label: "AT A GLANCE",
      heading: "LIVE SPEC SHEET",
      navLabel: "SPEC SHEET",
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
      label: "RULED ARCHIVE",
      heading: "INDEX LEDGER",
      navLabel: "ARCHIVE",
      filters: ["ALL", "PRODUCT", "SYSTEMS"],
    },
    // Writing + FAQ band. With no posts in content/blogs/ and an empty
    // `emptyText`, only the FAQs show. When you publish a post, set navLabel
    // back to "WRITING".
    writing: {
      enabled: true,
      label: "WRITING & NOTES",
      heading: "FIELD DISPATCHES",
      navLabel: "FAQ",
      emptyText: "",
      faqLabel: "WORKING WITH ME",
      faqHeading: "BEFORE YOU HIRE ME",
    },
  },

  /**
   * Standalone pages linked from the nav and footer. All off for launch;
   * their routes were removed, so re-adding one means adding its page too.
   */
  pages: {
    proofOfWork: {
      enabled: false,
      href: "/work",
      footerLabel: "PROOF OF WORK",
    },
    gallery: {
      enabled: false,
      href: "/design",
      navLabel: "GALLERY",
      footerLabel: "DESIGN GALLERY",
    },
    art: {
      enabled: false,
      href: "/art",
      navLabel: "ART",
      footerLabel: "ART ARCHIVE",
    },
  },

  hero: {
    roleLine: "SOFTWARE ENGINEER",
    brandLine: displayName,
    edition: "ED. 2026",
    location: "PUNE, INDIA · REMOTE",
  },
  manifesto:
    "YOU BRING THE PROBLEM. I SHIP THE SOFTWARE THAT SOLVES IT.",
  /**
   * "At a glance" profile card. Each fact is one step; the card fills in one
   * row per step as the visitor scrolls, and the steps in the left-hand list
   * jump straight to it.
   */
  dossier: {
    cardTag: `@${profile.handle}`,
    locationTag: "PUNE · UTC+5:30",
    fullName: displayName,
    disciplineLine: "BACKEND · AI · WEB & MOBILE APPS",
    bioLede:
      "I'm a software engineer who builds the parts of a product that have to work: backend services, AI features like document search and voice assistants, and complete web and mobile apps — from first sketch to production.",
    availability,
    resumeUrl: "/resume.pdf",
    // Portrait on the spec-sheet card. Drop a square/portrait JPG at
    // public/profile.jpg; until then the card shows your initial.
    photo: "/profile.jpg",
    email: profile.email,
    facts: [
      {
        step: "WHAT I BUILD",
        label: "BUILDS",
        value: "APIS · AI FEATURES · WEB & MOBILE APPS",
      },
      { step: "WHAT I BUILD IT WITH", label: "STACK", value: coreStackSummary },
      {
        step: "PROOF IT WORKS",
        label: "PROOF",
        value: "2 CLIENT PRODUCTS · 2 HACKATHON WINS",
      },
      { step: "HOW TO WORK WITH ME", label: "STATUS", value: availability },
    ],
  },


  /**
   * Newest first. Each "\n" in a description starts a new bullet; the first
   * sentence is the one-line summary shown on the experience stage.
   */
  experience: [
    {
      id: 1,
      role: "Java Backend Engineer",
      // Employer kept confidential on purpose; no link.
      company: "Leading UK Bank",
      startDate: "Jul 2026",
      endDate: "Present",
      tag: "BANKING · JAVA BACKEND · CONFIDENTIAL",
      // DRAFT: check every line against what you actually work on.
      description:
        "Building and maintaining Java backend services for core banking workflows, with Gradle builds and REST APIs used by internal teams and customer-facing channels.\nWriting data-access and integration layers against relational databases, with a focus on transactional correctness, input validation and audit trails.\nShipping changes to regulated production systems through the bank's code review, testing, security and change-management process.",
    },
    {
      id: 2,
      role: "Business Technology Solutions Associate",
      company: "ZS Associates",
      startDate: "Jan 2026",
      endDate: "Jun 2026",
      link: "https://www.zs.com/",
      tag: "AI AGENTS · DATA PIPELINES · PUNE",
      description:
        "Built AI agent workflows with LangGraph and Databricks Mosaic AI that automate multi-step business processes.\nDeveloped and optimised ETL pipelines that transform high-volume datasets, keeping data accurate and available.\nBuilt analytics solutions on the processed data that surfaced insights for data-driven business decisions.",
    },
    {
      id: 3,
      role: "Frontend Engineer Intern",
      company: "Techsnap",
      startDate: "Jan 2025",
      endDate: "Mar 2025",
      link: "https://techsnap.in",
      tag: "INTERNSHIP · FRONTEND · REMOTE",
      description:
        "Built 15+ reusable React components and integrated REST APIs for the company's Learning Management System.\nRaised the Lighthouse performance score by 20 points with lazy loading and code-splitting.\nRedesigned a key user workflow to cut the number of clicks required, improving task completion rates.",
    },
  ],

  /**
   * `featured: true` puts a project on the scrolling work rail (in this
   * order); the rest go in the archive ledger. Categories must match the
   * archive filters. Highlights are backed by each repo's code; numbers are
   * only used where they can be shown.
   */
  projects: [
    {
      id: "cu-homes",
      title: "CU Homes",
      description:
        "Multi-vendor home-furniture marketplace for the UAE: web storefront, vendor portal and mobile app on one Node/Postgres backend.",
      tags: ["Node.js", "TypeScript", "PostgreSQL", "Next.js", "React Native", "Docker"],
      // Client project: rights belong to the client, so it's shown as proof
      // of work on the Live Spec Sheet rather than on the work rail.
      client: { role: "LEAD BACKEND ENGINEER" },
      gitHubLink: null,
      date: "2025–26",
      category: "PRODUCT",
      highlights: [
        "Split the platform into five services (API, real-time, general, payment and shipment workers), each in its own container, plus a PDF renderer.",
        "Postgres-native job queue: an insert trigger fires NOTIFY, workers claim jobs with SKIP LOCKED and retry with backoff, and stuck jobs are recovered on startup.",
        "Wrote a carrier-agnostic shipping SDK with an Aramex SOAP provider, and Telr payments with webhook handling and a reconciliation worker.",
        "Checkout engine that picks each vendor's best warehouse (fewest shipments, then distance) and applies per-country tax formulas set by admins.",
        "Vendors bulk-import catalogues from XLSX through presigned uploads, with row validation, image fetching and per-plan listing limits.",
      ],
    },
    {
      id: "splitr",
      title: "Splitr",
      description:
        "Offline-first PWA for splitting group expenses: passkey sign-in, keeps working without signal, syncs in real time and settles up over UPI.",
      tags: ["React", "TypeScript", "Node.js", "Redis", "WebSockets", "WebAuthn", "MongoDB", "Docker"],
      Livelink: "https://splitr-gray.vercel.app/",
      gitHubLink: null,
      date: "DEC 2026",
      working: true,
      featured: true,
      category: "PRODUCT",
      highlights: [
        "Works offline: a FIFO mutation queue with optimistic IDs replays edits on reconnect, with a guided flow to resolve version conflicts.",
        "Passwordless auth: non-extractable ECDSA P-256 device keys sign every request (nonce and timestamp replay protection), backed by WebAuthn passkeys and hashed recovery codes.",
        "Real-time sync through a WebSocket hub with Redis fan-out, plus an integer-paise ledger with debt simplification and UPI QR settle-up, covered by automated tests.",
      ],
    },
    {
      id: "echocare",
      title: "EchoCare",
      description:
        "AI voice companion that phones patients for medication check-ins and holds a natural, interruptible conversation.",
      tags: ["Node.js", "Twilio", "Gemini", "Murf.AI", "Speech-to-Text", "Supabase", "Next.js"],
      Livelink: "https://echocare-seven.vercel.app/",
      gitHubLink: "https://github.com/gobardan1707/ECHOCARE/",
      date: "JUL 2025",
      featured: true,
      category: "PRODUCT",
      highlights: [
        "1st place, Murf.AI Coding Challenge 2 (team project).",
        "Live phone pipeline: Twilio media streams into streaming speech-to-text, Gemini and Murf voices, all over WebSockets.",
        "Callers can interrupt mid-sentence, and replies start speaking before the AI has finished writing them.",
        "Scheduled calls in Hindi or English with each patient's chosen voice, and a structured clinical summary saved after every call.",
      ],
    },
    {
      id: "hybrid-rag",
      title: "Hybrid RAG Engine",
      description:
        "Document Q&A API that blends keyword and semantic search, reranks results on CPU and answers with Gemini.",
      tags: ["Python", "FastAPI", "Qdrant", "FastEmbed", "FlashRank", "Gemini"],
      gitHubLink: null,
      date: "SEP 2026",
      featured: true,
      category: "SYSTEMS",
      highlights: [
        "Hybrid retrieval: dense embeddings and BM25 sparse vectors in one Qdrant collection, fused server-side with reciprocal rank fusion.",
        "A FlashRank cross-encoder reranks candidates on CPU, falling back to vector scores if the model is unavailable.",
        "Content-hashed document IDs so the same file is never embedded twice, with in-memory PDF parsing via PyMuPDF.",
      ],
    },
    {
      id: "socrates",
      title: "Socrates",
      description:
        "Coding-practice platform where an AI tutor asks guiding questions about your failing code instead of handing over the answer.",
      tags: ["Next.js", "TypeScript", "FastAPI", "Gemini", "Firebase", "Monaco Editor"],
      Livelink: "https://socrates1.vercel.app/",
      gitHubLink: "https://github.com/prince-2003/Socrates",
      date: "OCT 2024",
      featured: true,
      category: "PRODUCT",
      highlights: [
        "In-browser Monaco editor that runs your code against each problem's test cases and reports pass, fail or error per case.",
        "The tutor sees which tests failed and replies with short Socratic hints, keeping chat memory for each session.",
        "Firebase sign-in exchanged for httpOnly session cookies, verified with revocation checks on the data routes.",
      ],
    },
    {
      id: "brq",
      title: "BRQ",
      description:
        "Hyperlocal quick-commerce marketplace with buyer and seller apps; I built most of the React Native seller app.",
      tags: ["React Native", "Expo", "TypeScript", "Node.js", "PostgreSQL", "Firebase Auth"],
      // Client project: shown as proof of work on the Live Spec Sheet.
      client: { role: "REACT NATIVE · SELLER APP" },
      gitHubLink: null,
      date: "2025",
      category: "PRODUCT",
      highlights: [
        "Seller app in Expo Router with 17 screens across onboarding, catalogue, orders and an admin console, routed by account role.",
        "Catalogue tools for shopkeepers: bulk CSV upload checked and parsed on the device, and product photos uploaded straight to an image CDN.",
        "New stores stay hidden from buyers until an admin approves them, through role-protected API routes.",
      ],
    },
    {
      id: "uav-detection",
      title: "Drone Shield",
      description:
        "UAV detection system for electro-optical video, comparing YOLO, DETR and ensemble detectors. B.E. capstone, AIT Pune.",
      tags: ["Python", "YOLO", "RT-DETR", "Weighted Box Fusion", "React", "TypeScript"],
      gitHubLink: null,
      date: "JUN 2026",
      category: "SYSTEMS",
      // Backend highlights are from the capstone write-up; that code isn't in
      // the public frontend repo.
      highlights: [
        "Two-stage cascade: fast screening, then a multi-model verification ensemble fused with Weighted Box Fusion.",
        "EMA confidence smoothing and a three-condition temporal gate filter out transient false positives.",
        "Benchmark dashboard comparing each detector's speed and accuracy side by side, with an offline fallback.",
      ],
    },
    {
      id: "fintrack",
      title: "FinTrack",
      description:
        "Personal finance app to log income and spending, see where money goes by category, and get AI-written savings advice.",
      tags: ["Node.js", "Express", "PostgreSQL", "Gemini", "ApexCharts", "Tailwind CSS"],
      Livelink: "https://fintrack-6zz7.onrender.com/",
      gitHubLink: "https://github.com/prince-2003/FinTrack",
      date: "OCT 2024",
      category: "PRODUCT",
      highlights: [
        "Gemini reads your balance, savings target and category spend and writes a short, rupee-specific savings tip.",
        "Advice is cached and only regenerated when your data changes, so dashboard loads don't call the model.",
        "Dashboard data comes from five parallel Postgres queries; sessions are stored in Postgres with bcrypt-hashed passwords.",
      ],
    },
  ],

  /**
   * Interactive UI demos listed in the archive under "UI CRAFTS" (menu, tabs
   * and toast components are built in). Off for launch; to show one, add an
   * entry with `craftComponentKey` and add "UI CRAFTS" to the archive filters.
   */
  crafts: [],

  // Written for founders and teams hiring a freelancer. DRAFT: make sure
  // every promise here is one you're happy to keep.
  faqs: [
    {
      question: "What can you build for me?",
      answer:
        "Backend APIs and services, AI features such as search and Q&A over your own documents or voice assistants, and complete web or mobile apps — plus the unglamorous parts like payments, logistics integrations and admin dashboards.",
    },
    {
      question: "I have an idea, not a spec. Can you still help?",
      answer:
        "Yes. We start with a short call, I turn the idea into a written scope with milestones, and you approve it before any code is written, so you know what you're getting and when.",
    },
    {
      question: "How does a project with you run?",
      answer:
        "Milestone by milestone. You get regular progress updates and a live link to try the work as it's built, and the project ends with deployment, the source code and documentation handed over to you.",
    },
    {
      question: "Can you work on an existing codebase?",
      answer:
        "Yes — adding features, fixing performance problems, untangling legacy code or taking over a project mid-way. I read before I rewrite.",
    },
    {
      question: "How do we get started?",
      answer:
        "Copy my email from this page and send a few lines about what you're building, your timeline and your budget. I'll reply with next steps.",
    },
  ],
  footer: {
    label: "DISPATCH & CONTACT",
    heading: "LET'S BUILD SOMETHING THAT HOLDS UP",
    blurb:
      "Always up for conversations on backend systems, AI pipelines and thoughtful web engineering.",
    colophon: "ANTON · INTER · MARTIAN MONO",
    credits: [
      {
        prefix: "Design after",
        name: "Zhou Jason",
        href: "https://superdesign.dev/library/animated-scroll-printed-product-page-warm-cream-and-red-editorial-with-a-horizontal-card-rail",
      },
      {
        prefix: "config architecture after",
        name: "Lokendra Kushwah",
        href: "https://github.com/lokendrakushwah12",
      },
    ],
    workRailLabel: "WORK RAIL",
  },
};

export default userData;
