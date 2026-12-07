"use client";

import { track } from "@/lib/analytics";
import type { Experience, HomeSectionsConfig } from "@/types";
import Link from "next/link";
import { memo, type CSSProperties, type RefObject } from "react";
import ContourBandCanvas from "../plates/ContourBandCanvas";
import SplitText from "../SplitText";
import { OutboundLink } from "../TrackedLink";
import { useActiveItemViewed } from "../useActiveItemViewed";

interface ExperienceStageProps {
  stageRef: RefObject<HTMLElement | null>;
  experience: Experience[];
  activeChapter: number;
  config: HomeSectionsConfig["experience"];
  number: string;
}

function ExperienceStage({
  stageRef,
  experience,
  activeChapter,
  config,
  number,
}: ExperienceStageProps) {
  const count = Math.max(1, experience.length);

  useActiveItemViewed(stageRef, activeChapter, (index) => {
    const item = experience[index];
    if (item) {
      track("chronology_chapter_viewed", {
        chapter: index + 1,
        company: item.company,
      });
    }
  });
  const stageHeight = `${config.scrollSvhBase + count * config.scrollSvhPerEntry}svh`;

  return (
    <section
      id="experience"
      data-track-section="experience"
      data-track-number={number}
      ref={stageRef}
      aria-label="Experience Topography"
      className="stage-pinned border-t-[1.5px] border-[var(--ink)] bg-[var(--cream)] text-[var(--ink)]"
      style={{ height: stageHeight }}
    >
      <div className="stage__sticky stage-frame flex flex-col justify-center">
        <ContourBandCanvas />

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-block border-[1.5px] border-[var(--ink)] bg-[var(--cream)]/92 p-gutter">
          <div className="flex flex-col gap-stack lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mono-furniture mb-1 text-[var(--red)]" data-rev="">
                {number} / {config.label}
              </p>
              <h2 className="font-display-anton text-h2">
                <SplitText text={config.heading} />
              </h2>
            </div>
            <div className="motion-only flex items-center gap-3">
              <span
                className="mono-furniture shrink-0 tabular-nums text-[var(--muted)]"
                aria-live="polite"
                data-chapter-counter=""
              >
                CHAPTER {String(activeChapter + 1).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")}
              </span>
              {/* Below lg one chapter shows at a time; this tracks the walk. */}
              <div className="relative h-[2px] flex-1 bg-[var(--hairline)] lg:hidden">
                <div
                  className="absolute inset-0 origin-left bg-[var(--red)]"
                  style={{ transform: "scaleX(var(--season-progress, 0))" }}
                />
              </div>
            </div>
          </div>

          {/* chapter-stack: below lg every chapter shares one grid cell and
              the active one slides in (see globals.css). */}
          <div
            className="chapter-stack grid gap-5 lg:grid-cols-[repeat(var(--chapters),minmax(0,1fr))]"
            style={{ "--chapters": count } as CSSProperties}
          >
            {experience.map((item, idx) => {
              const isActive = idx === activeChapter;
              const state = isActive
                ? "active"
                : idx < activeChapter
                  ? "before"
                  : "after";
              const firstSentence =
                item.description.split("\n")[0]?.trim() || item.role;
              const isExternalProof = item.proofUrl?.startsWith("http");

              return (
                <article
                  key={item.id}
                  data-rev=""
                  style={{ "--d": `${idx * 65}ms` } as CSSProperties}
                  data-state={state}
                  className={`chapter-card flex min-w-0 flex-col justify-between gap-3 border-t-2 pt-3 lg:transition-opacity lg:duration-300 ${
                    isActive
                      ? "is-active border-[var(--red)] lg:opacity-100"
                      : "border-[var(--hairline)] lg:opacity-30"
                  }`}
                >
                  <div>
                    <div className="mono-furniture mb-1 flex items-start justify-between gap-3">
                      <span className="shrink-0 whitespace-nowrap text-[var(--red)]">
                        CH. {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 text-right text-[var(--muted)]">
                        {item.tag || item.startDate}
                      </span>
                    </div>
                    <h3 className="font-display-anton text-[clamp(24px,1.2vw+19px,30px)] leading-[1.15] text-[var(--ink)]">
                      {item.link ? (
                        <OutboundLink
                          kind="other"
                          href={item.link}
                          className="hover:text-[var(--red)] transition-colors"
                        >
                          {item.company}
                        </OutboundLink>
                      ) : (
                        item.company
                      )}
                    </h3>
                    <p className="mono-furniture mt-1 text-[var(--ink)]">
                      {item.role} · {item.startDate} – {item.endDate}
                    </p>
                    <p className="mt-2 line-clamp-3 text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
                      {firstSentence}
                    </p>
                  </div>

                  {item.proofUrl && (
                    <div>
                      {isExternalProof ? (
                        <OutboundLink
                          kind="other"
                          href={item.proofUrl}
                          className="mono-furniture inline-block border border-[var(--ink)] bg-[var(--paper)] px-2.5 py-1 text-[var(--ink)] hover:border-[var(--red)] hover:text-[var(--red)] transition-colors"
                        >
                          {item.proofLabel || "PROOF OF WORK ↗"}
                        </OutboundLink>
                      ) : (
                        <Link
                          href={item.proofUrl}
                          className="mono-furniture inline-block border border-[var(--ink)] bg-[var(--paper)] px-2.5 py-1 text-[var(--ink)] hover:border-[var(--red)] hover:text-[var(--red)] transition-colors"
                        >
                          {item.proofLabel || "PROOF OF WORK ↗"}
                        </Link>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(ExperienceStage);
