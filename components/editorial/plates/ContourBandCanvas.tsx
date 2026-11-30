"use client";

import { useEffect, useRef } from "react";
import { PALETTE, prefersReducedMotion, setupHiDpiCanvas } from "./canvasUtils";

export default function ContourBandCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let rafId = 0;
    let isVisible = true;
    const reduced = prefersReducedMotion();

    const draw = (timeMs: number) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const ctx = setupHiDpiCanvas(canvas, rect.width, rect.height);
      if (!ctx) return;

      const w = rect.width;
      const h = rect.height;
      const t = timeMs * 0.0005;
      const lines = 22;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < lines; i++) {
        const isFifth = (i + 1) % 5 === 0;
        const baseY = (h / (lines + 1)) * (i + 1);
        ctx.strokeStyle = isFifth ? PALETTE.red : "rgba(23, 23, 23, 0.22)";
        ctx.lineWidth = isFifth ? 1.25 : 1;

        ctx.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const nx = x / Math.max(1, w);
          const y =
            baseY +
            Math.sin(nx * 5.2 + t + i * 0.28) * 14 +
            Math.cos(nx * 11.4 - t * 0.7 + i * 0.15) * 6;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { rootMargin: "80px 0px" }
    );
    observer.observe(canvas);

    const resizeObserver = new ResizeObserver(() => {
      if (reduced) draw(0);
    });
    resizeObserver.observe(canvas);

    if (reduced) {
      draw(0);
    } else {
      const loop = (now: number) => {
        if (isVisible) draw(now);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="season-canvas pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
