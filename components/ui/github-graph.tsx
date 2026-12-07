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

  return (
    <TooltipProvider delay={0}>
      <div
        ref={containerRef}
        className="w-full min-w-0 overflow-hidden border border-[var(--hairline-dark)] bg-[var(--loam)] p-3"
      >
        <div className="mono-furniture mb-2 flex items-center justify-between text-[var(--muted-dark)]">
          <span>52-WEEK COMMIT PUNCHCARD</span>
          <span className="text-[var(--red)]">@{username}</span>
        </div>
        <ScrollArea>
          <div style={{ minWidth: "max-content", minHeight: 150 }}>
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
