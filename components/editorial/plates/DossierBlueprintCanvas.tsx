"use client";

import { useRef } from "react";
import {
  drawRegistrationMarks,
  inkAlpha,
  PALETTE,
} from "./canvasUtils";
import { useCanvasPlate } from "./useCanvasPlate";

interface DossierBlueprintCanvasProps {
  phase: number;
}

const GRID_STEP = 22;
const GRID_STROKE = inkAlpha(0.08);
const UNLIT_STROKE = inkAlpha(0.28);

export default function DossierBlueprintCanvas({
  phase,
}: DossierBlueprintCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useCanvasPlate(
    canvasRef,
    (ctx, w, h, timeMs) => {
      const t = timeMs * 0.0012;

      ctx.fillStyle = PALETTE.paper;
      ctx.fillRect(0, 0, w, h);

      // Orthogonal calibration grid
      ctx.strokeStyle = GRID_STROKE;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = GRID_STEP; x < w; x += GRID_STEP) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = GRID_STEP; y < h; y += GRID_STEP) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();

      // Harmonic blueprint waves
      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = i === 1 ? PALETTE.red : PALETTE.ink;
        ctx.lineWidth = i === 1 ? 1.5 : 1;
        ctx.beginPath();
        for (let x = 16; x <= w - 16; x += 4) {
          const nx = (x - 16) / Math.max(1, w - 32);
          const amp = h * (0.14 + i * 0.04);
          const y =
            h * 0.5 +
            Math.sin(nx * (4 + i * 2) + t + i * 1.1) *
              amp *
              Math.sin(nx * Math.PI);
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
        const lit = phase >= idx;
        ctx.strokeStyle = lit ? PALETTE.red : UNLIT_STROKE;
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
    },
    // Redraw on phase change so the still (reduced-motion) frame stays current.
    { animate: true, deps: [phase] }
  );

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="block h-full w-full"
    />
  );
}
