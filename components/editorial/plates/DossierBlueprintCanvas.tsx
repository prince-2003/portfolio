"use client";

import { useEffect, useRef } from "react";
import {
  drawRegistrationMarks,
  PALETTE,
  prefersReducedMotion,
  setupHiDpiCanvas,
} from "./canvasUtils";

interface DossierBlueprintCanvasProps {
  phase: number;
}

export default function DossierBlueprintCanvas({
  phase,
}: DossierBlueprintCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef(phase);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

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
      const t = timeMs * 0.0012;
      const activePhase = phaseRef.current;

      ctx.fillStyle = PALETTE.paper;
      ctx.fillRect(0, 0, w, h);

      // Orthogonal calibration grid
      const step = 22;
      ctx.strokeStyle = "rgba(23, 23, 23, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = step; x < w; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = step; y < h; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();

      // Harmonic blueprint waves
      const waves = 3;
      for (let i = 0; i < waves; i++) {
        ctx.strokeStyle = i === 1 ? PALETTE.red : PALETTE.ink;
        ctx.lineWidth = i === 1 ? 1.5 : 1;
        ctx.beginPath();
        for (let x = 16; x <= w - 16; x += 4) {
          const nx = (x - 16) / Math.max(1, w - 32);
          const amp = h * (0.14 + i * 0.04);
          const y =
            h * 0.5 +
            Math.sin(nx * (4 + i * 2) + t + i * 1.1) * amp * Math.sin(nx * Math.PI);
          if (x === 16) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Crosshair nodes lighting progressively with phase (0..3)
      const nodes = [
        { x: w * 0.24, y: h * 0.34 },
        { x: w * 0.5, y: h * 0.5 },
        { x: w * 0.76, y: h * 0.38 },
        { x: w * 0.62, y: h * 0.7 },
      ];

      nodes.forEach((node, idx) => {
        const lit = activePhase >= idx;
        ctx.strokeStyle = lit ? PALETTE.red : "rgba(23, 23, 23, 0.28)";
        ctx.lineWidth = lit ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(node.x - 7, node.y);
        ctx.lineTo(node.x + 7, node.y);
        ctx.moveTo(node.x, node.y - 7);
        ctx.lineTo(node.x, node.y + 7);
        ctx.stroke();

        if (lit) {
          ctx.fillStyle = PALETTE.red;
          ctx.fillRect(node.x - 2, node.y - 2, 4, 4);
        }
      });

      drawRegistrationMarks(ctx, w, h, PALETTE.ink, 8, 6);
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
      className="block h-full w-full"
    />
  );
}
