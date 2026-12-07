import { mdxComponents } from "@/components/editorial/mdxComponents";
import fs from "fs";
import matter from "gray-matter";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { notFound } from "next/navigation";
import path from "path";

interface WorkMatter {
  title: string;
  description: string;
}

// Read once at build time; the page is fully static.
export const dynamic = "force-static";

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
          <MDXRemote source={content} components={mdxComponents} />
        </div>
      </article>
    </main>
  );
}
