"use client";

import type { SectionsConfig } from "@/types";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

interface TopbarProps {
  brandName: string;
  sections: SectionsConfig;
}

interface NavItem {
  label: string;
  href: string;
  sectionId?: keyof SectionsConfig;
  stageOffsetRatio: number;
}

const ALL_NAV_ITEMS: NavItem[] = [
  { label: "WORK", href: "/#work", sectionId: "work", stageOffsetRatio: 0.04 },
  {
    label: "DOSSIER",
    href: "/#dossier",
    sectionId: "dossier",
    stageOffsetRatio: 0.3,
  },
  {
    label: "EXPERIENCE",
    href: "/#experience",
    sectionId: "experience",
    stageOffsetRatio: 0.05,
  },
  {
    label: "ARCHIVE",
    href: "/#archive",
    sectionId: "archive",
    stageOffsetRatio: 0,
  },
  {
    label: "WRITING",
    href: "/#writing",
    sectionId: "writing",
    stageOffsetRatio: 0,
  },
  {
    label: "GALLERY",
    href: "/design",
    sectionId: "gallery",
    stageOffsetRatio: 0,
  },
  {
    label: "ART",
    href: "/art",
    sectionId: "art",
    stageOffsetRatio: 0,
  },
];

export default function Topbar({ brandName, sections }: TopbarProps) {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = useMemo(
    () =>
      ALL_NAV_ITEMS.filter(
        (item) => !item.sectionId || sections[item.sectionId]
      ),
    [sections]
  );

  const scrollToSectionId = useCallback(
    (id: string, behavior: ScrollBehavior = "smooth") => {
      const target = document.getElementById(id);
      if (!target) return;

      const matched = ALL_NAV_ITEMS.find((item) => item.sectionId === id);
      const stageOffsetRatio = matched?.stageOffsetRatio ?? 0;
      const isDesktop = window.innerWidth >= 1024;
      const rect = target.getBoundingClientRect();
      const absoluteTop = window.scrollY + rect.top;
      const span = Math.max(0, target.offsetHeight - window.innerHeight);
      const offset =
        isDesktop && stageOffsetRatio > 0 ? span * stageOffsetRatio : -48;

      window.scrollTo({
        top: Math.max(0, absoluteTop + offset),
        behavior,
      });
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

    const sectionIds = navItems
      .map((item) => item.sectionId)
      .filter((id): id is keyof SectionsConfig => Boolean(id));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname, navItems]);

  // Fallback --page-progress updater on non-home routes
  useEffect(() => {
    if (pathname === "/") return;

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      document.documentElement.style.setProperty(
        "--page-progress",
        progress.toFixed(4)
      );
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateProgress);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMenuOpen(false);
    if (pathname === "/" && href.startsWith("/#")) {
      const id = href.slice(2);
      if (document.getElementById(id)) {
        e.preventDefault();
        window.history.replaceState(null, "", href);
        scrollToSectionId(id, "smooth");
      }
    }
  };

  const isItemActive = (item: NavItem) => {
    if (pathname === "/") {
      return Boolean(item.sectionId && activeSection === item.sectionId);
    }
    if (item.href === "/design" || item.href === "/art") {
      return pathname === item.href;
    }
    if (
      item.sectionId === "writing" &&
      pathname !== "/" &&
      pathname !== "/design" &&
      pathname !== "/work" &&
      pathname !== "/art"
    ) {
      return true;
    }
    return false;
  };

  const parts = brandName.trim().split(/\s+/);
  const lead = parts.slice(0, -1).join(" ") || parts[0] || "PORTFOLIO";
  const accent = parts.length > 1 ? parts[parts.length - 1] : "01";

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-12 bg-[var(--cream)] border-b-[1.5px] border-[var(--ink)]">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="mono-furniture shrink-0 flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--deep-red)] transition-colors"
        >
          <span>{lead}</span>
          <span className="text-[var(--red)]">{accent}</span>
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
                onClick={(e) => handleNavClick(e, item.href)}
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
          className="border-b-[1.5px] border-[var(--ink)] bg-[var(--paper)] px-4 py-3 md:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const active = isItemActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, item.href)}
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
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-1.5px] h-[2px] origin-left bg-[var(--red)]"
        style={{ transform: "scaleX(var(--page-progress, 0))" }}
      />
    </header>
  );
}
