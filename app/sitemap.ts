import { siteConfig } from "@/config/site";
import userData from "@/config/userData";
import { getAllBlogs } from "@/lib/blogs";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = siteConfig.lastUpdated
    ? new Date(siteConfig.lastUpdated)
    : new Date();

  const posts = userData.sections.writing.enabled ? getAllBlogs() : [];

  return [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/resume.pdf`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...posts.map((post) => ({
      url: `${siteConfig.url}/${post.slugPath}`,
      lastModified: post.frontmatter.date
        ? new Date(post.frontmatter.date)
        : lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
