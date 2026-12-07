import { useEffect, useRef, type RefObject } from "react";

/**
 * Calls `onViewed(index)` once per index, the first time that index is the
 * active one while the stage is on screen. The initial index is reported when
 * the stage first scrolls into view, not at page load. Scroll never causes a
 * re-render here: the stage's visibility lives in a ref.
 */
export function useActiveItemViewed(
  stageRef: RefObject<HTMLElement | null>,
  activeIndex: number,
  onViewed: (index: number) => void
) {
  const seen = useRef(new Set<number>());
  const inView = useRef(false);
  const latest = useRef({ activeIndex, onViewed });

  useEffect(() => {
    latest.current = { activeIndex, onViewed };
    if (inView.current && !seen.current.has(activeIndex)) {
      seen.current.add(activeIndex);
      onViewed(activeIndex);
    }
  });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
      const { activeIndex: index, onViewed: fire } = latest.current;
      if (inView.current && !seen.current.has(index)) {
        seen.current.add(index);
        fire(index);
      }
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [stageRef]);
}
