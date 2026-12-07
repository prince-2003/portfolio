"use client";

import { track } from "@/lib/analytics";
import type { FaqItem, HomeSectionsConfig } from "@/types";
import Link from "next/link";
import { memo, type CSSProperties } from "react";
import SplitText from "../SplitText";

export interface BlogSummary {
  slugPath: string;
  title: string;
  description: string;
  date?: string;
}

interface WritingFaqBandProps {
  blogs: BlogSummary[];
  faqs: FaqItem[];
  config: HomeSectionsConfig["writing"];
  number: string;
}

function WritingFaqBand({ blogs, faqs, config, number }: WritingFaqBandProps) {
  // With no posts and no empty-state text, only the FAQ column is shown.
  const showPosts = blogs.length > 0 || Boolean(config.emptyText);
  const showFaqs = faqs.length > 0;
  const twoColumns = showPosts && showFaqs;

  return (
    <section
      id="writing"
      data-track-section="writing"
      data-track-number={number}
      aria-label="Writing and Frequently Asked Questions"
      className="border-t-[1.5px] border-[var(--ink)] bg-[var(--cream)] px-gutter py-section text-[var(--ink)]"
    >
      <div
        className={`mx-auto grid max-w-[1440px] gap-band lg:gap-12 ${
          twoColumns ? "lg:grid-cols-2" : ""
        }`}
      >
        {/* Writing Column */}
        {showPosts && (
          <div className="flex flex-col gap-block">
            <div className="border-b-[1.5px] border-[var(--ink)] pb-stack">
              <p className="mono-furniture mb-1 text-[var(--red)]" data-rev="">
                {number}A / {config.label}
              </p>
              <h2 className="font-display-anton text-h2">
                <SplitText text={config.heading} />
              </h2>
            </div>

            {blogs.length === 0 ? (
              <p className="mono-furniture text-[var(--muted)]">
                {config.emptyText}
              </p>
            ) : (
              <div className="divide-y divide-[var(--hairline)] border-b border-[var(--hairline)]">
                {blogs.map((blog, idx) => (
                  <Link
                    key={blog.slugPath}
                    href={`/${blog.slugPath}`}
                    data-rev=""
                    style={{ "--d": `${idx * 55}ms` } as CSSProperties}
                    className="group block py-4 transition-colors hover:bg-[var(--paper)]/60"
                  >
                    <div className="mono-furniture mb-1 flex items-center justify-between gap-2">
                      <span className="text-[var(--red)]">
                        {blog.date || "UNDATED"}
                      </span>
                      <span className="text-[var(--muted)] group-hover:text-[var(--ink)]">
                        READ ENTRY ↗
                      </span>
                    </div>
                    <h3 className="font-display-anton text-2xl text-[var(--ink)] group-hover:text-[var(--red)] transition-colors">
                      {blog.title}
                    </h3>
                    {blog.description && (
                      <p className="mt-1.5 text-sm text-[var(--muted)]">
                        {blog.description}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        {/* FAQ Column */}
        {showFaqs && (
          <div className="flex flex-col gap-block">
            <div className="border-b-[1.5px] border-[var(--ink)] pb-stack">
              <p className="mono-furniture mb-1 text-[var(--red)]" data-rev="">
                {twoColumns ? `${number}B` : number} / {config.faqLabel}
              </p>
              <h2 className="font-display-anton text-h2">
                <SplitText text={config.faqHeading} />
              </h2>
            </div>

            <div className="divide-y divide-[var(--hairline)] border-b border-[var(--hairline)]">
              {faqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  data-rev=""
                  style={{ "--d": `${idx * 55}ms` } as CSSProperties}
                  className="faq-item py-4"
                  onToggle={(e) => {
                    if (e.currentTarget.open) {
                      track("faq_opened", { question: faq.question });
                    }
                  }}
                >
                  <summary className="flex items-center justify-between gap-4">
                    <span className="text-base font-medium text-[var(--ink)]">
                      {faq.question}
                    </span>
                    <span className="faq-plus" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[var(--muted)]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default memo(WritingFaqBand);
