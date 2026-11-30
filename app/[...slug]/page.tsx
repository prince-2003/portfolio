import { getAllBlogSlugs, getBlogBySlug } from "@/lib/blogs";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

type PageProps = {
  params: Promise<{ slug: string[] }>;
};

const mdxComponents = {
  h1: ({ children }: { children: ReactNode }) => (
    <h1 className="font-display-anton mb-6 mt-8 text-3xl sm:text-4xl text-[var(--ink)]">
      {children}
    </h1>
  ),
  h2: ({ children }: { children: ReactNode }) => (
    <h2 className="font-display-anton mb-4 mt-8 text-2xl sm:text-3xl text-[var(--ink)]">
      {children}
    </h2>
  ),
  h3: ({ children }: { children: ReactNode }) => (
    <h3 className="font-display-anton mb-3 mt-6 text-xl text-[var(--ink)]">
      {children}
    </h3>
  ),
  p: ({ children }: { children: ReactNode }) => (
    <p className="mb-4 max-w-[68ch] text-base leading-relaxed text-[var(--ink)]/85">
      {children}
    </p>
  ),
  ul: ({ children }: { children: ReactNode }) => (
    <ul className="mb-4 list-disc list-inside space-y-2 text-[var(--ink)]/85">
      {children}
    </ul>
  ),
  li: ({ children }: { children: ReactNode }) => (
    <li className="text-[var(--ink)]/85">{children}</li>
  ),
  a: ({ href, children }: { href?: string; children: ReactNode }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-[var(--red)] underline-offset-4 hover:text-[var(--red)] transition-colors"
    >
      {children}
    </a>
  ),
  strong: ({ children }: { children: ReactNode }) => (
    <strong className="font-semibold text-[var(--ink)]">{children}</strong>
  ),
  code: ({ children }: { children: ReactNode }) => (
    <code className="border border-[var(--hairline)] bg-[var(--paper)] px-1.5 py-0.5 font-mono text-sm text-[var(--ink)]">
      {children}
    </code>
  ),
  hr: () => <hr className="my-8 border-t border-[var(--hairline)]" />,
};

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Blog Not Found",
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
    <main className="min-h-svh bg-[var(--cream)] px-4 pb-20 pt-20 text-[var(--ink)] sm:px-6">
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

        <h1 className="font-display-anton mb-4 text-4xl sm:text-6xl text-[var(--ink)]">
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
