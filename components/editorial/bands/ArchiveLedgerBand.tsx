"use client";

import type {
  ArchiveCategory,
  ArchiveLedgerItem,
  HomeSectionsConfig,
} from "@/types";
import { memo, useState, type CSSProperties } from "react";
import SplitText from "../SplitText";

interface ArchiveLedgerBandProps {
  items: ArchiveLedgerItem[];
  onInspect: (item: ArchiveLedgerItem) => void;
  config: HomeSectionsConfig["archive"];
  number: string;
}

function ArchiveLedgerBand({
  items,
  onInspect,
  config,
  number,
}: ArchiveLedgerBandProps) {
  const [activeFilter, setActiveFilter] = useState<"ALL" | ArchiveCategory>(
    "ALL"
  );

  const visibleItems =
    activeFilter === "ALL"
      ? items
      : items.filter((item) => item.category === activeFilter);

  return (
    <section
      id="archive"
      data-track-section="archive"
      data-track-number={number}
      aria-label="Ruled Archive and Crafts Ledger"
      className="border-t-[1.5px] border-[var(--ink)] bg-[var(--cream)] px-gutter py-section text-[var(--ink)]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-block">
        <div className="flex flex-col gap-stack border-b-[1.5px] border-[var(--ink)] pb-stack lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mono-furniture mb-1 text-[var(--red)]" data-rev="">
              {number} / {config.label}
            </p>
            <h2 className="font-display-anton text-h2-lg">
              <SplitText text={config.heading} />
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter archive entries"
            className="flex flex-wrap gap-2"
          >
            {config.filters.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`mono-furniture cursor-pointer border px-3 py-1.5 transition-colors ${
                    isSelected
                      ? "border-[var(--ink)] bg-[var(--paper)] text-[var(--red)]"
                      : "border-[var(--hairline)] bg-transparent text-[var(--ink)] hover:border-[var(--ink)]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="divide-y divide-[var(--hairline)] border-b border-[var(--hairline)] md:hidden">
          {visibleItems.map((item, idx) => (
            <div
              key={item.id}
              role="button"
              tabIndex={0}
              onClick={() => onInspect(item)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onInspect(item);
                }
              }}
              data-rev=""
              style={{ "--d": `${idx * 45}ms` } as CSSProperties}
              className="space-y-1.5 py-4"
            >
              <div className="mono-furniture flex items-center justify-between gap-2">
                <span className="text-[var(--muted)]">{item.index}</span>
                <span className="text-[var(--red)]">{item.statusMark}</span>
              </div>
              <h3 className="font-display-anton text-2xl text-[var(--ink)]">
                {item.title}
              </h3>
              <p className="mono-furniture text-[var(--muted)]">
                {item.discipline}
              </p>
            </div>
          ))}
        </div>

        {/* Desktop Ruled Table */}
        <div className="hidden overflow-x-auto md:block">
          <div className="min-w-[680px]">
            <div className="mono-furniture grid grid-cols-[64px_1.2fr_1fr_1.4fr_120px] gap-4 border-b border-[var(--ink)] pb-2.5 text-[var(--muted)]">
              <span>INDEX</span>
              <span>TITLE</span>
              <span>DISCIPLINE</span>
              <span>STACK</span>
              <span className="text-right">STATUS</span>
            </div>

            <div className="divide-y divide-[var(--hairline)]">
              {visibleItems.map((item, idx) => (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => onInspect(item)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onInspect(item);
                    }
                  }}
                  data-rev=""
                  style={{ "--d": `${idx * 45}ms` } as CSSProperties}
                  className="group grid cursor-pointer grid-cols-[64px_1.2fr_1fr_1.4fr_120px] items-center gap-4 py-4 transition-colors hover:bg-[var(--paper)]/70"
                >
                  <span className="mono-furniture text-[var(--muted)]">
                    {item.index}
                  </span>
                  <span className="font-display-anton text-2xl text-[var(--ink)] group-hover:text-[var(--red)] transition-colors">
                    {item.title}
                  </span>
                  <span className="mono-furniture text-[var(--ink)]">
                    {item.discipline}
                  </span>
                  <span className="mono-furniture truncate text-[var(--muted)]">
                    {item.stack}
                  </span>
                  <span className="mono-furniture text-right text-[var(--red)]">
                    {item.statusMark}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(ArchiveLedgerBand);
