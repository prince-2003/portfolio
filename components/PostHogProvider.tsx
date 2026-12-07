"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { analyticsEnabled, loadPostHog } from "@/lib/analytics";
import { Suspense, useEffect } from "react";

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      {analyticsEnabled && (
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
