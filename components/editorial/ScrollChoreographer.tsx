"use client";

import { useEffect, type RefObject } from "react";

interface ScrollChoreographerProps {
  heroRef: RefObject<HTMLElement | null>;
  manifestoRef: RefObject<HTMLElement | null>;
  railRef: RefObject<HTMLElement | null>;
  dossierRef: RefObject<HTMLElement | null>;
  experienceRef: RefObject<HTMLElement | null>;
  experienceCount: number;
  onPacketPhaseChange: (phase: number) => void;
  onSeasonChapterChange: (chapter: number) => void;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

function stageProgress(el: HTMLElement | null): number {
  if (!el) return 0;
  const rect = el.getBoundingClientRect();
  const span = Math.max(1, rect.height - window.innerHeight);
  return clamp01(-rect.top / span);
}

export default function ScrollChoreographer({
  heroRef,
  manifestoRef,
  railRef,
  dossierRef,
  experienceRef,
  experienceCount,
  onPacketPhaseChange,
  onSeasonChapterChange,
}: ScrollChoreographerProps) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isBelowLg = window.matchMedia("(max-width: 1023px)").matches;
    if (reduced) {
      onPacketPhaseChange(3);
      onSeasonChapterChange(0);
      return;
    }
    if (isBelowLg) {
      onPacketPhaseChange(3);
    }

    let rafId = 0;
    let lastPacketPhase = -2;
    let lastSeasonChapter = -1;

    const update = () => {
      rafId = 0;
      const root = document.documentElement.style;

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      root.setProperty(
        "--page-progress",
        clamp01(window.scrollY / maxScroll).toFixed(4)
      );

      // Stage 1: Hero
      const p1 = stageProgress(heroRef.current);
      root.setProperty("--hero-type-y", `${(-90 * easeOutCubic(p1)).toFixed(2)}px`);
      root.setProperty(
        "--hero-type-scale",
        (1 - 0.26 * easeInOutSine(p1)).toFixed(4)
      );
      root.setProperty(
        "--hero-type-alpha",
        clamp01(1 - Math.pow(clamp01((p1 - 0.14) / 0.72), 1.35)).toFixed(4)
      );
      root.setProperty(
        "--hero-meta-alpha",
        clamp01(1 - p1 * 2.3).toFixed(4)
      );

      // Stage 2: Manifesto
      const p2 = stageProgress(manifestoRef.current);
      root.setProperty(
        "--manifesto-wipe",
        `${(clamp01((p2 - 0.06) / 0.84) * 100).toFixed(2)}%`
      );
      root.setProperty("--manifesto-scale", (1 + p2 * 0.05).toFixed(4));

      // Stage 3: Horizontal Rail
      const p3 = stageProgress(railRef.current);
      root.setProperty(
        "--rail-progress",
        clamp01((p3 - 0.04) / 0.92).toFixed(4)
      );

      // Stage 4: Developer Dossier
      const p4 = stageProgress(dossierRef.current);
      root.setProperty(
        "--packet-alpha",
        (0.18 + 0.82 * easeOutCubic(clamp01(p4 / 0.18))).toFixed(4)
      );
      root.setProperty(
        "--packet-enter",
        `${(38 * (1 - easeOutCubic(clamp01(p4 / 0.22)))).toFixed(2)}px`
      );
      root.setProperty(
        "--packet-scale",
        (0.78 + 0.22 * easeOutCubic(clamp01(p4 / 0.26))).toFixed(4)
      );
      root.setProperty(
        "--packet-cut",
        easeInOutSine(clamp01((p4 - 0.76) / 0.2)).toFixed(4)
      );
      root.setProperty("--packet-meter", `${(clamp01(p4) * 100).toFixed(2)}%`);
      root.setProperty(
        "--packet-copy-x",
        `${(-18 * p4).toFixed(2)}px`
      );

      let nextPhase = -1;
      if (isBelowLg || p4 >= 0.76) nextPhase = 3;
      else if (p4 >= 0.52) nextPhase = 2;
      else if (p4 >= 0.26) nextPhase = 1;
      else if (p4 >= 0.02) nextPhase = 0;

      if (nextPhase !== lastPacketPhase) {
        lastPacketPhase = nextPhase;
        onPacketPhaseChange(nextPhase);
      }

      // Stage 5: Experience Topography
      const p5 = stageProgress(experienceRef.current);
      root.setProperty("--season-y", `${(-4 + p5 * 8).toFixed(3)}%`);
      root.setProperty("--season-scale", (1.1 - p5 * 0.045).toFixed(4));

      const count = Math.max(1, experienceCount);
      const nextChapter = Math.min(count - 1, Math.floor(p5 * count));
      if (nextChapter !== lastSeasonChapter) {
        lastSeasonChapter = nextChapter;
        onSeasonChapterChange(nextChapter);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [
    heroRef,
    manifestoRef,
    railRef,
    dossierRef,
    experienceRef,
    experienceCount,
    onPacketPhaseChange,
    onSeasonChapterChange,
  ]);

  return null;
}
