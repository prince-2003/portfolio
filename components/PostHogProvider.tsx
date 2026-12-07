"use client";

import { usePathname, useSearchParams } from "next/navigation";
import type { PostHog } from "posthog-js";
import { Suspense, useEffect } from "react";

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;

let clientPromise: Promise<PostHog> | null = null;

/**
 * posthog-js is loaded on demand, after hydration, so it never sits in the
 * initial bundle — and not at all when no key is configured.
 */
function loadPostHog(): Promise<PostHog> | null {
  if (!POSTHOG_KEY) return null;
  clientPromise ??= import("posthog-js").then(({ default: posthog }) => {
    posthog.init(POSTHOG_KEY, {
      api_host: "/ingest",
      ui_host: "https://us.posthog.com",
      capture_pageview: false, // captured manually on route change below
      capture_pageleave: true,
      debug: process.env.NODE_ENV === "development",
    });
    return posthog;
  });
  return clientPromise;
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      {POSTHOG_KEY && (
        <Suspense fallback={null}>
          <PostHogPageView />
        </Suspense>
      )}
      {children}
    </>
  );
}

function PostHogPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!pathname) return;
    const search = searchParams.toString();
    const url = `${window.origin}${pathname}${search ? `?${search}` : ""}`;
    loadPostHog()?.then((posthog) => {
      posthog.capture("$pageview", { $current_url: url });
    });
  }, [pathname, searchParams]);

  return null;
}
