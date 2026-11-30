import ImageModal from "@/components/ui/image-modal";
import fs from "fs";
import matter from "gray-matter";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { notFound } from "next/navigation";
import path from "path";
import React from "react";

interface WorkMatter {
  title: string;
  description: string;
}

const components = {
  h1: ({ children }: { children: React.ReactNode }) => (
    <h1 className="font-display-anton mb-6 mt-8 text-3xl sm:text-4xl text-[var(--ink)]">
      {children}
    </h1>
  ),
  h2: ({ children }: { children: React.ReactNode }) => (
    <h2 className="font-display-anton mb-4 mt-8 text-2xl sm:text-3xl text-[var(--ink)]">
      {children}
    </h2>
  ),
  h3: ({ children }: { children: React.ReactNode }) => (
    <h3 className="font-display-anton mb-3 mt-6 text-xl text-[var(--ink)]">
      {children}
    </h3>
  ),
  p: ({ children }: { children: React.ReactNode }) => {
    const hasBlockElements = React.Children.toArray(children).some(
      (child) => React.isValidElement(child) && child.type === "div"
    );

    if (hasBlockElements) {
      return (
        <div className="mb-4 max-w-[68ch] text-base leading-relaxed text-[var(--ink)]/85">
          {children}
        </div>
      );
    }

    return (
      <p className="mb-4 max-w-[68ch] text-base leading-relaxed text-[var(--ink)]/85">
        {children}
      </p>
    );
  },
  ul: ({ children }: { children: React.ReactNode }) => (
    <ul className="mb-4 list-disc list-inside space-y-2 text-[var(--ink)]/85">
      {children}
    </ul>
  ),
  li: ({ children }: { children: React.ReactNode }) => (
    <li className="text-[var(--ink)]/85">{children}</li>
  ),
  strong: ({ children }: { children: React.ReactNode }) => (
    <strong className="font-semibold text-[var(--ink)]">{children}</strong>
  ),
  img: ({ src, alt }: { src?: string; alt?: string }) => (
    <ImageModal src={src ?? ""} alt={alt ?? ""} />
  ),
  code: ({ children }: { children: React.ReactNode }) => (
    <code className="border border-[var(--hairline)] bg-[var(--cream)] px-1.5 py-0.5 font-mono text-sm text-[var(--ink)]">
      {children}
    </code>
  ),
  hr: () => <hr className="my-8 border-t border-[var(--hairline)]" />,
};

async function getWorkContent() {
  const filePath = path.join(process.cwd(), "content", "work.mdx");

  try {
    const fileContent = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(fileContent);

    return {
      frontmatter: data as WorkMatter,
      content,
    };
  } catch {
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const workData = await getWorkContent();

  if (!workData) {
    return {
      title: "Work Experience Not Found",
    };
  }

  return {
    title: workData.frontmatter.title,
    description: workData.frontmatter.description,
  };
}

export default async function WorkPage() {
  const workData = await getWorkContent();

  if (!workData) {
    notFound();
  }

  const { frontmatter, content } = workData;

  return (
    <main className="min-h-svh bg-[var(--cream)] px-4 pb-20 pt-20 text-[var(--ink)] sm:px-6">
      <article className="mx-auto max-w-4xl border-[1.5px] border-[var(--ink)] bg-[var(--paper)] p-6 sm:p-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b-[1.5px] border-[var(--ink)] pb-4">
          <Link
            href="/"
            className="mono-furniture border border-[var(--ink)] px-3 py-1.5 text-[var(--ink)] hover:border-[var(--red)] hover:text-[var(--red)] transition-colors"
          >
            ← BACK TO INDEX
          </Link>
          <span className="mono-furniture text-[var(--red)]">WORK DOSSIER</span>
        </div>

        <h1 className="font-display-anton mb-8 text-4xl sm:text-6xl text-[var(--ink)]">
          {frontmatter.title}
        </h1>

        <div className="prose max-w-none border-t border-[var(--hairline)] pt-6 [&_img]:my-6 [&_img]:border-[1.5px] [&_img]:border-[var(--ink)]">
          <MDXRemote source={content} components={components} />
        </div>
      </article>
    </main>
  );
}
