"use client";

import type { Experience, HomeSectionsConfig } from "@/types";
import Link from "next/link";
import { memo, type CSSProperties, type RefObject } from "react";
import ContourBandCanvas from "../plates/ContourBandCanvas";
import SplitText from "../SplitText";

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
  const stageHeight = `${config.scrollSvhBase + count * config.scrollSvhPerEntry}svh`;

  return (
    <section
      id="experience"
      ref={stageRef}
      aria-label="Experience Topography"
      className="stage-pinned stage-mobile-flow border-t-[1.5px] border-[var(--ink)] bg-[var(--cream)] text-[var(--ink)]"
      style={{ height: stageHeight }}
    >
      <div className="stage__sticky flex flex-col justify-center px-4 py-16 sm:px-6 md:py-12">
        <ContourBandCanvas />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] space-y-6 bg-[var(--cream)]/92 p-4 border-[1.5px] border-[var(--ink)] sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mono-furniture mb-1 text-[var(--red)]" data-rev="">
                {number} / {config.label}
              </p>
              <h2 className="font-display-anton text-4xl sm:text-5xl">
                <SplitText text={config.heading} />
              </h2>
            </div>
            <span className="mono-furniture text-[var(--muted)]">
              CHAPTER {String(activeChapter + 1).padStart(2, "0")} /{" "}
              {String(count).padStart(2, "0")}
            </span>
          </div>

          <div
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-[repeat(var(--chapters),minmax(0,1fr))]"
            style={{ "--chapters": count } as CSSProperties}
          >
            {experience.map((item, idx) => {
              const isActive = idx === activeChapter;
              const firstSentence =
                item.description.split("\n")[0]?.trim() || item.role;
              const isExternalProof = item.proofUrl?.startsWith("http");

              return (
                <article
                  key={item.id}
                  data-rev=""
                  style={{ "--d": `${idx * 65}ms` } as CSSProperties}
                  className={`flex flex-col justify-between gap-3 border-t-2 pt-3 transition-opacity duration-300 max-md:opacity-100 ${
                    isActive
                      ? "is-active border-[var(--red)] opacity-100"
                      : "border-[var(--hairline)] md:opacity-30"
                  }`}
                >
                  <div>
                    <div className="mono-furniture mb-1 flex items-center justify-between gap-2">
                      <span className="text-[var(--red)]">
                        CH. {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[var(--muted)]">
                        {item.tag || item.startDate}
                      </span>
                    </div>
                    <h3 className="font-display-anton text-2xl sm:text-3xl text-[var(--ink)]">
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[var(--red)] transition-colors"
                      >
                        {item.company}
                      </a>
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
                        <a
                          href={item.proofUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mono-furniture inline-block border border-[var(--ink)] bg-[var(--paper)] px-2.5 py-1 text-[var(--ink)] hover:border-[var(--red)] hover:text-[var(--red)] transition-colors"
                        >
                          {item.proofLabel || "PROOF OF WORK ↗"}
                        </a>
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
