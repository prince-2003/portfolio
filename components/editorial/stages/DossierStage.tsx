"use client";

import type {
  ArchiveLedgerItem,
  DossierConfig,
  HomeSectionsConfig,
} from "@/types";
import Image from "next/image";
import { memo, useState, type RefObject } from "react";
import CopyEmailButton from "../CopyEmailButton";
import DossierBlueprintCanvas from "../plates/DossierBlueprintCanvas";
import SplitText from "../SplitText";
import { TrackedLink } from "../TrackedLink";

interface DossierStageProps {
  stageRef: RefObject<HTMLElement | null>;
  dossier: DossierConfig;
  /** Client projects shown as proof of work; each opens the details drawer. */
  clientWork: ArchiveLedgerItem[];
  onInspect: (item: ArchiveLedgerItem) => void;
  phase: number;
  config: HomeSectionsConfig["dossier"];
  number: string;
}

/**
 * Scroll progress each phase cue jumps to, one per phase. Each lands just
 * inside its phase (see DOSSIER_PHASE_STARTS in ScrollChoreographer).
 */
const PHASE_CUE_TARGETS = [0.05, 0.3, 0.56, 0.84] as const;

/**
 * ID-card style portrait: printed in grayscale onto the paper. Falls back to
 * the name's initial when no photo is set or the file is missing.
 */
function Portrait({ src, name }: { src?: string; name: string }) {
  const [failed, setFailed] = useState(false);
  const frame =
    "relative h-[72px] w-[58px] shrink-0 overflow-hidden border-[1.5px] border-[var(--ink)] bg-[var(--cream)] sm:h-[84px] sm:w-[68px]";

  if (!src || failed) {
    return (
      <div className={`${frame} flex items-center justify-center`} aria-hidden>
        <span className="font-display-anton text-4xl text-[var(--red)]">
          {name.charAt(0)}
        </span>
      </div>
    );
  }

  return (
    <div className={frame}>
      <Image
        src={src}
        alt={`Portrait of ${name}`}
        fill
        sizes="68px"
        onError={() => setFailed(true)}
        className="object-cover object-[center_25%] mix-blend-multiply contrast-[1.08] grayscale"
      />
    </div>
  );
}

const stubButtonClass =
  "mono-furniture border-[1.5px] border-[var(--ink)] bg-[var(--paper)] px-3 py-1.5 text-[var(--ink)] hover:border-[var(--red)] hover:text-[var(--red)] transition-colors";

