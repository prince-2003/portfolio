"use client";

import { track } from "@/lib/analytics";
import type { NavItem } from "@/lib/sections";
import type { HomeSectionId } from "@/types";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useCloseOnBack } from "./useCloseOnBack";

interface TopbarProps {
  brandName: string;
  /** Shown in red after the name, e.g. "@headhunter". */
  brandAccent?: string;
  navItems: NavItem[];
  /** Standalone page routes, so blog posts can light up the WRITING link. */
  pageHrefs: string[];
}

/**
 * Where inside a pinned stage a nav jump should land (fraction of the stage's
 * scroll span, desktop only). Tied to the scroll choreography, not content.
 */
const STAGE_LANDING_RATIO: Partial<Record<HomeSectionId, number>> = {
  work: 0.04,
  dossier: 0.3,
  experience: 0.05,
};

export default function Topbar({
  brandName,
  brandAccent,
  navItems,
  pageHrefs,
}: TopbarProps) {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  // Phone back button closes the mobile menu rather than leaving the page.
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeMenuThen = useCloseOnBack(menuOpen, closeMenu);
  const progressRef = useRef<HTMLDivElement | null>(null);

  const scrollToSectionId = useCallback(
    (id: string, behavior: ScrollBehavior = "smooth") => {
      const target = document.getElementById(id);
      if (!target) return;

      const landingRatio = STAGE_LANDING_RATIO[id as HomeSectionId] ?? 0;
      // Whether a stage pins depends on width and reduced motion (see
      // globals.css), so ask the sticky frame rather than the viewport size.
      const sticky = target.querySelector<HTMLElement>(":scope > .stage__sticky");
      const isPinned =
        sticky !== null && getComputedStyle(sticky).position === "sticky";
      const rect = target.getBoundingClientRect();
      const absoluteTop = window.scrollY + rect.top;
      const span = Math.max(0, target.offsetHeight - window.innerHeight);
      const offset = isPinned && landingRatio > 0 ? span * landingRatio : -48;

      window.scrollTo({ top: Math.max(0, absoluteTop + offset), behavior });
    },
    []
  );

  // Handle cross-route hash navigation (e.g. /design -> /#work)
  useEffect(() => {
    if (pathname !== "/") return;
    const hash = window.location.hash;
    if (!hash || !hash.startsWith("#")) return;

    const id = hash.slice(1);
    const rafId = window.requestAnimationFrame(() => {
      scrollToSectionId(id, "smooth");
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [pathname, scrollToSectionId]);

  // Track active section on home route
  useEffect(() => {
    if (pathname !== "/") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
    );

    for (const item of navItems) {
      const el = item.sectionId && document.getElementById(item.sectionId);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname, navItems]);

  // Page progress bar. Written straight to the bar's transform so a scroll
  // frame touches one element, not the whole document's styles.
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;

    let rafId = 0;
    let last = -1;
    const update = () => {
      rafId = 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const rounded = Math.round(progress * 1000) / 1000;
      if (rounded === last) return;
      last = rounded;
      bar.style.transform = `scaleX(${rounded})`;
    };
    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    const { href } = item;
    track("nav_clicked", { target: item.sectionId ?? item.label });
    const id =
      pathname === "/" && href.startsWith("/#") ? href.slice(2) : null;

    if (id && document.getElementById(id)) {
      e.preventDefault();
      const jump = () => {
        window.history.replaceState(null, "", href);
        scrollToSectionId(id, "smooth");
      };
      // Drop the open menu's history entry first, so the jump doesn't leave
      // an extra Back step behind.
      if (menuOpen) closeMenuThen(jump);
      else jump();
      return;
    }

    if (menuOpen) {
      e.preventDefault();
      closeMenuThen(() => router.push(href));
    }
  };

  const isItemActive = (item: NavItem) => {
    if (pathname === "/") {
      return Boolean(item.sectionId && activeSection === item.sectionId);
    }
    if (!item.sectionId) {
      return pathname === item.href || pathname.startsWith(`${item.href}/`);
    }
    // Any route that isn't a configured page is a blog post.
    if (item.sectionId === "writing") {
      return !pageHrefs.some(
        (href) => pathname === href || pathname.startsWith(`${href}/`)
      );
    }
    return false;
  };

  // "FIRST LAST" splits into lead + red accent; a single name uses the
  // handle as its accent instead.
  const parts = brandName.trim().split(/\s+/);
  const lead = brandAccent
    ? brandName.trim() || "PORTFOLIO"
    : parts.slice(0, -1).join(" ") || parts[0] || "PORTFOLIO";
  const accent = brandAccent ?? (parts.length > 1 ? parts[parts.length - 1] : "");

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-topbar bg-[var(--cream)] border-b-[1.5px] border-[var(--ink)]">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-gutter">
        <Link
          href="/"
          onClick={(e) => {
            if (!menuOpen) return;
            e.preventDefault();
            closeMenuThen(() => router.push("/"));
          }}
          className="mono-furniture shrink-0 flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--deep-red)] transition-colors"
        >
          <span>{lead}</span>
          {accent && (
            <span className="normal-case text-[var(--red)]">{accent}</span>
          )}
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 md:flex lg:gap-6"
        >
          {navItems.map((item) => {
            const active = isItemActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={(e) => handleNavClick(e, item)}
                className={`mono-furniture shrink-0 border-b-[1.5px] py-0.5 transition-colors ${
                  active
                    ? "border-[var(--red)] text-[var(--red)]"
                    : "border-transparent text-[var(--ink)] hover:text-[var(--red)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="mono-furniture cursor-pointer border border-[var(--ink)] bg-[var(--paper)] px-3 py-1 text-[var(--ink)] md:hidden"
        >
          {menuOpen ? "CLOSE [×]" : "MENU [=]"}
        </button>
      </div>

      {/* Mobile Dropdown Nav */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-b-[1.5px] border-[var(--ink)] bg-[var(--paper)] px-gutter py-3 md:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const active = isItemActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`mono-furniture border px-3 py-2.5 transition-colors ${
                    active
                      ? "border-[var(--red)] bg-[var(--cream)] text-[var(--red)]"
                      : "border-[var(--hairline)] text-[var(--ink)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}

      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-1.5px] h-[2px] origin-left bg-[var(--red)]"
        style={{ transform: "scaleX(0)" }}
      />
    </header>
  );
}
