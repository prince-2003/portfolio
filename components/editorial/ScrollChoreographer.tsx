"use client";

import { useEffect, type RefObject } from "react";

interface ScrollChoreographerProps {
  heroRef: RefObject<HTMLElement | null>;
  manifestoRef: RefObject<HTMLElement | null>;
  railRef: RefObject<HTMLElement | null>;
  dossierRef: RefObject<HTMLElement | null>;
  experienceRef: RefObject<HTMLElement | null>;
  railCount: number;
  experienceCount: number;
  onRailCardChange: (index: number) => void;
  onPacketPhaseChange: (phase: number) => void;
  onSeasonChapterChange: (chapter: number) => void;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;
const smoothstep = (t: number) => t * t * (3 - 2 * t);

/** Dossier scroll progress at which phases 1, 2 and 3 begin. */
export const DOSSIER_PHASE_STARTS = [0.26, 0.52, 0.76] as const;

/** Rail progress (0-1) from the stage's own scroll progress. */
export const railProgressFromStage = (p: number) => clamp01((p - 0.04) / 0.92);

/** Stage scroll progress that lands the rail on card `index` of `count`. */
export const stageProgressForCard = (index: number, count: number) =>
  0.04 + (count > 1 ? index / (count - 1) : 0) * 0.92;

function stageProgress(rect: DOMRect | null, viewportH: number): number {
  if (!rect) return 0;
  const span = Math.max(1, rect.height - viewportH);
  return clamp01(-rect.top / span);
}

/**
 * Phones: hold on each card, then glide to the next, instead of a constant
 * drift. Progress k / (count - 1) still lands exactly on card k, so the
 * PREV / NEXT targets are the same as on desktop.
 */
function dwellRail(progress: number, count: number): number {
  if (count < 2) return progress;
  const steps = count - 1;
  const s = progress * steps;
  const i = Math.min(steps - 1, Math.floor(s));
  const f = smoothstep(clamp01((s - i - 0.18) / 0.64));
  return (i + f) / steps;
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
  railCount,
  experienceCount,
  onRailCardChange,
  onPacketPhaseChange,
  onSeasonChapterChange,
}: ScrollChoreographerProps) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      onPacketPhaseChange(3);
      onSeasonChapterChange(0);
      return;
    }
    // Read live each frame so rotating a tablet or resizing a window across
    // a breakpoint switches behaviour without a reload.
    const belowLg = window.matchMedia("(max-width: 1023px)");
    const belowMd = window.matchMedia("(max-width: 767px)");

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
    let lastRailCard = -1;
    let lastPacketPhase = -2;
    let lastSeasonChapter = -1;

    const update = () => {
      rafId = 0;

      // --- Read phase: all layout reads first -------------------------
      const vh = window.innerHeight;
      const isBelowLg = belowLg.matches;
      const isBelowMd = belowMd.matches;
      const hero = heroRef.current;
      const manifesto = manifestoRef.current;
      const rail = railRef.current;
      const dossier = dossierRef.current;
      const experience = experienceRef.current;

      const heroRect = hero?.getBoundingClientRect() ?? null;
      const p2 = stageProgress(manifesto?.getBoundingClientRect() ?? null, vh);
      const p3 = stageProgress(rail?.getBoundingClientRect() ?? null, vh);
      const p4 = stageProgress(dossier?.getBoundingClientRect() ?? null, vh);
      const p5 = stageProgress(experience?.getBoundingClientRect() ?? null, vh);

      // --- Write phase --------------------------------------------------
      if (hero && heroRect) {
        // An unpinned hero (phones) is barely taller than the viewport, so
        // its pinned progress would jump straight to 1. Drive it from how
        // much of the hero has scrolled out of view instead.
        const pinned = heroRect.height > vh * 1.1;
        if (pinned) {
          const p1 = stageProgress(heroRect, vh);
          setVar(hero, "--hero-type-y", `${(-90 * easeOutCubic(p1)).toFixed(2)}px`);
          setVar(
            hero,
            "--hero-type-scale",
            (1 - 0.26 * easeInOutSine(p1)).toFixed(4)
          );
          setVar(
            hero,
            "--hero-type-alpha",
            clamp01(1 - Math.pow(clamp01((p1 - 0.32) / 0.68), 1.35)).toFixed(4)
          );
          setVar(hero, "--hero-meta-alpha", clamp01(1 - p1 * 2.3).toFixed(4));
        } else {
          const exit = clamp01(-heroRect.top / Math.max(1, heroRect.height));
          // Lag slightly behind the scroll, start fading once ~40% of the
          // hero has left the screen and be gone by ~90%.
          setVar(
            hero,
            "--hero-type-y",
            `${(exit * heroRect.height * 0.3).toFixed(2)}px`
          );
          setVar(hero, "--hero-type-scale", (1 - 0.12 * exit).toFixed(4));
          setVar(
            hero,
            "--hero-type-alpha",
            (1 - smoothstep(clamp01((exit - 0.4) / 0.5))).toFixed(4)
          );
          setVar(hero, "--hero-meta-alpha", "1");
        }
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
        const count = Math.max(1, railCount);
        const linear = railProgressFromStage(p3);
        const progress = isBelowMd ? dwellRail(linear, count) : linear;
        setVar(rail, "--rail-progress", progress.toFixed(4));

        const nextCard = Math.round(progress * (count - 1));
        if (nextCard !== lastRailCard) {
          lastRailCard = nextCard;
          onRailCardChange(nextCard);
        }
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

        // Below lg the dossier isn't pinned, so every fact shows at once.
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
        setVar(experience, "--season-progress", p5.toFixed(4));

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
    railCount,
    experienceCount,
    onRailCardChange,
    onPacketPhaseChange,
    onSeasonChapterChange,
  ]);

  return null;
}
