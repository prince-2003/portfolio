"use client";

import { useEffect, useRef } from "react";
import {
  drawRegistrationMarks,
  hashSlug,
  PALETTE,
  setupHiDpiCanvas,
} from "./canvasUtils";

interface ProjectPlateCanvasProps {
  slug: string;
  indexCode: string;
}

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export default function ProjectPlateCanvas({
  slug,
  indexCode,
}: ProjectPlateCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const seed = hashSlug(slug);
    const motif = seed % 6;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const ctx = setupHiDpiCanvas(canvas, rect.width, rect.height);
      if (!ctx) return;

      const w = rect.width;
      const h = rect.height;
      const cx = w * 0.5;
      const cy = h * 0.5;

      ctx.fillStyle = PALETTE.paper;
      ctx.fillRect(0, 0, w, h);

      // Subtle structural crosshairs
      ctx.strokeStyle = "rgba(23, 23, 23, 0.1)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, 16);
      ctx.lineTo(cx, h - 16);
      ctx.moveTo(16, cy);
      ctx.lineTo(w - 16, cy);
      ctx.stroke();

      ctx.strokeStyle = PALETTE.ink;
      ctx.fillStyle = PALETTE.ink;

      if (motif === 0) {
        // Isometric strata
        const layers = 9;
        for (let i = 0; i < layers; i++) {
          const y = h * 0.24 + i * (h * 0.062);
          const span = w * (0.28 + ((i + (seed % 3)) % 4) * 0.045);
          ctx.lineWidth = i % 3 === 0 ? 1.5 : 1;
          ctx.strokeStyle = i === 4 ? PALETTE.red : PALETTE.ink;
          ctx.beginPath();
          ctx.moveTo(cx - span, y);
          ctx.lineTo(cx, y - 16);
          ctx.lineTo(cx + span, y);
          ctx.lineTo(cx, y + 16);
          ctx.closePath();
          ctx.stroke();
        }
      } else if (motif === 1) {
        // Concentric acoustic reticles
        const rings = 7;
        const maxR = Math.min(w, h) * 0.36;
        for (let i = 1; i <= rings; i++) {
          const r = (maxR / rings) * i;
          ctx.lineWidth = i === rings ? 1.5 : 1;
          ctx.strokeStyle = i === 5 ? PALETTE.red : PALETTE.ink;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = PALETTE.red;
        ctx.fillRect(cx - 3, cy - 3, 6, 6);
      } else if (motif === 2) {
        // Ordered 4x4 Bayer dither matrix
        const cols = 12;
        const rows = 16;
        const cell = Math.min((w - 48) / cols, (h - 48) / rows);
        const startX = (w - cols * cell) * 0.5;
        const startY = (h - rows * cell) * 0.5;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const norm = (r / rows + ((seed % 5) * 0.04)) % 1;
            const threshold = BAYER_4X4[r % 4][c % 4] / 16;
            if (norm > threshold) {
              ctx.fillStyle = r === 7 && c % 3 === 0 ? PALETTE.red : PALETTE.ink;
              ctx.fillRect(startX + c * cell + 1, startY + r * cell + 1, cell - 2, cell - 2);
            }
          }
        }
      } else if (motif === 3) {
        // Edge index bars
        const bars = 18;
        const gap = (h - 64) / bars;
        for (let i = 0; i < bars; i++) {
          const ratio = 0.25 + (((seed >> (i % 8)) ^ (i * 7)) % 65) / 100;
          const bw = (w - 56) * ratio;
          const y = 32 + i * gap;
          ctx.fillStyle = i === 11 ? PALETTE.red : PALETTE.ink;
          ctx.fillRect(28, y, bw, Math.max(2, gap * 0.48));
        }
      } else if (motif === 4) {
        // Multi-channel telemetry spikes
        const channels = 4;
        for (let ch = 0; ch < channels; ch++) {
          const baseY = h * (0.24 + ch * 0.17);
          ctx.strokeStyle = ch === 2 ? PALETTE.red : PALETTE.ink;
          ctx.lineWidth = ch === 2 ? 1.5 : 1;
          ctx.beginPath();
          for (let x = 24; x <= w - 24; x += 6) {
            const nx = (x - 24) / Math.max(1, w - 48);
            const spike =
              Math.sin(nx * 18 + ch * 1.9 + (seed % 7)) *
              Math.cos(nx * 5 + ch) *
              18;
            const y = baseY + spike;
            if (x === 24) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      } else {
        // Cubic-bezier spring tangents
        const p0 = { x: 28, y: h - 42 };
        const p1 = { x: w * 0.28, y: 42 };
        const p2 = { x: w * 0.72, y: h - 42 };
        const p3 = { x: w - 28, y: 42 };

        ctx.strokeStyle = "rgba(23, 23, 23, 0.35)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.moveTo(p2.x, p2.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.stroke();

        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
        ctx.stroke();

        for (const pt of [p1, p2]) {
          ctx.fillStyle = PALETTE.red;
          ctx.fillRect(pt.x - 3, pt.y - 3, 6, 6);
        }
      }

      drawRegistrationMarks(ctx, w, h, PALETTE.red, 10, 7);

      // Tiny plate code watermark in bottom-left
      ctx.fillStyle = "rgba(23, 23, 23, 0.55)";
      ctx.font = "10px monospace";
      ctx.fillText(`PLT-${indexCode}`, 18, h - 18);
    };

    const resizeObserver = new ResizeObserver(draw);
    resizeObserver.observe(canvas);
    draw();

    return () => resizeObserver.disconnect();
  }, [slug, indexCode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="block h-full w-full"
    />
  );
}
