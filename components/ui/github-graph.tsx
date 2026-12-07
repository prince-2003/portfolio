"use client";

import { palette, withAlpha } from "@/config/theme";
import dynamic from "next/dynamic";
import { cloneElement, useEffect, useRef, useState } from "react";
import { ScrollArea } from "./scroll-area";
import {
  Tooltip,
  TooltipCreateHandle,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip";

const githubTooltipHandle = TooltipCreateHandle<{
  count: number;
  date: string;
}>();

const GitHubCalendar = dynamic(
  () =>
    import("react-github-calendar").then((mod) => ({
      default: mod.GitHubCalendar,
    })),
  { ssr: false }
);

// Levels 0–4: faint cream up to full red. Same scale for both schemes.
const CALENDAR_LEVELS = [
  withAlpha(palette.cream, 0.14),
  withAlpha(palette.cream, 0.34),
  withAlpha(palette.cream, 0.58),
  withAlpha(palette.red, 0.72),
  palette.red,
];
const CALENDAR_THEME = { dark: CALENDAR_LEVELS, light: CALENDAR_LEVELS };

/**
 * The calendar library and its contributions fetch only load once the
 * footer is about to scroll into view, not on every page load.
 */
const GitHubGraph = ({ username }: { username: string }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoad) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  // The calendar runs oldest (left) to today (right). On narrow screens only
  // the old months would show, so keep the viewport pinned to the right edge
  // as the calendar loads and resizes, until the visitor scrolls it themselves.
  useEffect(() => {
    const root = containerRef.current;
    const viewport = root?.querySelector<HTMLElement>(
      '[data-slot="scroll-area-viewport"]'
    );
    const content = contentRef.current;
    if (!shouldLoad || !viewport || !content) return;

    let userScrolled = false;
    const markUserScrolled = () => {
      userScrolled = true;
    };
    const pinToToday = () => {
      if (userScrolled) return;
      viewport.scrollLeft = viewport.scrollWidth - viewport.clientWidth;
    };

    const observer = new ResizeObserver(pinToToday);
    observer.observe(content);
    observer.observe(viewport);
    pinToToday();

    const opts = { passive: true, once: true } as const;
    viewport.addEventListener("pointerdown", markUserScrolled, opts);
    viewport.addEventListener("touchstart", markUserScrolled, opts);
    viewport.addEventListener("wheel", markUserScrolled, opts);
    viewport.addEventListener("keydown", markUserScrolled, opts);

    return () => {
      observer.disconnect();
      viewport.removeEventListener("pointerdown", markUserScrolled);
      viewport.removeEventListener("touchstart", markUserScrolled);
      viewport.removeEventListener("wheel", markUserScrolled);
      viewport.removeEventListener("keydown", markUserScrolled);
    };
  }, [shouldLoad]);

  return (
    <TooltipProvider delay={0}>
      <div
        ref={containerRef}
        className="w-full min-w-0 overflow-hidden border border-[var(--hairline-dark)] bg-[var(--loam)] p-3"
      >
        <div className="mono-furniture mb-2 flex items-start justify-between gap-3 text-[var(--muted-dark)]">
          <span>52-WEEK COMMIT PUNCHCARD</span>
          <span className="shrink-0 normal-case text-[var(--red)]">@{username}</span>
        </div>
        <ScrollArea>
          <div
            ref={contentRef}
            style={{ minWidth: "max-content", minHeight: 150 }}
          >
            {shouldLoad && (
              <GitHubCalendar
                username={username}
                theme={CALENDAR_THEME}
                colorScheme="dark"
                blockRadius={0}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                renderBlock={(block: any, activity: any) => (
                  <TooltipTrigger
                    handle={githubTooltipHandle}
                    payload={{ count: activity.count, date: activity.date }}
                    render={(triggerProps) =>
                      cloneElement(block, {
                        ...(triggerProps as Record<string, unknown>),
                        rx: 0,
                        ry: 0,
                      })
                    }
                  />
                )}
              />
            )}
          </div>
        </ScrollArea>

        <Tooltip handle={githubTooltipHandle}>
          {({ payload }) => (
            <TooltipPopup>
              {payload != null && (
                <div className="mono-furniture border border-[var(--ink)] bg-[var(--paper)] px-2 py-1 text-[var(--ink)]">
                  {payload.count} COMMITS // {payload.date}
                </div>
              )}
            </TooltipPopup>
          )}
        </Tooltip>
      </div>
    </TooltipProvider>
  );
};

export default GitHubGraph;
