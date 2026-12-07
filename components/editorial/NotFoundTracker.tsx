"use client";

import { track } from "@/lib/analytics";
import { useEffect } from "react";

export default function NotFoundTracker() {
  useEffect(() => {
    track("not_found_viewed", { path: window.location.pathname });
  }, []);
  return null;
}
