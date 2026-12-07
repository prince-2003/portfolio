import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

let clickAudio: HTMLAudioElement | null = null;

/** Plays the UI click. One shared, preloaded element instead of one per click. */
export function playClickSound() {
  if (typeof window === "undefined") return;
  if (!clickAudio) {
    clickAudio = new Audio("/sfx/click.wav");
    clickAudio.preload = "auto";
    clickAudio.volume = 0.5;
  }
  clickAudio.currentTime = 0;
  clickAudio.play().catch(() => {
    // Autoplay can be blocked; a missing click sound isn't worth reporting.
  });
}
