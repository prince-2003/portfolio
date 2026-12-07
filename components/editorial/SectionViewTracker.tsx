"use client";

import { track } from "@/lib/analytics";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Module-level so a section reports once per page load, not once per visit
// to the route.
const seen = new Set<string>();

/**
 * Fires `section_viewed` once per section when at least half of it — or half
 * of the viewport, for stages taller than the screen — is visible. Sections
 * opt in with `data-track-section` and `data-track-number`.
 */
export default function SectionViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      "[data-track-section]"
    );
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          const section = el.dataset.trackSection;
          if (!section || seen.has(section)) continue;

          const needed =
            Math.min(entry.boundingClientRect.height, window.innerHeight) * 0.5;
          if (entry.intersectionRect.height < needed - 1) continue;

          seen.add(section);
          observer.unobserve(el);
          track("section_viewed", {
            section,
            number: el.dataset.trackNumber,
          });
        }
      },
      // Fine steps so a 300-400svh stage still crosses a threshold while it
      // fills half the viewport.
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) }
    );

    for (const el of targets) {
      if (!seen.has(el.dataset.trackSection ?? "")) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
