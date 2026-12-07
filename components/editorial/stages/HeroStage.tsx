"use client";

import type { HeroConfig } from "@/types";
import {
  memo,
  useEffect,
  useRef,
  type CSSProperties,
  type RefObject,
} from "react";
import { siteConfig } from "@/config/site";
import TilledSoilCanvas from "../plates/TilledSoilCanvas";
import SplitText from "../SplitText";

interface HeroStageProps {
  stageRef: RefObject<HTMLElement | null>;
  hero: HeroConfig;
  discipline: string;
  scrollSvh: number;
  number: string;
}

function HeroStage({
  stageRef,
  hero,
  discipline,
  scrollSvh,
  number,
}: HeroStageProps) {
  const topLineRef = useRef<HTMLParagraphElement | null>(null);
  const brandLineRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const fitLines = () => {
      for (const el of [topLineRef.current, brandLineRef.current]) {
        if (!el) continue;
        el.style.transform = "";
        if (el.scrollWidth > el.clientWidth && el.clientWidth > 0) {
          const ratio = el.clientWidth / el.scrollWidth;
          el.style.transformOrigin = "center center";
          el.style.transform = `scaleX(${ratio.toFixed(4)})`;
        }
      }
    };

    // Coalesce resize bursts into one measurement per frame.
    let rafId = 0;
    const scheduleFit = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        fitLines();
      });
    };

    fitLines();
    document.fonts?.ready.then(scheduleFit).catch(() => {});
    window.addEventListener("resize", scheduleFit, { passive: true });
    return () => {
      window.removeEventListener("resize", scheduleFit);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [hero.roleLine, hero.brandLine]);

  return (
    <section
      ref={stageRef}
      data-track-section="hero"
      data-track-number={number}
      aria-label="Poster Hero"
      className="stage-pinned stage-mobile-flow bg-[var(--loam)] text-[var(--cream)]"
      style={{ height: `${scrollSvh}svh` }}
    >
      <div className="stage__sticky flex min-h-[100svh] flex-col justify-between pt-topbar">
        <TilledSoilCanvas />

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-gutter text-center">
          <div className="hero-lockup flex w-full max-w-[1440px] flex-col items-center gap-3">
            <p
              ref={topLineRef}
              className="hero-line font-display-anton w-full overflow-hidden text-[var(--cream)]"
              style={
                {
                  "--chars": hero.roleLine.length,
                  "--vw-clamp": "clamp(22px, 7vw, 62px)",
                } as CSSProperties
              }
            >
              <SplitText text={hero.roleLine} />
            </p>

            <h1
              ref={brandLineRef}
              className="hero-line font-display-anton w-full overflow-hidden text-[var(--red)]"
              style={
                {
                  "--chars": hero.brandLine.length,
                  "--vw-clamp": "clamp(72px, 24vw, 192px)",
                } as CSSProperties
              }
            >
              <SplitText text={hero.brandLine} baseDelayMs={140} />
              {/* Fuller name for search engines and screen readers. */}
              <span className="sr-only">
                {" "}
                — {siteConfig.jobTitle} in {siteConfig.location.city}
              </span>
            </h1>
          </div>
        </div>

        <div className="hero-meta-bar relative z-10 border-t border-[var(--hairline-dark)]">
          <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-stack gap-y-3 px-gutter py-3.5 sm:grid-cols-4">
            <div data-rev="" style={{ "--d": "40ms" } as CSSProperties}>
              <span className="mono-furniture block text-[var(--muted-dark)]">
                EDITION
              </span>
              <span className="mono-furniture text-[var(--cream)]">
                {hero.edition}
              </span>
            </div>
            <div data-rev="" style={{ "--d": "80ms" } as CSSProperties}>
              <span className="mono-furniture block text-[var(--muted-dark)]">
                DISCIPLINE
              </span>
              <span className="mono-furniture text-[var(--cream)]">
                {discipline}
              </span>
            </div>
            <div data-rev="" style={{ "--d": "120ms" } as CSSProperties}>
              <span className="mono-furniture block text-[var(--muted-dark)]">
                LOCATION
              </span>
              <span className="mono-furniture text-[var(--cream)]">
                {hero.location}
              </span>
            </div>
            <div
              data-rev=""
              style={{ "--d": "160ms" } as CSSProperties}
              className="sm:text-right"
            >
              <span className="mono-furniture block text-[var(--muted-dark)]">
                INDEX
              </span>
              <span className="mono-furniture text-[var(--red)]">
                SCROLL TO INSPECT ↓
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(HeroStage);
