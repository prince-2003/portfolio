import GitHubGraph from "@/components/ui/github-graph";
import type { FooterRoute } from "@/lib/sections";
import { formatDate, formatTime } from "@/lib/repo-utils";
import type { FooterConfig } from "@/types";
import Link from "next/link";
import type { CSSProperties } from "react";
import CopyEmailButton from "../CopyEmailButton";
import SplitText from "../SplitText";
import { OutboundLink } from "../TrackedLink";
import MotionAtomCount from "./MotionAtomCount";

interface EditorialFooterProps {
  sectionNumber: string;
  copy: FooterConfig;
  availability: string;
  name: string;
  email: string;
  githubUser: string;
  channels: { github: string; twitter?: string; linkedin?: string };
  routes: FooterRoute[];
}

const linkClass =
  "mono-furniture text-[var(--cream)] hover:text-[var(--red)] transition-colors";

// Server component: only the copy button, the atom counter and the GitHub
// graph ship JavaScript.
export default function EditorialFooter({
  sectionNumber,
  copy,
  availability,
  name,
  email,
  githubUser,
  channels,
  routes,
}: EditorialFooterProps) {
  const iso = process.env.NEXT_PUBLIC_LAST_UPDATED;
  const updatedAt = iso ? new Date(iso) : null;
  const validDate = updatedAt && !Number.isNaN(updatedAt.getTime());
  const year = (validDate ? updatedAt : new Date()).getFullYear();

  const channelLinks: {
    kind: "github" | "twitter" | "linkedin";
    label: string;
    href: string;
  }[] = [
    { kind: "github", label: "GITHUB ↗", href: channels.github },
    ...(channels.twitter
      ? [{ kind: "twitter" as const, label: "X / TWITTER ↗", href: channels.twitter }]
      : []),
    ...(channels.linkedin
      ? [{ kind: "linkedin" as const, label: "LINKEDIN ↗", href: channels.linkedin }]
      : []),
  ];

  return (
    <footer
      data-track-section="footer"
      data-track-number={sectionNumber}
      className="border-t-[1.5px] border-[var(--ink)] bg-[var(--loam)] px-gutter py-section text-[var(--cream)]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-band">
        {/* Top CTA Grid */}
        <div className="flex flex-col gap-block border-b border-[var(--hairline-dark)] pb-band lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-stack">
            <p className="mono-furniture text-[var(--red)]" data-rev="">
              {sectionNumber} / {copy.label}
            </p>
            <h2 className="font-display-anton text-h2-xl text-[var(--cream)]">
              <SplitText text={copy.heading} />
            </h2>
            <p className="max-w-[54ch] text-sm sm:text-base text-[var(--muted-dark)]">
              {availability}. {copy.blurb}
            </p>
          </div>

          <div
            data-rev=""
            style={{ "--d": "80ms" } as CSSProperties}
            className="flex flex-wrap items-center gap-3"
          >
            <CopyEmailButton
              email={email}
              label={`COPY EMAIL // ${email}`}
              copiedLabel="EMAIL COPIED ✓"
              trackLocation="footer"
              className="mono-furniture w-full sm:w-auto cursor-pointer border-[1.5px] border-[var(--cream)] bg-transparent px-4 py-3 text-left sm:text-center text-[var(--cream)] [overflow-wrap:anywhere] hover:border-[var(--red)] hover:text-[var(--red)] transition-colors"
            />
          </div>
        </div>

        {/* Middle Grid: Links + 52-Week Punchcard */}
        <div className="grid gap-block lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start">
          <div className="grid min-w-0 grid-cols-2 gap-block lg:grid-cols-1">
            <div className="space-y-2.5">
              <p className="mono-furniture text-[var(--muted-dark)]">CHANNELS</p>
              <ul className="space-y-2">
                {channelLinks.map((link, idx) => (
                  <li
                    key={link.href}
                    data-rev=""
                    style={{ "--d": `${(idx + 1) * 40}ms` } as CSSProperties}
                  >
                    <OutboundLink
                      kind={link.kind}
                      href={link.href}
                      className={linkClass}
                    >
                      {link.label}
                    </OutboundLink>
                  </li>
                ))}
              </ul>
            </div>

            {routes.length > 0 && (
              <div className="space-y-2.5">
                <p className="mono-furniture text-[var(--muted-dark)]">ROUTES</p>
                <ul className="space-y-2">
                  {routes.map((route, idx) => (
                    <li
                      key={route.href}
                      data-rev=""
                      style={{ "--d": `${(idx + 1) * 30}ms` } as CSSProperties}
                    >
                      <Link href={route.href} className={linkClass}>
                        {route.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <GitHubGraph username={githubUser} />
        </div>

        {/* Bottom Colophon */}
        <div className="flex flex-wrap items-center justify-between gap-x-block gap-y-stack border-t border-[var(--hairline-dark)] pt-band">
          <span data-rev="" className="mono-furniture text-[var(--muted-dark)]">
            © {year} {name}
          </span>
          <span
            data-rev=""
            style={{ "--d": "50ms" } as CSSProperties}
            className="mono-furniture text-[var(--muted-dark)]"
          >
            {copy.colophon}
          </span>
          {copy.credits && copy.credits.length > 0 && (
            <span
              data-rev=""
              style={{ "--d": "75ms" } as CSSProperties}
              className="text-[11px] leading-relaxed text-[var(--muted-dark)]"
            >
              {copy.credits.map((credit, idx) => (
                <span key={credit.href}>
                  {idx > 0 && " · "}
                  {credit.prefix}{" "}
                  <OutboundLink
                    kind="credit"
                    href={credit.href}
                    className="underline decoration-[var(--hairline-dark)] underline-offset-2 transition-colors hover:text-[var(--cream)]"
                  >
                    {credit.name}
                  </OutboundLink>
                </span>
              ))}
            </span>
          )}
          {validDate && (
            <span
              data-rev=""
              style={{ "--d": "100ms" } as CSSProperties}
              className="mono-furniture text-[var(--muted-dark)]"
            >
              UPDATED {formatDate(updatedAt)} · {formatTime(updatedAt)}
            </span>
          )}
          <span
            data-rev=""
            style={{ "--d": "150ms" } as CSSProperties}
            className="mono-furniture text-[var(--red)]"
          >
            <MotionAtomCount fallback="WARM-PRINT" />
          </span>
        </div>
      </div>
    </footer>
  );
}
