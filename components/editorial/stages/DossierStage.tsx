"use client";

import type { DossierConfig } from "@/types";
import { useState, type RefObject } from "react";
import DossierBlueprintCanvas from "../plates/DossierBlueprintCanvas";
import SplitText from "../SplitText";

interface DossierStageProps {
  stageRef: RefObject<HTMLElement | null>;
  dossier: DossierConfig;
  phase: number;
}

const PHASE_CUES = [
  { label: "01 // INDEX CORE STACK", targetP4: 0.05 },
  { label: "02 // VERIFY PRODUCTION PROOF", targetP4: 0.3 },
  { label: "03 // STAMP AVAILABILITY WINDOW", targetP4: 0.56 },
  { label: "04 // OPEN PERFORATION STUB", targetP4: 0.84 },
];

function getStatusLabel(phase: number): string {
  if (phase >= 3) return "PERFORATION OPEN // READY";
  if (phase === 2) return "STAMPING WINDOW // 03";
  if (phase === 1) return "BENCHMARK CONFIRMED // 02";
  return "LOADING DOSSIER // 01";
}

export default function DossierStage({
  stageRef,
  dossier,
  phase,
}: DossierStageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(dossier.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const stubOpen = phase >= 3;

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
      ref={stageRef}
      aria-label="Developer Dossier"
      className="stage-pinned stage-tablet-flow border-t-[1.5px] border-[var(--ink)] bg-[var(--loam)] text-[var(--cream)]"
      style={{ height: "420svh" }}
    >
      <div className="stage__sticky flex items-center px-4 py-16 sm:px-6 lg:py-12">
        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          {/* Left Column */}
          <div className="artifact-copy relative z-10 min-w-0 space-y-4 max-lg:!transform-none sm:space-y-5">
            <p className="mono-furniture text-[var(--red)]" data-rev="">
              04 / DEVELOPER DOSSIER
            </p>
            <h2 className="font-display-anton text-4xl sm:text-6xl text-[var(--cream)]">
              <SplitText text="LIVE SPEC SHEET" />
            </h2>
            <p className="max-w-[52ch] text-sm sm:text-base leading-relaxed text-[var(--muted-dark)]">
              <SplitText text={dossier.bioLede} delayStepMs={22} />
            </p>

            <div className="space-y-2 border-t border-[var(--hairline-dark)] pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="mono-furniture min-w-0 text-[var(--cream)]">
                  {getStatusLabel(phase)}
                </span>
                <span className="mono-furniture shrink-0 text-[var(--red)]">
                  PHASE {Math.max(0, phase + 1)} / 4
                </span>
              </div>
              <div className="relative h-[2px] w-full bg-[var(--hairline-dark)]">
                <div
                  className="h-full bg-[var(--red)]"
                  style={{ width: "var(--packet-meter, 0%)" }}
                />
              </div>
            </div>

            <ul className="hidden space-y-2 sm:block">
              {PHASE_CUES.map((cue, idx) => {
                const active = phase >= idx;
                return (
                  <li key={cue.label}>
                    <button
                      type="button"
                      onClick={() => jumpToPhase(cue.targetP4)}
                      className={`mono-furniture w-full cursor-pointer border-l-2 pl-3 text-left transition-opacity duration-200 ${
                        active
                          ? "border-[var(--red)] text-[var(--cream)] opacity-100"
                          : "border-[var(--hairline-dark)] text-[var(--muted-dark)] opacity-55 hover:opacity-90"
                      }`}
                    >
                      {cue.label}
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
                <div
                  data-rev=""
                  className="flex items-center justify-between gap-3 px-4 py-2"
                >
                  <span className="mono-furniture shrink-0 text-[var(--muted)]">
                    STACK
                  </span>
                  <span
                    className={`mono-furniture min-w-0 truncate text-right ${
                      phase >= 0 ? "text-[var(--red)]" : "text-[var(--muted)]"
                    }`}
                  >
                    {phase >= 0 ? dossier.stackRowValue : "———"}
                  </span>
                </div>
                <div
                  data-rev=""
                  className="flex items-center justify-between gap-3 px-4 py-2"
                >
                  <span className="mono-furniture shrink-0 text-[var(--muted)]">
                    VERIFIED
                  </span>
                  <span
                    className={`mono-furniture min-w-0 truncate text-right ${
                      phase >= 1 ? "text-[var(--red)]" : "text-[var(--muted)]"
                    }`}
                  >
                    {phase >= 1 ? dossier.verifiedRowValue : "PENDING"}
                  </span>
                </div>
                <div
                  data-rev=""
                  className="flex items-center justify-between gap-3 px-4 py-2"
                >
                  <span className="mono-furniture shrink-0 text-[var(--muted)]">
                    WINDOW
                  </span>
                  <span
                    className={`mono-furniture min-w-0 truncate text-right ${
                      phase >= 2 ? "text-[var(--red)]" : "text-[var(--muted)]"
                    }`}
                  >
                    {phase >= 2 ? dossier.windowRowValue : "———"}
                  </span>
                </div>
              </div>

              {/* Perforation Gap + Gated Tear-Off Stub */}
              <div className="packet-perf-gap bg-[var(--loam)]/10" />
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
                    className="mono-furniture border-[1.5px] border-[var(--ink)] bg-[var(--paper)] px-3 py-1.5 text-[var(--ink)] hover:border-[var(--red)] hover:text-[var(--red)] transition-colors"
                  >
                    RESUME.PDF ↗
                  </a>
                ) : (
                  <span className="mono-furniture border border-[var(--hairline)] px-3 py-1.5 text-[var(--muted)]">
                    RESUME // PENDING
                  </span>
                )}

                <button
                  type="button"
                  tabIndex={stubOpen ? 0 : -1}
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="mono-furniture cursor-pointer border-[1.5px] border-[var(--ink)] bg-[var(--paper)] px-3 py-1.5 text-[var(--ink)] hover:border-[var(--red)] hover:text-[var(--red)] transition-colors"
                >
                  {copied ? "COPIED ✓" : "COPY EMAIL"}
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
