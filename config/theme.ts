import type { CSSProperties } from "react";

/**
 * Warm-print palette. This is the only place the brand colours are defined:
 * the root layout writes them as CSS variables, and the canvas plates read
 * them directly. Derived tokens (hairlines, muted text, shadcn tokens) are
 * computed from these in app/globals.css.
 */
export const palette = {
  cream: "#e7e2d8",
  ink: "#171717",
  red: "#ef493c",
  deepRed: "#b92725",
  paper: "#fffdf8",
  loam: "#241a12",
} as const;

export type PaletteColor = keyof typeof palette;

/** Converts a #rrggbb colour to an rgba() string with the given alpha. */
export function withAlpha(hex: string, alpha: number): string {
  const value = Number.parseInt(hex.slice(1), 16);
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/** Palette as CSS custom properties, for the root <html> style attribute. */
export const themeCssVars = {
  "--cream": palette.cream,
  "--ink": palette.ink,
  "--red": palette.red,
  "--deep-red": palette.deepRed,
  "--paper": palette.paper,
  "--loam": palette.loam,
} as CSSProperties;
