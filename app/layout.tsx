import EditorialFooter from "@/components/editorial/bands/EditorialFooter";
import RevealObserver from "@/components/editorial/RevealObserver";
import Topbar from "@/components/editorial/Topbar";
import { PostHogProvider } from "@/components/PostHogProvider";
import { ToastProvider } from "@/components/ui/toast";
import { siteConfig } from "@/config/site";
import userData from "@/config/userData";
import { anton, inter, martianMono } from "@/lib/fonts";
import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.name,
  description: siteConfig.description,
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    images: [
      {
        url: "/openGraph.png?v=3",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: ["/openGraph.png?v=3"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable} ${martianMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" type="image/png" sizes="32x32" href="/icon.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        {siteConfig.analytics?.umami?.websiteId && (
          <Script
            src={siteConfig.analytics.umami.url}
            data-website-id={siteConfig.analytics.umami.websiteId}
            strategy="lazyOnload"
          />
        )}
        {siteConfig.analytics?.clarity?.projectId && (
          <Script id="clarity-script" strategy="afterInteractive">
            {`
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "${siteConfig.analytics.clarity.projectId}");
            `}
          </Script>
        )}
        {siteConfig.analytics?.visitors?.token && (
          <Script
            src="https://cdn.visitors.now/v.js"
            data-token={siteConfig.analytics.visitors.token}
          />
        )}
      </head>
      <body className="min-h-svh bg-[var(--cream)] font-sans text-[var(--ink)] antialiased">
        <PostHogProvider>
          <ToastProvider position="bottom-right">
            <RevealObserver />
            <Topbar
              brandName={userData.personalInfo.name}
              sections={userData.sections}
            />
            {children}
            <EditorialFooter />
          </ToastProvider>
        </PostHogProvider>
      </body>
    </html>
  );
}
