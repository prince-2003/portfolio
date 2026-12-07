import ImageModal from "@/components/ui/image-modal";
import { Children, isValidElement, type ReactNode } from "react";

type WithChildren = { children?: ReactNode };

const bodyText = "mb-4 max-w-[68ch] text-base leading-relaxed text-[var(--ink)]/85";

/** Warm-print MDX element mapping shared by blog posts and the /work page. */
export const mdxComponents = {
  h1: ({ children }: WithChildren) => (
    <h1 className="font-display-anton mb-6 mt-8 text-3xl sm:text-4xl text-[var(--ink)]">
      {children}
    </h1>
  ),
  h2: ({ children }: WithChildren) => (
    <h2 className="font-display-anton mb-4 mt-8 text-2xl sm:text-3xl text-[var(--ink)]">
      {children}
    </h2>
  ),
  h3: ({ children }: WithChildren) => (
    <h3 className="font-display-anton mb-3 mt-6 text-xl text-[var(--ink)]">
      {children}
    </h3>
  ),
  // A <p> can't contain block elements; fall back to a <div> when it would.
  p: ({ children }: WithChildren) => {
    const hasBlock = Children.toArray(children).some(
      (child) => isValidElement(child) && child.type === "div"
    );
    return hasBlock ? (
      <div className={bodyText}>{children}</div>
    ) : (
      <p className={bodyText}>{children}</p>
    );
  },
  ul: ({ children }: WithChildren) => (
    <ul className="mb-4 list-disc list-inside space-y-2 text-[var(--ink)]/85">
      {children}
    </ul>
  ),
  li: ({ children }: WithChildren) => (
    <li className="text-[var(--ink)]/85">{children}</li>
  ),
  a: ({ href, children }: WithChildren & { href?: string }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-[var(--red)] underline-offset-4 hover:text-[var(--red)] transition-colors"
    >
      {children}
    </a>
  ),
  strong: ({ children }: WithChildren) => (
    <strong className="font-semibold text-[var(--ink)]">{children}</strong>
  ),
  img: ({ src, alt }: { src?: string; alt?: string }) => (
    <ImageModal src={src ?? ""} alt={alt ?? ""} />
  ),
  code: ({ children }: WithChildren) => (
    <code className="border border-[var(--hairline)] bg-[var(--cream)] px-1.5 py-0.5 font-mono text-sm text-[var(--ink)]">
      {children}
    </code>
  ),
  hr: () => <hr className="my-8 border-t border-[var(--hairline)]" />,
};
