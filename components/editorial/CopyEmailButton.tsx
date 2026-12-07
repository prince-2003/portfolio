"use client";

import { useEffect, useRef, useState } from "react";

interface CopyEmailButtonProps {
  email: string;
  label: string;
  copiedLabel: string;
  className?: string;
  tabIndex?: number;
}

export default function CopyEmailButton({
  email,
  label,
  copiedLabel,
  className,
  tabIndex,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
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
