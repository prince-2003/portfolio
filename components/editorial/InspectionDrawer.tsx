"use client";

import type { ArchiveLedgerItem, CraftComponentKey } from "@/types";
import { OutboundLink } from "./TrackedLink";
import dynamic from "next/dynamic";
import { useEffect, useRef, type ComponentType } from "react";
import ProjectPlateCanvas from "./plates/ProjectPlateCanvas";
import ProjectDiagram from "./ProjectDiagram";
import { useCloseOnBack } from "./useCloseOnBack";

const craftLoading = () => (
  <div className="mono-furniture flex h-96 items-center justify-center text-[var(--muted)] md:h-[500px]">
    LOADING CRAFT…
  </div>
);

// Each craft demo (and its Base UI primitives) is its own chunk, fetched only
// when that craft is opened.
const CRAFTS: Record<CraftComponentKey, ComponentType<{ title: string }>> = {
  menu: dynamic(() => import("@/components/crafts/menu-example"), {
    loading: craftLoading,
  }),
  tabs: dynamic(() => import("@/components/crafts/tabs-example"), {
    loading: craftLoading,
  }),
  toast: dynamic(() => import("@/components/crafts/toast-example"), {
    loading: craftLoading,
  }),
};

interface InspectionDrawerProps {
  item: ArchiveLedgerItem | null;
  onClose: () => void;
}

export default function InspectionDrawer({
  item,
  onClose,
}: InspectionDrawerProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  // Phone back button closes the drawer rather than leaving the site.
  useCloseOnBack(Boolean(item), onClose);

  useEffect(() => {
    if (!item) return;

    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const Craft = item.craftComponentKey ? CRAFTS[item.craftComponentKey] : null;

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="flex h-full w-full max-w-[560px] flex-col overflow-y-auto border-l-[1.5px] border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)]">
        <div className="flex items-center justify-between gap-3 border-b-[1.5px] border-[var(--ink)] px-gutter py-4">
          <div className="mono-furniture flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[var(--red)]">{item.statusMark}</span>
            <span className="text-[var(--muted)]">{item.category}</span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="mono-furniture shrink-0 cursor-pointer border-[1.5px] border-[var(--ink)] px-3 py-1.5 text-[var(--ink)] transition-colors hover:border-[var(--red)] hover:text-[var(--red)]"
          >
            CLOSE [ESC]
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-block px-gutter py-block">
          <div>
            <p className="mono-furniture mb-2 text-[var(--muted)]">
              {item.discipline}
            </p>
            <h2
              id="drawer-title"
              className="font-display-anton text-h2 text-[var(--ink)]"
            >
              {item.title}
            </h2>
          </div>

          {item.craftComponentKey ? (
            <div className="drawer-craft-bay border-[1.5px] border-[var(--ink)] bg-[var(--paper)] p-4">
              <div className="mono-furniture mb-3 border-b border-[var(--hairline)] pb-2 text-[var(--red)]">
                LIVE INTERACTIVE CRAFT // {item.craftComponentKey.toUpperCase()}
              </div>
              {Craft && <Craft title={item.title} />}
            </div>
          ) : (
            <div className="aspect-[3/2] w-full border-[1.5px] border-[var(--ink)]">
              <ProjectPlateCanvas slug={item.id} indexCode={item.index} />
            </div>
          )}

          <p className="text-base leading-relaxed text-[var(--ink)]">
            {item.summary}
          </p>

          {item.diagram && (
            <ProjectDiagram
              key={item.id}
              diagram={item.diagram}
              title={item.title}
            />
          )}

          {item.highlights.length > 0 && (
            <div className="border-t border-[var(--hairline)] pt-4">
              <h3 className="mono-furniture mb-3 text-[var(--muted)]">
                ENGINEERING & CRAFT NOTES
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--ink)]">
                {item.highlights.map((bullet, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="mono-furniture mt-1 text-[var(--red)]">
                      0{idx + 1}
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="border-t border-[var(--hairline)] pt-4">
            <h3 className="mono-furniture mb-2 text-[var(--muted)]">STACK</h3>
            <p className="mono-furniture text-[var(--ink)]">{item.stack}</p>
          </div>
        </div>

        {item.ownershipNote && (
          <div className="border-t-[1.5px] border-[var(--ink)] bg-[var(--cream)] px-gutter py-4">
            <p className="mono-furniture mb-1 text-[var(--red)]">
              CLIENT WORK · PROOF OF WORK
            </p>
            <p className="text-sm leading-relaxed text-[var(--ink)]">
              {item.ownershipNote}
            </p>
          </div>
        )}

        {(item.liveUrl || item.repoUrl) && (
          <div className="flex flex-wrap gap-3 border-t-[1.5px] border-[var(--ink)] bg-[var(--cream)] px-gutter py-4">
            {item.liveUrl && (
              <OutboundLink
                kind="live"
                project={item.title}
                href={item.liveUrl}
                className="mono-furniture border-[1.5px] border-[var(--ink)] bg-[var(--paper)] px-4 py-2 text-[var(--ink)] hover:border-[var(--red)] hover:text-[var(--red)] transition-colors"
              >
                LIVE SITE ↗
              </OutboundLink>
            )}
            {item.repoUrl && (
              <OutboundLink
                kind="repo"
                project={item.title}
                href={item.repoUrl}
                className="mono-furniture border-[1.5px] border-[var(--ink)] bg-[var(--paper)] px-4 py-2 text-[var(--ink)] hover:border-[var(--red)] hover:text-[var(--red)] transition-colors"
              >
                SOURCE REPO ↗
              </OutboundLink>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
