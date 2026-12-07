import { siteConfig } from "@/config/site";
import { getAllBlogSlugs, getBlogBySlug } from "@/lib/blogs";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/editorial/mdxComponents";
import Link from "next/link";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string[] }>;
};

// Every post is generated at build time. Unknown paths 404 immediately
// instead of hitting the filesystem at request time on the Worker.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    return {
      title: `Page not found · ${siteConfig.name}`,
      robots: { index: false },
    };
  }

  return {
    title: blog.frontmatter.title,
    description: blog.frontmatter.description,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  return (
    <main className="min-h-svh bg-[var(--cream)] px-gutter pb-section pt-[calc(var(--spacing-topbar)+var(--spacing-block))] text-[var(--ink)]">
      <article className="mx-auto max-w-4xl border-[1.5px] border-[var(--ink)] bg-[var(--paper)] p-6 sm:p-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b-[1.5px] border-[var(--ink)] pb-4">
          <Link
            href="/#writing"
            className="mono-furniture border border-[var(--ink)] px-3 py-1.5 text-[var(--ink)] hover:border-[var(--red)] hover:text-[var(--red)] transition-colors"
          >
            ← BACK TO INDEX
          </Link>
          <span className="mono-furniture text-[var(--red)]">
            {blog.frontmatter.date ?? "UNDATED DISPATCH"}
          </span>
        </div>

        <h1 className="font-display-anton mb-4 text-h2-lg text-[var(--ink)]">
          {blog.frontmatter.title}
        </h1>

        {blog.frontmatter.description && (
          <p className="mb-8 border-b border-[var(--hairline)] pb-6 text-base text-[var(--muted)]">
            {blog.frontmatter.description}
          </p>
        )}

        <div className="prose max-w-none [&_img]:my-6 [&_img]:border-[1.5px] [&_img]:border-[var(--ink)]">
          <MDXRemote source={blog.content} components={mdxComponents} />
        </div>
      </article>
    </main>
  );
}
