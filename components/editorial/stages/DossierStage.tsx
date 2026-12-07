"use client";

import type { DossierConfig, HomeSectionsConfig } from "@/types";
import { memo, type RefObject } from "react";
import CopyEmailButton from "../CopyEmailButton";
import DossierBlueprintCanvas from "../plates/DossierBlueprintCanvas";
import SplitText from "../SplitText";

interface DossierStageProps {
  stageRef: RefObject<HTMLElement | null>;
  dossier: DossierConfig;
  phase: number;
  config: HomeSectionsConfig["dossier"];
  number: string;
}

/**
 * Scroll progress each phase cue jumps to, one per phase. Each lands just
 * inside its phase (see DOSSIER_PHASE_STARTS in ScrollChoreographer).
 */
const PHASE_CUE_TARGETS = [0.05, 0.3, 0.56, 0.84] as const;

const stubButtonClass =
  "mono-furniture border-[1.5px] border-[var(--ink)] bg-[var(--paper)] px-3 py-1.5 text-[var(--ink)] hover:border-[var(--red)] hover:text-[var(--red)] transition-colors";

function DossierStage({
  stageRef,
  dossier,
  phase,
  config,
  number,
}: DossierStageProps) {
  const stubOpen = phase >= 3;
  const statusIndex = Math.min(3, Math.max(0, phase));

  const jumpToPhase = (targetP4: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    const span = Math.max(1, stage.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: absoluteTop + span * targetP4,
      behavior: "smooth",
    });
  };

  const rows = [
    { label: "STACK", value: dossier.stackRowValue, pending: "———", from: 0 },
    {
      label: "VERIFIED",
      value: dossier.verifiedRowValue,
      pending: "PENDING",
      from: 1,
    },
    { label: "WINDOW", value: dossier.windowRowValue, pending: "———", from: 2 },
  ];

  return (
    <section
      id="dossier"
      ref={stageRef}
      aria-label="Developer Dossier"
      className="stage-pinned stage-tablet-flow border-t-[1.5px] border-[var(--ink)] bg-[var(--loam)] text-[var(--cream)]"
      style={{ height: `${config.scrollSvh}svh` }}
    >
      <div className="stage__sticky flex items-center px-4 py-16 sm:px-6 lg:py-12">
        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          {/* Left Column */}
          <div className="artifact-copy relative z-10 min-w-0 space-y-4 max-lg:!transform-none sm:space-y-5">
            <p className="mono-furniture text-[var(--red)]" data-rev="">
              {number} / {config.label}
            </p>
            <h2 className="font-display-anton text-4xl sm:text-6xl text-[var(--cream)]">
              <SplitText text={config.heading} />
            </h2>
            <p className="max-w-[52ch] text-sm sm:text-base leading-relaxed text-[var(--muted-dark)]">
              <SplitText text={dossier.bioLede} delayStepMs={22} />
            </p>

            <div className="space-y-2 border-t border-[var(--hairline-dark)] pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="mono-furniture min-w-0 text-[var(--cream)]">
                  {dossier.phaseStatus[statusIndex]}
                </span>
                <span className="mono-furniture shrink-0 text-[var(--red)]">
                  PHASE {statusIndex + 1} / 4
                </span>
              </div>
              <div className="relative h-[2px] w-full bg-[var(--hairline-dark)]">
                <div
                  className="absolute inset-0 origin-left bg-[var(--red)]"
                  style={{ transform: "scaleX(var(--packet-meter, 0))" }}
                />
              </div>
            </div>

            <ul className="hidden space-y-2 sm:block">
              {dossier.phaseCues.map((label, idx) => {
                const active = phase >= idx;
                return (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => jumpToPhase(PHASE_CUE_TARGETS[idx])}
                      className={`mono-furniture w-full cursor-pointer border-l-2 pl-3 text-left transition-opacity duration-200 ${
                        active
                          ? "border-[var(--red)] text-[var(--cream)] opacity-100"
                          : "border-[var(--hairline-dark)] text-[var(--muted-dark)] opacity-55 hover:opacity-90"
                      }`}
                    >
                      {label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Column: 3:4 Paper Dossier */}
          <div className="flex justify-center lg:justify-end">
            <article className="packet flex w-full max-w-[440px] flex-col border-[1.5px] border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] max-lg:!opacity-100 max-lg:!transform-none lg:max-h-[calc(100svh-96px)] lg:aspect-[3/4]">
              {/* Header Block */}
              <div className="border-b-[1.5px] border-[var(--ink)] px-4 py-3">
                <div className="mono-furniture mb-1 flex items-center justify-between text-[var(--muted)]">
                  <span>{dossier.specimenId}</span>
                  <span>{dossier.locationTag}</span>
                </div>
                <h3 className="font-display-anton text-2xl sm:text-3xl text-[var(--ink)]">
                  {dossier.fullName}
                </h3>
                <p className="mono-furniture mt-0.5 text-[var(--red)]">
                  {dossier.disciplineLine}
                </p>
              </div>

              {/* Middle Blueprint Plate */}
              <div className="h-[110px] sm:h-[150px] lg:h-auto lg:min-h-[100px] lg:flex-1 border-b-[1.5px] border-[var(--ink)]">
                <DossierBlueprintCanvas phase={phase} />
              </div>

              {/* Three Mono Foot Rows */}
              <div className="divide-y divide-[var(--hairline)] border-b-2 border-dashed border-[var(--ink)] text-xs">
                {rows.map((row) => {
                  const revealed = phase >= row.from;
                  return (
                    <div
                      key={row.label}
                      data-rev=""
                      className="flex items-center justify-between gap-3 px-4 py-2"
                    >
                      <span className="mono-furniture shrink-0 text-[var(--muted)]">
                        {row.label}
                      </span>
                      <span
                        className={`mono-furniture min-w-0 truncate text-right ${
                          revealed ? "text-[var(--red)]" : "text-[var(--muted)]"
                        }`}
                      >
                        {revealed ? row.value : row.pending}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Perforation Gap + Gated Tear-Off Stub. The gap opens once
                  per phase change (a CSS transition), not on every scroll frame. */}
              <div
                className={`packet-perf-gap bg-[var(--loam)]/10 ${
                  stubOpen ? "is-open" : ""
                }`}
              />
              <div
                aria-hidden={!stubOpen}
                className={`flex items-center justify-between gap-2 bg-[var(--cream)] px-4 py-3 transition-opacity duration-200 ${
                  stubOpen
                    ? "pointer-events-auto opacity-100"
                    : "pointer-events-none opacity-45"
                }`}
              >
                {dossier.resumeUrl ? (
                  <a
                    href={dossier.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={stubOpen ? 0 : -1}
                    className={stubButtonClass}
                  >
                    RESUME.PDF ↗
                  </a>
                ) : (
                  <span className="mono-furniture border border-[var(--hairline)] px-3 py-1.5 text-[var(--muted)]">
                    RESUME // PENDING
                  </span>
                )}

                <CopyEmailButton
                  email={dossier.email}
                  label="COPY EMAIL"
                  copiedLabel="COPIED ✓"
                  tabIndex={stubOpen ? 0 : -1}
                  className={`${stubButtonClass} cursor-pointer`}
                />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(DossierStage);
