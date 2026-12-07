import CopyEmailButton from "@/components/editorial/CopyEmailButton";
import NotFoundTracker from "@/components/editorial/NotFoundTracker";
import TilledSoilCanvas from "@/components/editorial/plates/TilledSoilCanvas";
import { profile } from "@/config/profile";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: `Page not found · ${siteConfig.name}`,
  robots: { index: false },
};

const primaryButton =
  "mono-furniture border-[1.5px] border-[var(--red)] bg-[var(--red)] px-4 py-2.5 text-[var(--paper)] transition-colors hover:border-[var(--cream)] hover:bg-transparent hover:text-[var(--cream)]";
const secondaryButton =
  "mono-furniture border-[1.5px] border-[var(--hairline-dark)] px-4 py-2.5 text-[var(--cream)] transition-colors hover:border-[var(--red)] hover:text-[var(--red)]";

const routes = [
  { label: "SELECTED WORK", href: "/#work" },
  { label: "LIVE SPEC SHEET", href: "/#dossier" },
  { label: "EXPERIENCE", href: "/#experience" },
];

/** 404 for unknown URLs, styled as a missing sheet from the archive. */
export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[var(--loam)] pt-topbar text-[var(--cream)]"
    >
      <NotFoundTracker />
      <TilledSoilCanvas />

      <div className="relative z-10 flex flex-1 items-center px-gutter py-section">
        <div className="mx-auto grid w-full max-w-[1440px] items-end gap-block lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="min-w-0">
            <p className="mono-furniture mb-stack text-[var(--red)]">
              ERROR 404 / SHEET NOT FOUND
            </p>
            <h1
              id="not-found-title"
              className="font-display-anton leading-[0.82] text-[var(--red)] text-[clamp(140px,30vw,380px)]"
            >
              404
            </h1>
            <p className="font-display-anton mt-stack text-h2 text-[var(--cream)]">
              THIS PAGE ISN&apos;T IN THE SPEC.
            </p>
          </div>

          {/* Paper slip: what happened and where to go next */}
          <div className="border-[1.5px] border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)]">
            <div className="mono-furniture flex items-center justify-between border-b-[1.5px] border-[var(--ink)] px-4 py-3 text-[var(--muted)]">
              <span className="normal-case">@{profile.handle}</span>
              <span>STATUS · MISSING</span>
            </div>
            <p className="px-4 pt-4 text-sm leading-relaxed sm:text-base">
              The link may be old or mistyped, or the page has moved.
              Everything worth seeing is on the home page.
            </p>
            <ul className="mt-4 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {routes.map((route, idx) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="group flex items-center justify-between gap-3 px-4 py-2.5 transition-colors hover:bg-[var(--cream)]"
                  >
                    <span className="mono-furniture text-[var(--muted)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="mono-furniture flex-1 text-[var(--ink)] group-hover:text-[var(--red)]">
                      {route.label}
                    </span>
                    <span className="mono-furniture text-[var(--red)]">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mono-furniture px-4 py-3 text-[var(--muted)]">
              LOOKING FOR SOMETHING SPECIFIC? ASK ME DIRECTLY.
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-[var(--hairline-dark)]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-3 px-gutter py-4">
          <Link href="/" className={primaryButton}>
            ← BACK TO HOME
          </Link>
          <CopyEmailButton
            email={profile.email}
            label="COPY EMAIL"
            copiedLabel="COPIED ✓"
            trackLocation="not_found"
            className={`${secondaryButton} cursor-pointer`}
          />
        </div>
      </div>
    </section>
  );
}
