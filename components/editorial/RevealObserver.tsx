"use client";

import { usePathname } from "next/navigation";
import { useRevealObserver } from "./useRevealObserver";

export default function RevealObserver() {
  const pathname = usePathname();
  useRevealObserver(pathname);
  return null;
}
