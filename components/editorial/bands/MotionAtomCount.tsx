"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Counts the reveal-animated elements on the current page. */
export default function MotionAtomCount({ fallback }: { fallback: string }) {
  const pathname = usePathname();
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setCount(document.querySelectorAll(".w, [data-rev]").length);
    });
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  return <>{count !== null ? `${count} MOTION ATOMS` : fallback}</>;
}
