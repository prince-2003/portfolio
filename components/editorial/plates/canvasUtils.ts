import { palette, withAlpha } from "@/config/theme";

export { withAlpha };

/** Canvas colours come from the shared theme config. */
export const PALETTE = palette;

/** Ink at a given alpha, the most common canvas stroke. */
export const inkAlpha = (alpha: number) => withAlpha(palette.ink, alpha);

/**
 * Sizes the backing store for the device pixel ratio (capped at 2) and sets
 * the matching transform. Call on resize only: the transform persists
 * between frames as long as the canvas size doesn't change.
 */
export function setupHiDpiCanvas(
  canvas: HTMLCanvasElement,
  width: number,
  height: number
): CanvasRenderingContext2D | null {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const targetW = Math.max(1, Math.floor(width * dpr));
  const targetH = Math.max(1, Math.floor(height * dpr));

  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

export function drawRegistrationMarks(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  color: string = PALETTE.red,
  pad = 12,
  len = 8
): void {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;

  ctx.beginPath();
  // Top-left
  ctx.moveTo(pad, pad + len);
  ctx.lineTo(pad, pad);
  ctx.lineTo(pad + len, pad);
  // Top-right
  ctx.moveTo(w - pad - len, pad);
  ctx.lineTo(w - pad, pad);
  ctx.lineTo(w - pad, pad + len);
  // Bottom-left
  ctx.moveTo(pad, h - pad - len);
  ctx.lineTo(pad, h - pad);
  ctx.lineTo(pad + len, h - pad);
  // Bottom-right
  ctx.moveTo(w - pad - len, h - pad);
  ctx.lineTo(w - pad, h - pad);
  ctx.lineTo(w - pad, h - pad - len);
  ctx.stroke();

  ctx.restore();
}

export function hashSlug(slug: string): number {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
