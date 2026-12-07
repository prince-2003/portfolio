"use client";

import { useRef } from "react";
import { inkAlpha, PALETTE } from "./canvasUtils";
import { useCanvasPlate, type PlateDraw } from "./useCanvasPlate";

const LINES = 22;
const STEP_X = 8;
const THIN_STROKE = inkAlpha(0.22);

const drawContours: PlateDraw = (ctx, w, h, timeMs) => {
  const t = timeMs * 0.0005;
  ctx.clearRect(0, 0, w, h);

  // Every fifth contour is an accent line; batch each style into one path.
  const thin = new Path2D();
  const accent = new Path2D();

  for (let i = 0; i < LINES; i++) {
    const path = (i + 1) % 5 === 0 ? accent : thin;
    const baseY = (h / (LINES + 1)) * (i + 1);

    for (let x = 0; x <= w; x += STEP_X) {
      const nx = x / Math.max(1, w);
      const y =
        baseY +
        Math.sin(nx * 5.2 + t + i * 0.28) * 14 +
        Math.cos(nx * 11.4 - t * 0.7 + i * 0.15) * 6;
      if (x === 0) path.moveTo(x, y);
      else path.lineTo(x, y);
    }
  }

  ctx.lineWidth = 1;
  ctx.strokeStyle = THIN_STROKE;
  ctx.stroke(thin);

  ctx.lineWidth = 1.25;
  ctx.strokeStyle = PALETTE.red;
  ctx.stroke(accent);
};

export default function ContourBandCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useCanvasPlate(canvasRef, drawContours, { animate: true });

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="season-canvas pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
