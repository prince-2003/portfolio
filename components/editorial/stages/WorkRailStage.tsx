"use client";

import { track } from "@/lib/analytics";
import type { ArchiveLedgerItem, HomeSectionsConfig } from "@/types";
import {
  memo,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import ProjectPlateCanvas from "../plates/ProjectPlateCanvas";
import { stageProgressForCard } from "../ScrollChoreographer";
import SplitText from "../SplitText";
import { useActiveItemViewed } from "../useActiveItemViewed";

interface WorkRailStageProps {
  stageRef: RefObject<HTMLElement | null>;
  projects: ArchiveLedgerItem[];
  /** Card the rail is currently on, driven by ScrollChoreographer. */
  activeIndex: number;
  onInspect: (item: ArchiveLedgerItem) => void;
  config: HomeSectionsConfig["work"];
  number: string;
}

/** Phones scroll one card at a time: a viewport to settle in, then ~65svh per card. */
const PHONE_BASE_SVH = 100;
const PHONE_SVH_PER_CARD = 65;

const stepButtonClass =
  "mono-furniture cursor-pointer border border-[var(--ink)] bg-[var(--paper)] px-2.5 py-1 text-[var(--ink)] transition-colors hover:border-[var(--red)] hover:text-[var(--red)] disabled:cursor-default disabled:opacity-35 disabled:hover:border-[var(--ink)] disabled:hover:text-[var(--ink)]";

const pad2 = (n: number) => String(n).padStart(2, "0");

function WorkRailStage({
  stageRef,
  projects,
  activeIndex,
  onInspect,
  config,
  number,
}: WorkRailStageProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [hasOverflow, setHasOverflow] = useState(true);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!viewport || !track || !stage) return;

    // offsetWidth is the untransformed layout width, padding included, so
    // the last card ends exactly on the viewport's edge (desktop) or centre
    // (phones) at progress 1. Scoped to the stage so the rail's transform is
    // the only thing it touches.
    const computeOverflow = () => {
      const overflow = Math.max(0, track.offsetWidth - viewport.clientWidth);
      stage.style.setProperty("--rail-overflow", `${overflow.toFixed(2)}px`);
      setHasOverflow(overflow > 2);
    };

    const observer = new ResizeObserver(computeOverflow);
    observer.observe(viewport);
    observer.observe(track);
    computeOverflow();

    return () => observer.disconnect();
  }, [projects.length, stageRef]);

  const count = projects.length;
  const current = Math.max(0, Math.min(count - 1, activeIndex));

  useActiveItemViewed(stageRef, current, (index) => {
    const project = projects[index];
    if (project) {
      track("rail_card_viewed", { project: project.title, position: index + 1 });
    }
  });

  const stepToCard = (nextIdx: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const clamped = Math.max(0, Math.min(count - 1, nextIdx));
    const absoluteTop = window.scrollY + stage.getBoundingClientRect().top;
    const span = Math.max(1, stage.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: absoluteTop + span * stageProgressForCard(clamped, count),
      behavior: "smooth",
    });
  };

  const stageStyle = {
    "--rail-h": `${config.scrollSvh}svh`,
    "--rail-h-phone": `${PHONE_BASE_SVH + count * PHONE_SVH_PER_CARD}svh`,
  } as CSSProperties;

  return (
    <section
      id="work"
      data-track-section="work"
      data-track-number={number}
      ref={stageRef}
      aria-label="Selected Works Rail"
      data-cards={count}
      className={`stage-pinned border-t-[1.5px] border-[var(--ink)] bg-[var(--cream)] text-[var(--ink)] ${
        hasOverflow ? "h-(--rail-h-phone) md:h-(--rail-h)" : "h-auto"
      }`}
      style={stageStyle}
    >
      <div className="stage__sticky stage-frame flex flex-col justify-between gap-stack max-md:justify-center max-md:gap-block">
        <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-stack">
          <div>
            <p className="mono-furniture mb-1 text-[var(--red)]" data-rev="">
              {number} / {config.label}
            </p>
            <h2 className="font-display-anton text-h2">
              <SplitText text={config.heading} />
            </h2>
          </div>
          {hasOverflow && (
            <p
              className="mono-furniture text-[var(--muted)]"
              data-rev=""
              style={{ "--d": "80ms" } as CSSProperties}
            >
              {config.hint}
            </p>
          )}
        </div>

        {/* Full-bleed on phones so the centred card can peek its neighbours. */}
        <div
          ref={viewportRef}
          className="mx-auto w-full max-w-[1040px] overflow-hidden py-3 max-md:-mx-gutter max-md:w-auto max-md:max-w-none"
        >
          <div ref={trackRef} className="rail-track md:px-0.5">
            {projects.map((project, idx) => (
              <article
                key={project.id}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${project.title}`}
                onClick={() => onInspect(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onInspect(project);
                  }
                }}
                data-rev=""
                data-active={idx === current ? "" : undefined}
                style={{ "--d": `${idx * 65}ms` } as CSSProperties}
                className="rail-card group flex cursor-pointer flex-col border-[1.5px] border-[var(--ink)] bg-[var(--paper)] transition-colors hover:border-[var(--red)] md:flex-[0_0_clamp(240px,26vw,300px)]"
              >
                <div className="aspect-[4/3] w-full border-b-[1.5px] border-[var(--ink)] max-md:max-h-[34svh] md:aspect-[3/4] md:max-h-[44svh]">
                  <ProjectPlateCanvas
                    slug={project.id}
                    indexCode={project.index}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2 p-3.5">
                  <div>
                    <div className="mb-1 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                      <span className="mono-furniture whitespace-nowrap text-[var(--red)]">
                        {project.statusMark}
                      </span>
                      <span className="mono-furniture ml-auto shrink-0 text-[var(--muted)] group-hover:text-[var(--ink)]">
                        INSPECT ↗
                      </span>
                    </div>
                    <h3 className="font-display-anton text-2xl text-[var(--ink)]">
                      {project.title}
                    </h3>
                  </div>
                  <p className="mono-furniture truncate text-[var(--muted)]">
                    {project.discipline}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-[1040px] items-center gap-3 sm:gap-4">
          <span
            className="mono-furniture shrink-0 tabular-nums text-[var(--ink)]"
            aria-live="polite"
            data-rail-counter=""
          >
            {hasOverflow ? `${pad2(current + 1)} / ${pad2(count)}` : `01 — ${pad2(count)}`}
          </span>
          {hasOverflow ? (
            <>
              <div className="relative h-[2px] min-w-6 flex-1 bg-[var(--hairline)]">
                <div
                  className="absolute inset-0 origin-left bg-[var(--red)]"
                  style={{ transform: "scaleX(var(--rail-progress, 0))" }}
                />
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepToCard(current - 1)}
                  disabled={current === 0}
                  className={stepButtonClass}
                >
                  ← PREV
                </button>
                <button
                  type="button"
                  onClick={() => stepToCard(current + 1)}
                  disabled={current === count - 1}
                  className={stepButtonClass}
                >
                  NEXT →
                </button>
              </div>
            </>
          ) : (
            <div className="h-[1px] flex-1 bg-[var(--hairline)]" />
          )}
        </div>
      </div>
    </section>
  );
}

export default memo(WorkRailStage);
