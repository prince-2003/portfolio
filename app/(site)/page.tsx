import EditorialPortfolio from "@/components/editorial/EditorialPortfolio";
import { profile, profileLinks } from "@/config/profile";
import { siteConfig } from "@/config/site";
import { techStack } from "@/config/techStack";
import userData from "@/config/userData";
import { getAllBlogs } from "@/lib/blogs";

function buildJsonLd() {
  const personId = `${siteConfig.url}/#person`;
  const sameAs = [profileLinks.github, profileLinks.linkedin, profileLinks.twitter].filter(
    (link): link is string => Boolean(link),
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        ...(profile.handle ? { alternateName: profile.handle } : {}),
        url: siteConfig.url,
        image: `${siteConfig.url}/profile.jpg`,
        jobTitle: siteConfig.jobTitle,
        description: siteConfig.description,
        email: `mailto:${profile.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.location.city,
          addressRegion: siteConfig.location.region,
          addressCountry: siteConfig.location.country,
        },
        sameAs,
        knowsAbout: [
          ...techStack.map((tech) => tech.name),
          "Retrieval-augmented generation",
          "Voice agents",
          "Backend engineering",
          "Web development",
          "Mobile app development",
        ],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: siteConfig.alumniOf,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        name: profile.name,
        url: siteConfig.url,
        inLanguage: siteConfig.language,
        author: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteConfig.url}/#profilepage`,
        url: siteConfig.url,
        name: siteConfig.title,
        inLanguage: siteConfig.language,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        mainEntity: { "@id": personId },
        dateModified: (siteConfig.lastUpdated
          ? new Date(siteConfig.lastUpdated)
          : new Date()
        ).toISOString(),
      },
    ],
  };
}

export default function Page() {
  const blogs = userData.sections.writing.enabled
    ? getAllBlogs().map((blog) => ({
        slugPath: blog.slugPath,
        title: blog.frontmatter.title,
        description: blog.frontmatter.description,
        date: blog.frontmatter.date,
      }))
    : [];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
      <EditorialPortfolio userData={userData} blogs={blogs} />
    </>
  );
}
