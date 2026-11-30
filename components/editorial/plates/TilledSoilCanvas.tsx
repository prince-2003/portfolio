"use client";

import { useEffect, useRef } from "react";
import { PALETTE, prefersReducedMotion, setupHiDpiCanvas } from "./canvasUtils";

export default function TilledSoilCanvas() {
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
      ctx.clearRect(0, 0, w, h);

      const cell = 34;
      const cols = Math.ceil(w / cell) + 1;
      const rows = Math.ceil(h / cell) + 1;
      const t = timeMs * 0.00075;

      ctx.lineWidth = 1;
      ctx.strokeStyle = PALETTE.red;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const wave = Math.sin(t + c * 0.35 + r * 0.25);
          const alpha = 0.05 + ((wave + 1) * 0.5) * 0.14; // strictly 0.05..0.19
          const driftX = Math.sin(t * 0.9 + idx * 0.17) * 3.2;
          const driftY = Math.cos(t * 0.7 + idx * 0.13) * 2.4;
          const angle = -0.58 + Math.sin(t * 0.5 + c * 0.2) * 0.12;
          const len = 10;

          const cx = c * cell + cell * 0.5 + driftX;
          const cy = r * cell + cell * 0.5 + driftY;
          const dx = Math.cos(angle) * (len * 0.5);
          const dy = Math.sin(angle) * (len * 0.5);

          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.moveTo(cx - dx, cy - dy);
          ctx.lineTo(cx + dx, cy + dy);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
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
        if (isVisible) {
          draw(now);
        }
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
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
