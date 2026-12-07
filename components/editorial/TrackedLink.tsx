"use client";

import { track, type AnalyticsEvent } from "@/lib/analytics";
import type { AnchorHTMLAttributes } from "react";

type OutboundKind =
  | "live"
  | "repo"
  | "github"
  | "linkedin"
  | "twitter"
  | "credit"
  | "other";

interface TrackedLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  event: AnalyticsEvent;
  eventProps?: Record<string, unknown>;
}

/** Plain anchor that reports a click; lets server components stay server components. */
export function TrackedLink({
  event,
  eventProps,
  onClick,
  ...rest
}: TrackedLinkProps) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        track(event, eventProps);
        onClick?.(e);
      }}
    />
  );
}

/** External link that fires `outbound_click`. */
export function OutboundLink({
  kind,
  project,
  href,
  ...rest
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  kind: OutboundKind;
  project?: string;
  href: string;
}) {
  return (
    <TrackedLink
      {...rest}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      event="outbound_click"
      eventProps={{ kind, ...(project ? { project } : {}), href }}
    />
  );
}