function DossierStage({
  stageRef,
  dossier,
  clientWork,
  onInspect,
  phase,
  config,
  number,
}: DossierStageProps) {
  const stubOpen = phase >= 3;
  const statusIndex = Math.min(3, Math.max(0, phase));
  const facts = dossier.facts;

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

  return (
    <section
      id="dossier"
      data-track-section="dossier"
      data-track-number={number}
      ref={stageRef}
      aria-label="Developer Dossier"
      className="stage-pinned stage-tablet-flow border-t-[1.5px] border-[var(--ink)] bg-[var(--loam)] text-[var(--cream)]"
      style={{ height: `${config.scrollSvh}svh` }}
    >
      <div className="stage__sticky stage-frame flex items-center max-lg:py-section">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-[minmax(0,1fr)] items-center gap-block lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          {/* Left Column */}
          <div className="artifact-copy relative z-10 flex min-w-0 flex-col gap-stack max-lg:!transform-none">
            <p className="mono-furniture text-[var(--red)]" data-rev="">
              {number} / {config.label}
            </p>
            <h2 className="font-display-anton text-h2-lg text-[var(--cream)]">
              <SplitText text={config.heading} />
            </h2>
            <p className="max-w-[52ch] text-sm sm:text-base leading-relaxed text-[var(--muted-dark)]">
              <SplitText text={dossier.bioLede} delayStepMs={22} />
            </p>

            {/* Step status + meter track the pinned scroll; below lg every
                fact is already revealed, so they'd only ever read 4 / 4. */}
            <div className="hidden space-y-2 border-t border-[var(--hairline-dark)] pt-4 lg:block">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="mono-furniture min-w-0 text-[var(--cream)]">
                  {facts[statusIndex].step}
                </span>
                <span className="mono-furniture shrink-0 text-[var(--red)]">
                  STEP {statusIndex + 1} / 4
                </span>
              </div>
              <div className="relative h-[2px] w-full bg-[var(--hairline-dark)]">
                <div
                  className="absolute inset-0 origin-left bg-[var(--red)]"
                  style={{ transform: "scaleX(var(--packet-meter, 0))" }}
                />
              </div>
            </div>

            <ul className="hidden space-y-2 border-t border-[var(--hairline-dark)] pt-4 sm:block lg:border-t-0 lg:pt-0">
              {facts.map((fact, idx) => {
                const active = phase >= idx;
                return (
                  <li key={fact.step}>
                    <button
                      type="button"
                      onClick={() => jumpToPhase(PHASE_CUE_TARGETS[idx])}
                      className={`mono-furniture w-full cursor-pointer border-l-2 pl-3 text-left transition-opacity duration-200 ${
                        active
                          ? "border-[var(--red)] text-[var(--cream)] opacity-100"
                          : "border-[var(--hairline-dark)] text-[var(--muted-dark)] opacity-55 hover:opacity-90"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")} — {fact.step}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Column: 3:4 Paper Dossier */}
          <div className="flex min-w-0 justify-center lg:justify-end">
            <article className="packet flex w-full min-w-0 max-w-[440px] flex-col border-[1.5px] border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] max-lg:!opacity-100 max-lg:!transform-none lg:max-h-[calc(100svh-var(--spacing-topbar)-2*var(--spacing-stage))] lg:aspect-[3/4]">
              {/* Header Block */}
              <div className="border-b-[1.5px] border-[var(--ink)] px-4 py-3">
                <div className="mono-furniture mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 text-[var(--muted)]">
                  <span className="normal-case">{dossier.cardTag}</span>
                  <span>{dossier.locationTag}</span>
                </div>
                <div className="flex items-center gap-3 sm:gap-4">
                  <Portrait src={dossier.photo} name={dossier.fullName} />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display-anton text-[clamp(26px,1.5vw+20px,30px)] leading-none text-[var(--ink)]">
                      {dossier.fullName}
                    </h3>
                    <p className="mono-furniture mt-1.5 text-[var(--red)]">
                      {dossier.disciplineLine}
                    </p>
                  </div>
                </div>
              </div>

              {/* Middle Blueprint Plate */}
              <div className="h-[110px] sm:h-[150px] lg:h-auto lg:min-h-[100px] lg:flex-1 border-b-[1.5px] border-[var(--ink)]">
                <DossierBlueprintCanvas phase={phase} />
              </div>

              {/* Client proof of work, revealed with the "proof" step */}
              {clientWork.length > 0 && (
                <div
                  className={`border-b-[1.5px] border-[var(--ink)] px-4 py-2.5 transition-opacity duration-300 ${
                    phase >= 2 ? "opacity-100" : "opacity-40"
                  }`}
                >
                  <p className="mono-furniture mb-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 text-[var(--muted)]">
                    <span>PROOF OF WORK</span>
                    <span>CLIENT PROJECTS</span>
                  </p>
                  <ul className="space-y-2 lg:space-y-1">
                    {clientWork.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => onInspect(item)}
                          className="group flex w-full cursor-pointer flex-col items-start gap-0.5 text-left sm:flex-row sm:items-baseline sm:justify-between sm:gap-3"
                        >
                          <span className="font-display-anton shrink-0 text-lg leading-tight text-[var(--ink)] transition-colors group-hover:text-[var(--red)]">
                            {item.title}
                          </span>
                          <span className="mono-furniture min-w-0 text-[var(--red)] sm:text-right lg:truncate">
                            {item.discipline} ↗
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* One row per step, filled in as the visitor scrolls */}
              <div className="divide-y divide-[var(--hairline)] border-b-2 border-dashed border-[var(--ink)] text-xs">
                {facts.map((row, idx) => {
                  const revealed = phase >= idx;
                  return (
                    <div
                      key={row.label}
                      data-rev=""
                      className="flex flex-col gap-0.5 px-4 py-2 lg:flex-row lg:items-center lg:justify-between lg:gap-3"
                    >
                      <span className="mono-furniture shrink-0 text-[var(--muted)]">
                        {row.label}
                      </span>
                      <span
                        className={`mono-furniture min-w-0 lg:truncate lg:text-right ${
                          revealed ? "text-[var(--red)]" : "text-[var(--muted)]"
                        }`}
                      >
                        {revealed ? row.value : "—"}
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
                className={`flex flex-wrap items-center justify-between gap-2 bg-[var(--cream)] px-4 py-3 transition-opacity duration-200 ${
                  stubOpen ? "opacity-100" : "opacity-70 hover:opacity-100"
                }`}
              >
                {dossier.resumeUrl ? (
                  <TrackedLink
                    href={dossier.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    event="resume_downloaded"
                    eventProps={{ location: "spec_sheet" }}
                    className={stubButtonClass}
                  >
                    RESUME.PDF ↗
                  </TrackedLink>
                ) : (
                  <span className="mono-furniture border border-[var(--hairline)] px-3 py-1.5 text-[var(--muted)]">
                    RESUME ON REQUEST
                  </span>
                )}

                <CopyEmailButton
                  email={dossier.email}
                  label="COPY EMAIL"
                  copiedLabel="COPIED ✓"
                  trackLocation="spec_sheet"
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
