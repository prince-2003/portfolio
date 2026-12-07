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

/** Dossier scroll progress at which phases 1, 2 and 3 begin. */
export const DOSSIER_PHASE_STARTS = [0.26, 0.52, 0.76] as const;

function stageProgress(el: HTMLElement | null, viewportH: number): number {
  if (!el) return 0;
  const rect = el.getBoundingClientRect();
  const span = Math.max(1, rect.height - viewportH);
  return clamp01(-rect.top / span);
}

/**
 * Drives the pinned stages from scroll position.
 *
 * Each stage's custom properties are written on that stage's own <section>,
 * so a scroll frame only restyles the stage being animated instead of the
 * whole document. All layout reads happen before any style writes, and a
 * property is only written when its value actually changed.
 */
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

    const written = new WeakMap<HTMLElement, Map<string, string>>();
    const setVar = (el: HTMLElement, name: string, value: string) => {
      let cache = written.get(el);
      if (!cache) {
        cache = new Map();
        written.set(el, cache);
      }
      if (cache.get(name) === value) return;
      cache.set(name, value);
      el.style.setProperty(name, value);
    };

    let rafId = 0;
    let lastPacketPhase = -2;
    let lastSeasonChapter = -1;

    const update = () => {
      rafId = 0;

      // --- Read phase: all layout reads first -------------------------
      const vh = window.innerHeight;
      const hero = heroRef.current;
      const manifesto = manifestoRef.current;
      const rail = railRef.current;
      const dossier = dossierRef.current;
      const experience = experienceRef.current;

      const p1 = stageProgress(hero, vh);
      const p2 = stageProgress(manifesto, vh);
      const p3 = stageProgress(rail, vh);
      const p4 = stageProgress(dossier, vh);
      const p5 = stageProgress(experience, vh);

      // --- Write phase --------------------------------------------------
      if (hero) {
        setVar(hero, "--hero-type-y", `${(-90 * easeOutCubic(p1)).toFixed(2)}px`);
        setVar(
          hero,
          "--hero-type-scale",
          (1 - 0.26 * easeInOutSine(p1)).toFixed(4)
        );
        setVar(
          hero,
          "--hero-type-alpha",
          clamp01(1 - Math.pow(clamp01((p1 - 0.14) / 0.72), 1.35)).toFixed(4)
        );
        setVar(hero, "--hero-meta-alpha", clamp01(1 - p1 * 2.3).toFixed(4));
      }

      if (manifesto) {
        setVar(
          manifesto,
          "--manifesto-wipe",
          `${(clamp01((p2 - 0.06) / 0.84) * 100).toFixed(2)}%`
        );
        setVar(manifesto, "--manifesto-scale", (1 + p2 * 0.05).toFixed(4));
      }

      if (rail) {
        setVar(rail, "--rail-progress", clamp01((p3 - 0.04) / 0.92).toFixed(4));
      }

      if (dossier) {
        setVar(
          dossier,
          "--packet-alpha",
          (0.18 + 0.82 * easeOutCubic(clamp01(p4 / 0.18))).toFixed(4)
        );
        setVar(
          dossier,
          "--packet-enter",
          `${(38 * (1 - easeOutCubic(clamp01(p4 / 0.22)))).toFixed(2)}px`
        );
        setVar(
          dossier,
          "--packet-scale",
          (0.78 + 0.22 * easeOutCubic(clamp01(p4 / 0.26))).toFixed(4)
        );
        setVar(dossier, "--packet-meter", clamp01(p4).toFixed(4));
        setVar(dossier, "--packet-copy-x", `${(-18 * p4).toFixed(2)}px`);

        let nextPhase = 0;
        if (isBelowLg || p4 >= DOSSIER_PHASE_STARTS[2]) nextPhase = 3;
        else if (p4 >= DOSSIER_PHASE_STARTS[1]) nextPhase = 2;
        else if (p4 >= DOSSIER_PHASE_STARTS[0]) nextPhase = 1;

        if (nextPhase !== lastPacketPhase) {
          lastPacketPhase = nextPhase;
          onPacketPhaseChange(nextPhase);
        }
      }

      if (experience) {
        setVar(experience, "--season-y", `${(-4 + p5 * 8).toFixed(3)}%`);
        setVar(experience, "--season-scale", (1.1 - p5 * 0.045).toFixed(4));

        const count = Math.max(1, experienceCount);
        const nextChapter = Math.min(count - 1, Math.floor(p5 * count));
        if (nextChapter !== lastSeasonChapter) {
          lastSeasonChapter = nextChapter;
          onSeasonChapterChange(nextChapter);
        }
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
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
