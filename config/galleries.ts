import type { ArtPlate, GalleryPageConfig } from "@/types";

/**
 * Image galleries. Local images are pre-optimised WebP; width/height are the
 * file's real pixel size so the browser can reserve space before they load.
 */

export const designGallery: GalleryPageConfig = {
  title: "Design Work",
  description: "Selected design and frontend engineering work.",
  ogImage: "/openGraph-design.jpg",
  items: [
    {
      src: "/work/pin-it.webp",
      width: 923,
      height: 668,
      alt: "Pin It - Events management and content scheduling platform",
      title: "Pin It",
      description: "Events management platform",
    },
    {
      src: "/work/visa.webp",
      width: 1800,
      height: 1535,
      alt: "Visa Friendly - Visa-Sponsored Jobs & Internships, All In One Place.",
      title: "Visa Friendly",
      description: "Visa sponsorship job platform",
    },
    {
      src: "/work/kalyxa.webp",
      width: 1800,
      height: 1163,
      alt: "Kalyxa - Transform your style with AI & Expert Stylist",
      title: "Kalyxa",
      description: "Transform your style with AI & Expert Stylist",
    },
    {
      src: "/work/opensight.webp",
      width: 1800,
      height: 1023,
      alt: "OpenSight - Watch how AI talks about your brand",
      title: "OpenSight",
      description: "Watch how AI talks about your brand",
    },
    {
      src: "/work/cauldron.webp",
      width: 1800,
      height: 1153,
      alt: "Cauldron - Faceless Video Engine",
      title: "Cauldron",
      description: "Faceless video generation and editing platform",
    },
    {
      src: "/work/karigar.webp",
      width: 1607,
      height: 1590,
      alt: "Karigar - Skilled worker marketplace and architect platform",
      title: "Karigar",
      description: "AI-powered skilled worker marketplace",
    },
    {
      src: "/work/litmus.webp",
      width: 1800,
      height: 1567,
      alt: "Litmus - Advanced AI-powered content analysis to detect misinformation and assess credibility with precision",
      title: "Litmus",
      description: "AI-powered content analysis platform",
    },
    {
      src: "/work/meet-bot.webp",
      width: 1800,
      height: 1097,
      alt: "Meet Bot - Automated meeting scheduling for zoom",
      title: "Meet Bot",
      description: "AI meeting scheduling and management assistant",
    },
    {
      src: "/work/breethr.webp",
      width: 1800,
      height: 1567,
      alt: "Breethr - Wellness and breathing exercise application with air quality tracking",
      title: "Breethr",
      description: "Personalized wellness and breathing exercise app",
    },
    {
      src: "/work/bounce-daily.webp",
      width: 1800,
      height: 1567,
      alt: "Bounce Daily - Rent your vehicle by the day, week, or month",
      title: "Bounce Daily",
      description: "Vehicle rental platform",
    },
    {
      src: "/work/os-white.webp",
      width: 2048,
      height: 1166,
      alt: "OpenSight dashboard - Watch how AI talks about your brand",
      title: "OpenSight dashboard",
      description: "Watch how AI talks about your brand",
    },
  ],
};

