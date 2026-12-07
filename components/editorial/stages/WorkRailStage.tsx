"use client";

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
import SplitText from "../SplitText";

interface WorkRailStageProps {
  stageRef: RefObject<HTMLElement | null>;
  projects: ArchiveLedgerItem[];
  onInspect: (item: ArchiveLedgerItem) => void;
  config: HomeSectionsConfig["work"];
  number: string;
}

function WorkRailStage({
  stageRef,
  projects,
  onInspect,
  config,
  number,
}: WorkRailStageProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasOverflow, setHasOverflow] = useState(true);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!viewport || !track || !stage) return;

    // Scoped to the stage so the rail's transform is the only thing it touches.
    const computeOverflow = () => {
      const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
      stage.style.setProperty(
        "--rail-overflow",
        `${overflow.toFixed(2)}px`
      );
      setHasOverflow(overflow > 2);
    };

    const observer = new ResizeObserver(computeOverflow);
    observer.observe(viewport);
    observer.observe(track);
    computeOverflow();

    return () => observer.disconnect();
  }, [projects.length, stageRef]);

  const stepToCard = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(projects.length - 1, nextIdx));
    setActiveIndex(clamped);

    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    const span = Math.max(1, stage.offsetHeight - window.innerHeight);
    const ratio =
      projects.length > 1 ? clamped / (projects.length - 1) : 0;
    const targetP3 = 0.04 + ratio * 0.92;

    window.scrollTo({
      top: absoluteTop + span * targetP3,
      behavior: "smooth",
    });
  };

  const countCode = String(projects.length).padStart(2, "0");

  return (
    <section
      id="work"
      ref={stageRef}
      aria-label="Selected Works Rail"
      className="stage-pinned stage-mobile-flow border-t-[1.5px] border-[var(--ink)] bg-[var(--cream)] text-[var(--ink)]"
      style={{ height: hasOverflow ? `${config.scrollSvh}svh` : "auto" }}
    >
      <div className="stage__sticky flex flex-col justify-between gap-6 px-4 py-16 sm:px-6 md:gap-0 md:pb-8 md:pt-20">
        <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-furniture mb-1 text-[var(--red)]" data-rev="">
              {number} / {config.label}
            </p>
            <h2 className="font-display-anton text-4xl sm:text-5xl">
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

        <div
          ref={viewportRef}
          className="no-scrollbar mx-auto w-full max-w-[1040px] overflow-x-auto snap-x snap-mandatory py-3 md:overflow-hidden"
        >
          <div ref={trackRef} className="rail-track px-0.5">
            {projects.map((project, idx) => (
              <article
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => onInspect(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onInspect(project);
                  }
                }}
                data-rev=""
                style={{ "--d": `${idx * 65}ms` } as CSSProperties}
                className="group flex flex-[0_0_240px] sm:flex-[0_0_270px] md:flex-[0_0_clamp(240px,26vw,300px)] snap-start cursor-pointer flex-col border-[1.5px] border-[var(--ink)] bg-[var(--paper)] transition-colors hover:border-[var(--red)]"
              >
                <div className="aspect-[4/3] md:aspect-[3/4] md:max-h-[44svh] w-full border-b-[1.5px] border-[var(--ink)]">
                  <ProjectPlateCanvas
                    slug={project.id}
                    indexCode={project.index}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2 p-3.5">
                  <div>
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <span className="mono-furniture text-[var(--red)]">
                        {project.statusMark}
                      </span>
                      <span className="mono-furniture text-[var(--muted)] group-hover:text-[var(--ink)]">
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

        <div className="mx-auto flex w-full max-w-[1040px] items-center gap-4">
          <span className="mono-furniture shrink-0 text-[var(--ink)]">
            01 — {countCode}
          </span>
          {hasOverflow ? (
            <>
              <div className="relative h-[2px] flex-1 bg-[var(--hairline)]">
                <div
                  className="absolute inset-0 origin-left bg-[var(--red)]"
                  style={{ transform: "scaleX(var(--rail-progress, 0))" }}
                />
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepToCard(activeIndex - 1)}
                  className="mono-furniture cursor-pointer border border-[var(--ink)] bg-[var(--paper)] px-2.5 py-1 text-[var(--ink)] hover:border-[var(--red)] hover:text-[var(--red)] transition-colors"
                >
                  ← PREV
                </button>
                <button
                  type="button"
                  onClick={() => stepToCard(activeIndex + 1)}
                  className="mono-furniture cursor-pointer border border-[var(--ink)] bg-[var(--paper)] px-2.5 py-1 text-[var(--ink)] hover:border-[var(--red)] hover:text-[var(--red)] transition-colors"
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
