"use client";

import { track } from "@/lib/analytics";
import { useEffect, useRef, useState } from "react";

interface CopyEmailButtonProps {
  email: string;
  label: string;
  copiedLabel: string;
  className?: string;
  tabIndex?: number;
  /** Where the button lives; reported with `email_copied`. */
  trackLocation?: string;
}

export default function CopyEmailButton({
  email,
  label,
  copiedLabel,
  className,
  tabIndex,
  trackLocation,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      track("email_copied", { location: trackLocation });
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      tabIndex={tabIndex}
      onClick={handleCopy}
      aria-live="polite"
      className={className}
    >
      {copied ? copiedLabel : label}
    </button>
  );
}
