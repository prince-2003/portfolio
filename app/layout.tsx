import EditorialFooter from "@/components/editorial/bands/EditorialFooter";
import RevealObserver from "@/components/editorial/RevealObserver";
import SectionViewTracker from "@/components/editorial/SectionViewTracker";
import Topbar from "@/components/editorial/Topbar";
import { PostHogProvider } from "@/components/PostHogProvider";
import { ToastProvider } from "@/components/ui/toast";
import { profile, profileLinks } from "@/config/profile";
import { siteConfig } from "@/config/site";
import { themeCssVars } from "@/config/theme";
import userData from "@/config/userData";
import { anton, inter, martianMono } from "@/lib/fonts";
import {
  buildFooterRoutes,
  buildNavItems,
  pageHrefs,
  sectionNumbers,
} from "@/lib/sections";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

// icon.png and apple-icon.png in app/ are picked up automatically.
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: siteConfig.titleTemplate },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.author.name, url: profileLinks.github }],
  creator: siteConfig.author.name,
  keywords: [...siteConfig.keywords],
  category: siteConfig.category,
  manifest: "/manifest.json",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(siteConfig.googleVerification || siteConfig.bingVerification
    ? {
        verification: {
          ...(siteConfig.googleVerification
            ? { google: siteConfig.googleVerification }
            : {}),
          ...(siteConfig.bingVerification
            ? { other: { "msvalidate.01": siteConfig.bingVerification } }
            : {}),
        },
      }
    : {}),
  openGraph: {
    type: "profile",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    url: "/",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.jobTitle}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    ...(siteConfig.author.twitter ? { creator: siteConfig.author.twitter } : {}),
    images: [
      { url: siteConfig.ogImage, alt: `${siteConfig.name} — ${siteConfig.jobTitle}` },
    ],
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: siteConfig.themeColor.light },
    { media: "(prefers-color-scheme: dark)", color: siteConfig.themeColor.dark },
  ],
};

const navItems = buildNavItems(userData);
const knownPageHrefs = pageHrefs(userData);
const footerRoutes = buildFooterRoutes(userData);
const footerNumber = sectionNumbers(userData).footer;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { analytics } = siteConfig;

  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable} ${martianMono.variable}`}
      style={themeCssVars}
      suppressHydrationWarning
    >
      <body className="min-h-svh bg-[var(--cream)] font-sans text-[var(--ink)] antialiased">
        <PostHogProvider>
          <ToastProvider position="bottom-right">
            <RevealObserver />
            <SectionViewTracker />
            <Topbar
              brandName={userData.personalInfo.name}
              brandAccent={profile.handle ? `@${profile.handle}` : undefined}
              navItems={navItems}
              pageHrefs={knownPageHrefs}
            />
            {children}
            <EditorialFooter
              sectionNumber={footerNumber}
              copy={userData.footer}
              availability={userData.dossier.availability}
              name={userData.personalInfo.name}
              email={userData.personalInfo.email}
              githubUser={siteConfig.author.github}
              channels={{
                github: userData.personalInfo.github,
                twitter: userData.personalInfo.twitter,
                linkedin: userData.personalInfo.linkedin,
              }}
              routes={footerRoutes}
            />
          </ToastProvider>
        </PostHogProvider>

        {analytics.umami.websiteId && analytics.umami.url && (
          <Script
            src={analytics.umami.url}
            data-website-id={analytics.umami.websiteId}
            strategy="lazyOnload"
          />
        )}
        {analytics.clarity.projectId && (
          <Script id="clarity-script" strategy="lazyOnload">
            {`
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "${analytics.clarity.projectId}");
            `}
          </Script>
        )}
        {analytics.visitors.token && (
          <Script
            src="https://cdn.visitors.now/v.js"
            data-token={analytics.visitors.token}
            strategy="lazyOnload"
          />
        )}
      </body>
    </html>
  );
}
