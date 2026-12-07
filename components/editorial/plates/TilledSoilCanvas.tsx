"use client";

import { useRef } from "react";
import { PALETTE } from "./canvasUtils";
import { useCanvasPlate, type PlateDraw } from "./useCanvasPlate";

const CELL = 34;
const STROKE_LEN = 10;
const MIN_ALPHA = 0.05;
const ALPHA_RANGE = 0.14; // strokes span 0.05..0.19
/**
 * Strokes are grouped into this many opacity levels so a frame costs one
 * stroke() call per level instead of one per cell (~1,200 on a 1440×900 hero).
 */
const ALPHA_LEVELS = 6;

const drawSoil: PlateDraw = (ctx, w, h, timeMs) => {
  ctx.clearRect(0, 0, w, h);

  const cols = Math.ceil(w / CELL) + 1;
  const rows = Math.ceil(h / CELL) + 1;
  const t = timeMs * 0.00075;
  const half = STROKE_LEN * 0.5;
  const paths = Array.from({ length: ALPHA_LEVELS }, () => new Path2D());

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const wave = Math.sin(t + c * 0.35 + r * 0.25);
      const level = Math.min(
        ALPHA_LEVELS - 1,
        Math.floor(((wave + 1) * 0.5) * ALPHA_LEVELS)
      );
      const driftX = Math.sin(t * 0.9 + idx * 0.17) * 3.2;
      const driftY = Math.cos(t * 0.7 + idx * 0.13) * 2.4;
      const angle = -0.58 + Math.sin(t * 0.5 + c * 0.2) * 0.12;

      const cx = c * CELL + CELL * 0.5 + driftX;
      const cy = r * CELL + CELL * 0.5 + driftY;
      const dx = Math.cos(angle) * half;
      const dy = Math.sin(angle) * half;

      const path = paths[level];
      path.moveTo(cx - dx, cy - dy);
      path.lineTo(cx + dx, cy + dy);
    }
  }

  ctx.lineWidth = 1;
  ctx.strokeStyle = PALETTE.red;
  for (let level = 0; level < ALPHA_LEVELS; level++) {
    ctx.globalAlpha = MIN_ALPHA + ((level + 0.5) / ALPHA_LEVELS) * ALPHA_RANGE;
    ctx.stroke(paths[level]);
  }
  ctx.globalAlpha = 1;
};

export default function TilledSoilCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useCanvasPlate(canvasRef, drawSoil, { animate: true });

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
