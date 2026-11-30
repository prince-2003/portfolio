"use client";

import { siteConfig } from "@/config/site";
import dynamic from "next/dynamic";
import { cloneElement } from "react";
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

const GitHubGraph = () => {
  const customTheme = {
    dark: [
      "rgba(231, 226, 216, 0.14)", // level 0
      "rgba(231, 226, 216, 0.34)", // level 1
      "rgba(231, 226, 216, 0.58)", // level 2
      "rgba(239, 73, 60, 0.72)",   // level 3
      "#ef493c",                   // level 4 peak
    ],
    light: [
      "rgba(231, 226, 216, 0.14)",
      "rgba(231, 226, 216, 0.34)",
      "rgba(231, 226, 216, 0.58)",
      "rgba(239, 73, 60, 0.72)",
      "#ef493c",
    ],
  };

  return (
    <TooltipProvider delay={0}>
      <div className="w-full min-w-0 overflow-hidden border border-[var(--hairline-dark)] bg-[var(--loam)] p-3">
        <div className="mono-furniture mb-2 flex items-center justify-between text-[var(--muted-dark)]">
          <span>52-WEEK COMMIT PUNCHCARD</span>
          <span className="text-[var(--red)]">@{siteConfig.author.github}</span>
        </div>
        <ScrollArea>
          <div style={{ minWidth: "max-content" }}>
            <GitHubCalendar
              username={siteConfig.author.github}
              theme={customTheme}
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
