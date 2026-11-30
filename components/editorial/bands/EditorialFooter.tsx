"use client";

import GitHubGraph from "@/components/ui/github-graph";
import { siteConfig } from "@/config/site";
import userData from "@/config/userData";
import { formatDate, formatTime } from "@/lib/repo-utils";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import SplitText from "../SplitText";

export default function EditorialFooter() {
  const [copied, setCopied] = useState(false);
  const [atomCount, setAtomCount] = useState<number | null>(null);

  const email = userData.personalInfo.email;
  const githubUrl = userData.personalInfo.github;
  const twitterUrl = userData.personalInfo.twitter;
  const linkedinHandle = siteConfig.author.linkedin;
  const linkedinUrl =
    userData.personalInfo.linkedin ||
    (linkedinHandle ? `https://www.linkedin.com/in/${linkedinHandle}` : "");

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setAtomCount(document.querySelectorAll(".w, [data-rev]").length);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const iso = process.env.NEXT_PUBLIC_LAST_UPDATED;
  const updatedAt = iso ? new Date(iso) : null;
  const validDate = updatedAt && !Number.isNaN(updatedAt.getTime());

  return (
    <footer className="border-t-[1.5px] border-[var(--ink)] bg-[var(--loam)] px-4 py-16 text-[var(--cream)] sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1440px] space-y-14">
        {/* Top CTA Grid */}
        <div className="flex flex-col gap-6 border-b border-[var(--hairline-dark)] pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="mono-furniture text-[var(--red)]" data-rev="">
              08 / DISPATCH & CONTACT
            </p>
            <h2 className="font-display-anton text-5xl sm:text-7xl text-[var(--cream)]">
              <SplitText text="LET'S BUILD SOMETHING DURABLE" />
            </h2>
            <p className="max-w-[54ch] text-sm sm:text-base text-[var(--muted-dark)]">
              {userData.dossier.windowRowValue}. Direct engineering inquiries,
              collaborations, or product architecture reviews.
            </p>
          </div>

          <div
            data-rev=""
            style={{ "--d": "80ms" } as CSSProperties}
            className="flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={handleCopy}
              aria-live="polite"
              className="mono-furniture w-full sm:w-auto cursor-pointer border-[1.5px] border-[var(--cream)] bg-transparent px-4 py-3 text-left sm:text-center text-[var(--cream)] break-all hover:border-[var(--red)] hover:text-[var(--red)] transition-colors"
            >
              {copied ? "EMAIL COPIED ✓" : `COPY EMAIL // ${email}`}
            </button>
          </div>
        </div>

        {/* Middle Grid: Links + 52-Week Punchcard */}
        <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start">
          <div className="grid min-w-0 grid-cols-2 gap-6 lg:grid-cols-1">
            <div className="space-y-2.5">
              <p className="mono-furniture text-[var(--muted-dark)]">CHANNELS</p>
              <ul className="space-y-2">
                <li data-rev="" style={{ "--d": "40ms" } as CSSProperties}>
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-furniture text-[var(--cream)] hover:text-[var(--red)] transition-colors"
                  >
                    GITHUB ↗
                  </a>
                </li>
                <li data-rev="" style={{ "--d": "80ms" } as CSSProperties}>
                  <a
                    href={twitterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-furniture text-[var(--cream)] hover:text-[var(--red)] transition-colors"
                  >
                    X / TWITTER ↗
                  </a>
                </li>
                {linkedinUrl && (
                  <li data-rev="" style={{ "--d": "120ms" } as CSSProperties}>
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono-furniture text-[var(--cream)] hover:text-[var(--red)] transition-colors"
                    >
                      LINKEDIN ↗
                    </a>
                  </li>
                )}
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="mono-furniture text-[var(--muted-dark)]">ROUTES</p>
              <ul className="space-y-2">
                {userData.sections.work && (
                  <li data-rev="" style={{ "--d": "40ms" } as CSSProperties}>
                    <Link
                      href="/#work"
                      className="mono-furniture text-[var(--cream)] hover:text-[var(--red)] transition-colors"
                    >
                      WORK RAIL
                    </Link>
                  </li>
                )}
                {userData.sections.experience && (
                  <li data-rev="" style={{ "--d": "60ms" } as CSSProperties}>
                    <Link
                      href="/work"
                      className="mono-furniture text-[var(--cream)] hover:text-[var(--red)] transition-colors"
                    >
                      PROOF OF WORK
                    </Link>
                  </li>
                )}
                {userData.sections.gallery && (
                  <li data-rev="" style={{ "--d": "80ms" } as CSSProperties}>
                    <Link
                      href="/design"
                      className="mono-furniture text-[var(--cream)] hover:text-[var(--red)] transition-colors"
                    >
                      DESIGN GALLERY
                    </Link>
                  </li>
                )}
                {userData.sections.art && (
                  <li data-rev="" style={{ "--d": "120ms" } as CSSProperties}>
                    <Link
                      href="/art"
                      className="mono-furniture text-[var(--cream)] hover:text-[var(--red)] transition-colors"
                    >
                      ART ARCHIVE
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <GitHubGraph />
        </div>

        {/* Bottom Colophon */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--hairline-dark)] pt-6">
          <span
            data-rev=""
            className="mono-furniture text-[var(--muted-dark)]"
          >
            © {new Date().getFullYear()} {userData.personalInfo.name}
          </span>
          <span
            data-rev=""
            style={{ "--d": "50ms" } as CSSProperties}
            className="mono-furniture text-[var(--muted-dark)]"
          >
            ANTON · INTER · MARTIAN MONO
          </span>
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
            {atomCount !== null ? `${atomCount} MOTION ATOMS` : "WARM-PRINT"}
          </span>
        </div>
      </div>
    </footer>
  );
}
