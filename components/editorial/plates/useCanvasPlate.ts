"use client";

import { useEffect, useRef, type DependencyList, type RefObject } from "react";
import { prefersReducedMotion, setupHiDpiCanvas } from "./canvasUtils";

export type PlateDraw = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  timeMs: number
) => void;

interface CanvasPlateOptions {
  /** Run a requestAnimationFrame loop while the canvas is on screen. */
  animate?: boolean;
  /** Redraw (and restart) when any of these change. */
  deps?: DependencyList;
}

/**
 * Shared canvas driver for the editorial plates.
 *
 * - Size comes from ResizeObserver, so draw() never forces a layout read.
 * - Animated plates only schedule frames while intersecting the viewport,
 *   instead of waking up every frame to check.
 * - Reduced motion draws one still frame (and again on resize).
 */
export function useCanvasPlate(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  draw: PlateDraw,
  { animate = false, deps = [] }: CanvasPlateOptions = {}
) {
  const drawRef = useRef(draw);
  useEffect(() => {
    drawRef.current = draw;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const shouldAnimate = animate && !prefersReducedMotion();
    let ctx: CanvasRenderingContext2D | null = null;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let visible = false;

    const render = (timeMs: number) => {
      if (ctx && width > 0 && height > 0) {
        drawRef.current(ctx, width, height, timeMs);
      }
    };

    const loop = (now: number) => {
      rafId = 0;
      if (!visible) return;
      render(now);
      rafId = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (!rafId) rafId = window.requestAnimationFrame(loop);
    };

    const stop = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const resizeObserver = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      if (w === width && h === height && ctx) return;
      width = w;
      height = h;
      ctx = setupHiDpiCanvas(canvas, w, h);
      // Resizing clears the canvas; repaint now rather than waiting a frame.
      render(shouldAnimate ? performance.now() : 0);
    });
    resizeObserver.observe(canvas);

    let intersectionObserver: IntersectionObserver | null = null;
    if (shouldAnimate) {
      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (visible) start();
          else stop();
        },
        { rootMargin: "80px 0px" }
      );
      intersectionObserver.observe(canvas);
    }

    return () => {
      resizeObserver.disconnect();
      intersectionObserver?.disconnect();
      stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canvasRef, animate, ...deps]);
}