const HUMAN_BEHAVIOR_IMAGE_IDS = [
  "d6hbOsQeI0BH9x9YJt7Nf6GBmIrYqKWXyVCHewvxFMtQJiZk",
  "d6hbOsQeI0BHxnn3KC2vR1XpWsV4ehqOwfuF5I0PzoGKE9LU",
  "d6hbOsQeI0BHQlbVLDFxYeqwhEJgoHLskzf5j1AavdtP9GbD",
  "d6hbOsQeI0BHEgAzPGxfOpVWmAals04LzBYREJPGitNjxSkF",
  "d6hbOsQeI0BH7RgpofhiDFe01CwNpLvXt3HTj2EVrBJxYRa4",
  "d6hbOsQeI0BHHkAkDolRyc1ql7wTuQmbPe3Sf0NBrFnK2U9W",
  "d6hbOsQeI0BHSyNfEvob58u7CBmOenMgQG6yDko3pNYsfRti",
  "d6hbOsQeI0BHqQPt4cD4jlbQDAWMP1dpTC6tcSi3gLyfHX8Y",
  "d6hbOsQeI0BHNFBMGZv5JmkHOG98YMCdKuLRrcAqaXB0l4FQ",
  "d6hbOsQeI0BHGsY2cLwutldOqgcI7KST3RaUjx0NbXvwVkWh",
  "d6hbOsQeI0BHnjRgH2sNwGP6u2V7yMxZOFcneY4CdT3A8zva",
  "d6hbOsQeI0BHwdTkIO8FWtzV7ysTK5dC8iM4hrSUlnDELYJp",
  "d6hbOsQeI0BHFsccHr6k6s5nh2JmNZLVYyag01IeqAdp4zUc",
  "d6hbOsQeI0BHok5Trs1Bcg5lhfGPsJdKZarTeAkQz4Y19IvH",
  "d6hbOsQeI0BHPXB3iDHijwU0kEvXDo4azbTh37O6spN1IKn2",
  "d6hbOsQeI0BHkJQOan5QZS7Mrjequt53cbDAKgvNaniTpwH1",
  "d6hbOsQeI0BHhbSv9LO9xF3LcTkvDSoQnzUBEXWmr2Nas01w",
  "d6hbOsQeI0BH7aR5UShiDFe01CwNpLvXt3HTj2EVrBJxYRa4",
  "d6hbOsQeI0BHJGu2xAKBhVqWEBiPUyYl51A3fDjTHsgN4IRw",
  "d6hbOsQeI0BHTz78LxGGSNWC8p7PYsDow39F5OQqHJgzMUXy",
  "d6hbOsQeI0BH9obSUA7Nf6GBmIrYqKWXyVCHewvxFMtQJiZk",
  "d6hbOsQeI0BH5ZwmoLYeuAJIFOXMYR4hsxvS7DzPqWrC2yVL",
  "d6hbOsQeI0BHTyR0FHGGSNWC8p7PYsDow39F5OQqHJgzMUXy",
  "d6hbOsQeI0BHWaOlAdZ8Ea1GA2YQPlJm9CjozLBcqxXDpS4f",
  "d6hbOsQeI0BHhPp62KO9xF3LcTkvDSoQnzUBEXWmr2Nas01w",
];

export const humanBehaviorGallery: GalleryPageConfig = {
  title: "Human Behavior Design Engineering Work",
  description: "Design engineering work revamping the Human Behavior dashboard.",
  items: HUMAN_BEHAVIOR_IMAGE_IDS.map((id, index) => ({
    src: `https://utfs.io/f/${id}`,
    alt: `Human Behavior dashboard design ${index + 1}`,
  })),
};

/** Plates on the /art infinite canvas. 760×950 WebP thumbnails. */
export const artPlates: ArtPlate[] = [
  { url: "/thumbs/pin-it.webp", title: "Pin-It" },
  { url: "/thumbs/opensight.webp", title: "Opensight" },
  { url: "/thumbs/litmus.webp", title: "Litmus" },
  { url: "/thumbs/karigar.webp", title: "Karigar" },
  { url: "/thumbs/kalyxa.webp", title: "Kalyxa" },
  { url: "/thumbs/cauldron.webp", title: "Cauldron" },
  { url: "/thumbs/breethr.webp", title: "Breethr" },
  { url: "/thumbs/bounce-daily.webp", title: "Bounce Daily" },
  { url: "/thumbs/stashr.webp", title: "Stashr Index" },
  { url: "/thumbs/pixa.webp", title: "Pixa/UI Plate" },
  { url: "/thumbs/meet-bot.webp", title: "Meet-Bot Relay" },
  { url: "/thumbs/anubhav.webp", title: "Anubhav Archive" },
  { url: "/thumbs/emblem.webp", title: "Emblem Mark" },
  { url: "/thumbs/pfp.webp", title: "Portrait Study" },
];
