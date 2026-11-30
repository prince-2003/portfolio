import type { CSSProperties } from "react";

interface SplitTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  observeSelf?: boolean;
  delayStepMs?: number;
  baseDelayMs?: number;
  ariaHidden?: boolean;
}

export default function SplitText({
  text,
  className = "",
  as: Tag = "span",
  observeSelf = true,
  delayStepMs = 38,
  baseDelayMs = 0,
  ariaHidden = false,
}: SplitTextProps) {
  const words = text.trim().split(/\s+/);

  return (
    <Tag
      className={className}
      aria-hidden={ariaHidden || undefined}
      {...(observeSelf ? { "data-split-words": "" } : {})}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className="w-wrap">
            <span
              className="w"
              style={
                {
                  "--wd": `${baseDelayMs + index * delayStepMs}ms`,
                } as CSSProperties
              }
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
