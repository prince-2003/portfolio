import type { PostHog } from "posthog-js";

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;

export const analyticsEnabled = Boolean(POSTHOG_KEY);

export type AnalyticsEvent =
  | "section_viewed"
  | "rail_card_viewed"
  | "project_opened"
  | "diagram_expanded"
  | "outbound_click"
  | "resume_downloaded"
  | "email_copied"
  | "faq_opened"
  | "chronology_chapter_viewed"
  | "nav_clicked"
  | "not_found_viewed";

export type Device = "mobile" | "tablet" | "desktop";

export function getDevice(): Device {
  const width = window.innerWidth;
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

let clientPromise: Promise<PostHog> | null = null;

/**
 * posthog-js is loaded on demand, after hydration, so it never sits in the
 * initial bundle — and not at all when no key is configured. The single
 * shared client lives here; PostHogProvider and `track` both go through it.
 */
export function loadPostHog(): Promise<PostHog> | null {
  if (!POSTHOG_KEY) return null;
  clientPromise ??= import("posthog-js").then(({ default: posthog }) => {
    posthog.init(POSTHOG_KEY, {
      api_host: "/ingest",
      ui_host: "https://us.posthog.com",
      capture_pageview: false, // captured manually on route change
      capture_pageleave: true,
      debug: process.env.NODE_ENV === "development",
    });
    posthog.register({ device: getDevice() });
    return posthog;
  });
  return clientPromise;
}

/**
 * Fire-and-forget custom event. No-op without a PostHog key, never throws,
 * never blocks. In development it also logs to the console, key or not.
 */
export function track(event: AnalyticsEvent, props?: Record<string, unknown>) {
  try {
    if (typeof window === "undefined") return;
    const properties = { ...props, device: getDevice() };
    if (process.env.NODE_ENV === "development") {
      console.debug("[track]", event, properties);
    }
    loadPostHog()
      ?.then((posthog) => posthog.capture(event, properties))
      .catch(() => undefined);
  } catch {
    // analytics must never break the page
  }
}
