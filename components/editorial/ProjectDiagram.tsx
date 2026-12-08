"use client";

import { palette } from "@/config/theme";
import { track } from "@/lib/analytics";
import type { ProjectDiagram as ProjectDiagramData } from "@/types";
import type { MermaidConfig } from "mermaid";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { useCloseOnBack } from "./useCloseOnBack";

/* ------------------------------------------------------------------ */
/* Palette                                                             */
/* ------------------------------------------------------------------ */

/** Blends `fg` over `bg` (both #rrggbb) at `amount` (0..1), as #rrggbb. */
function mix(fg: string, bg: string, amount: number): string {
  const a = Number.parseInt(fg.slice(1), 16);
  const b = Number.parseInt(bg.slice(1), 16);
  const channel = (shift: number) => {
    const x = (a >> shift) & 255;
    const y = (b >> shift) & 255;
    return Math.round(x * amount + y * (1 - amount));
  };
  const value = (channel(16) << 16) | (channel(8) << 8) | channel(0);
  return `#${value.toString(16).padStart(6, "0")}`;
}

// Mermaid derives colours with khroma, so every value is a solid hex: the
// translucent CSS tokens (--hairline, --muted) are pre-blended onto paper.
const tone = {
  paper: palette.paper,
  ink: palette.ink,
  red: palette.red,
  deepRed: palette.deepRed,
  tint: mix(palette.cream, palette.paper, 0.32),
  store: mix(palette.cream, palette.paper, 0.7),
  hairline: mix(palette.ink, palette.paper, 0.2),
  line: mix(palette.ink, palette.paper, 0.78),
  muted: mix(palette.ink, palette.paper, 0.56),
};

/**
 * The diagram conventions. Authors only reference these (`class A,B key` or
 * `A:::key`); any classDef in the source is dropped so every diagram shares
 * one look.
 * - key:   the critical path. Red hairline border, deep-red label.
 * - store: databases, caches, queues (usually cylinders, `[(...)]`).
 * - ext:   third-party services. Dashed, muted.
 * Critical-path edges are drawn with `==>`, or `A e1@--> B` + `class e1 key`.
 */
const CLASS_DEFS = [
  `classDef store fill:${tone.store},stroke:${tone.ink},color:${tone.ink}`,
  `classDef ext fill:${tone.paper},stroke:${tone.muted},stroke-dasharray:4 3,color:${tone.muted}`,
  `classDef key stroke:${tone.red},stroke-width:1.5px,color:${tone.deepRed}`,
].join("\n");

function mermaidConfig(fontFamily: string): MermaidConfig {
  return {
    startOnLoad: false,
    securityLevel: "strict",
    suppressErrorRendering: true,
    theme: "base",
    look: "classic",
    // ELK keeps clusters compact and routes edges orthogonally; dagre
    // sprawls badly once edges cross between subgraphs.
    layout: "elk",
    elk: { nodePlacementStrategy: "BRANDES_KOEPF", mergeEdges: false },
    fontFamily,
    htmlLabels: true,
    flowchart: {
      htmlLabels: true,
      curve: "linear",
      useMaxWidth: false,
      padding: 10,
      nodeSpacing: 26,
      rankSpacing: 42,
      diagramPadding: 12,
      wrappingWidth: 220,
    },
    themeVariables: {
      fontFamily,
      fontSize: "11px",
      background: tone.paper,
      primaryColor: tone.paper,
      primaryTextColor: tone.ink,
      primaryBorderColor: tone.ink,
      secondaryColor: tone.tint,
      tertiaryColor: tone.paper,
      mainBkg: tone.paper,
      nodeBorder: tone.ink,
      nodeTextColor: tone.ink,
      textColor: tone.ink,
      lineColor: tone.line,
      clusterBkg: tone.tint,
      clusterBorder: tone.hairline,
      titleColor: tone.muted,
      edgeLabelBackground: tone.paper,
    },
    // Scoped to the diagram's own id by Mermaid. It is in place while labels
    // are measured, so the letter-spacing here is part of the layout.
    themeCSS: `
      .node rect, .node polygon, .node circle, .node ellipse, .node path { stroke-width: 1px; }
      .node.key rect, .node.key polygon, .node.key path { stroke-width: 1.5px; }
      .nodeLabel, .nodeLabel p { line-height: 1.4; }
      .cluster rect { stroke-width: 1px; }
      .cluster-label .nodeLabel, .cluster-label p, .cluster-label span {
        color: ${tone.muted};
        font-size: 9px;
        letter-spacing: 0.16em;
        text-transform: uppercase;
      }
      .edgeLabel, .edgeLabel p, .edgeLabel span {
        color: ${tone.muted};
        font-size: 9.5px;
        background-color: ${tone.paper};
      }
      .labelBkg { background-color: ${tone.paper}; }
      .flowchart-link { stroke-width: 1px; }
      .edge-thickness-thick { stroke: ${tone.red} !important; stroke-width: 1.5px !important; }
      .edge-pattern-dotted { stroke-dasharray: 3 3; }
      .marker { fill: ${tone.line}; stroke: ${tone.line}; }
    `,
  };
}

/* ------------------------------------------------------------------ */
/* Rendering                                                           */
/* ------------------------------------------------------------------ */

const MOBILE_QUERY = "(max-width: 767px)";

/** Drops author classDefs and init directives, applies the house classes,
 *  and optionally turns a left-to-right chart top-to-bottom. */
function prepareSource(source: string, vertical: boolean): string {
  let body = source
    .replace(/%%\{[\s\S]*?\}%%/g, "")
    .split("\n")
    .filter((line) => !/^\s*classDef\s/.test(line))
    .join("\n");
  if (vertical) {
    body = body.replace(/^(\s*(?:flowchart|graph)\s+)(?:LR|RL)\b/m, "$1TB");
  }
  return `${body.trimEnd()}\n${CLASS_DEFS}\n`;
}

interface RenderedDiagram {
  svg: string;
  width: number;
  height: number;
}

/**
 * Makes the SVG fluid (its width is set by the wrapper) and gives red
 * critical-path (`==>`) edges red arrowheads; Mermaid only recolours markers
 * for edges with an explicit stroke style.
 */
function finishSvg(markup: string): RenderedDiagram {
  const template = document.createElement("template");
  template.innerHTML = markup;
  const svg = template.content.querySelector("svg");
  if (!svg) throw new Error("Mermaid returned no SVG");

  const [, , width = 0, height = 0] = (svg.getAttribute("viewBox") ?? "")
    .split(/[\s,]+/)
    .map(Number);

  svg.removeAttribute("height");
  svg.setAttribute("width", "100%");
  svg.style.removeProperty("max-width");
  svg.style.display = "block";
  svg.style.height = "auto";

  const recoloured = new Map<string, string>();
  svg.querySelectorAll("path.edge-thickness-thick").forEach((path) => {
    for (const attr of ["marker-end", "marker-start"]) {
      const ref = path.getAttribute(attr)?.match(/#([^)"']+)/)?.[1];
      if (!ref) continue;
      let redId = recoloured.get(ref);
      if (!redId) {
        const marker = svg.querySelector(`marker[id="${CSS.escape(ref)}"]`);
        if (!marker) continue;
        const clone = marker.cloneNode(true) as Element;
        redId = `${ref}-key`;
        clone.setAttribute("id", redId);
        for (const el of [clone, ...clone.querySelectorAll("*")]) {
          el.setAttribute(
            "style",
            `${el.getAttribute("style") ?? ""};fill:${tone.red};stroke:${tone.red}`,
          );
        }
        marker.after(clone);
        recoloured.set(ref, redId);
      }
      path.setAttribute(attr, `url(#${redId})`);
    }
  });

  return { svg: svg.outerHTML, width, height };
}

type Rendered = RenderedDiagram & { id: string };

let renderSeq = 0;
let elkRegistered = false;
// One render per source and direction, shared by the inline view and the
// full-screen view (and by reopening the drawer).
const renderCache = new Map<string, Promise<Rendered>>();

function renderDiagram(source: string, vertical: boolean): Promise<Rendered> {
  const key = `${vertical ? "TB" : "LR"}\n${source}`;
  let pending = renderCache.get(key);
  if (!pending) {
    pending = drawDiagram(source, vertical);
    // A failure is not cached, so a later open can retry.
    pending.catch((error: unknown) => {
      renderCache.delete(key);
      if (process.env.NODE_ENV !== "production") {
        console.error("[ProjectDiagram] Mermaid could not render:", error);
      }
    });
    renderCache.set(key, pending);
  }
  return pending;
}

async function drawDiagram(
  source: string,
  vertical: boolean,
): Promise<Rendered> {
  const [{ default: mermaid }, { default: elkLayouts }] = await Promise.all([
    import("mermaid"),
    import("@mermaid-js/layout-elk"),
  ]);
  if (!elkRegistered) {
    mermaid.registerLayoutLoaders(elkLayouts);
    elkRegistered = true;
  }

  const mono = getComputedStyle(document.body)
    .getPropertyValue("--font-martian-mono")
    .trim();
  const fontFamily = `${mono ? `${mono}, ` : ""}ui-monospace, monospace`;
  // Labels are measured during layout, so the webfont must be ready first.
  await document.fonts?.load(`11px ${fontFamily}`).catch(() => undefined);

  // The suffix keeps one id from being a prefix of another, so the
  // full-screen copy can rename ids with a plain string replace.
  const id = `archdiag${++renderSeq}x`;
  mermaid.initialize(mermaidConfig(fontFamily));
  try {
    const { svg } = await mermaid.render(id, prepareSource(source, vertical));
    return { ...finishSvg(svg), id };
  } finally {
    // Mermaid can leave its scratch nodes behind when parsing fails.
    document.getElementById(id)?.remove();
    document.getElementById(`d${id}`)?.remove();
  }
}

function subscribeMobile(onChange: () => void) {
  const query = window.matchMedia(MOBILE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const useIsMobile = () =>
  useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );

/** Size of `ref`'s content box, tracked with a ResizeObserver. */
function useContentSize<T extends HTMLElement>(ref: React.RefObject<T | null>) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = Math.floor(entry.contentRect.width);
      const height = Math.floor(entry.contentRect.height);
      setSize((prev) =>
        prev.width === width && prev.height === height ? prev : { width, height },
      );
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return size;
}

type RenderState =
  | { key: string; status: "ready"; diagram: Rendered }
  | { key: string; status: "error" };

/** Renders `source` (lazily loading Mermaid) and tracks the result. */
function useRenderedDiagram(source: string, vertical: boolean) {
  const key = `${vertical ? "TB" : "LR"}\n${source}`;
  const [state, setState] = useState<RenderState | null>(null);

  useEffect(() => {
    let cancelled = false;
    renderDiagram(source, vertical).then(
      (diagram) => {
        if (!cancelled) setState({ key, status: "ready", diagram });
      },
      () => {
        if (!cancelled) setState({ key, status: "error" });
      },
    );
    return () => {
      cancelled = true;
    };
  }, [key, source, vertical]);

  const current = state?.key === key ? state : null;
  return {
    diagram: current?.status === "ready" ? current.diagram : null,
    failed: current?.status === "error",
  };
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

/**
 * The drawer is a narrow column on every screen size, so the inline copy is
 * always drawn top-to-bottom and scaled to fit as an overview. EXPAND opens
 * the full-screen view, which keeps the authored left-to-right layout on
 * wide screens and goes top-to-bottom on phones.
 */
export default function ProjectDiagram({
  diagram: { source, caption },
  title,
}: {
  diagram: ProjectDiagramData;
  title: string;
}) {
  const { diagram, failed } = useRenderedDiagram(source, true);
  const [expanded, setExpanded] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const expandRef = useRef<HTMLButtonElement | null>(null);
  const { width: frameWidth } = useContentSize(frameRef);

  const openExpanded = () => {
    setExpanded(true);
    track("diagram_expanded", { project: title });
  };

  const closeExpanded = useCallback(() => {
    setExpanded(false);
    expandRef.current?.focus();
  }, []);

  const displayWidth =
    diagram && frameWidth > 0 ? Math.min(diagram.width, frameWidth) : 0;

  // Starts the full-screen render on intent, so EXPAND opens without a wait.
  const warmExpanded = () => {
    if (!diagram) return;
    const vertical = window.matchMedia(MOBILE_QUERY).matches;
    renderDiagram(source, vertical).catch(() => undefined);
  };

  return (
    <section className="border-t border-[var(--hairline)] pt-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="mono-furniture text-[var(--muted)]">ARCHITECTURE</h3>
        {diagram && (
          <button
            ref={expandRef}
            type="button"
            onClick={openExpanded}
            onPointerEnter={warmExpanded}
            onFocus={warmExpanded}
            aria-haspopup="dialog"
            className="mono-furniture cursor-pointer text-[var(--ink)] transition-colors hover:text-[var(--red)]"
          >
            EXPAND ↗
          </button>
        )}
      </div>

      {failed ? (
        <p className="mono-furniture text-[var(--muted)]">DIAGRAM UNAVAILABLE</p>
      ) : (
        <div
          ref={frameRef}
          role="img"
          aria-label={caption}
          onClick={diagram ? openExpanded : undefined}
          onPointerEnter={warmExpanded}
          className={`overflow-x-auto overscroll-x-contain border border-[var(--hairline)] bg-[var(--paper)] p-3 ${diagram ? "cursor-zoom-in" : ""}`}
        >
          {diagram && displayWidth > 0 ? (
            <div
              className="mx-auto"
              style={{ width: displayWidth }}
              dangerouslySetInnerHTML={{ __html: diagram.svg }}
            />
          ) : (
            <div className="mono-furniture flex h-56 items-center justify-center text-[var(--muted)]">
              DRAWING DIAGRAM…
            </div>
          )}
        </div>
      )}

      <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
        {caption}
      </p>

      {expanded && diagram && (
        <DiagramOverlay
          source={source}
          caption={caption}
          title={title}
          onClose={closeExpanded}
        />
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Full-screen view                                                    */
/* ------------------------------------------------------------------ */

// Opens at a readable scale (11px labels at >= ~8px), or at natural size
// when the whole diagram fits anyway. The % button fits it to the screen.
const READABLE_ZOOM = 0.75;
const ZOOM_MIN = 0.15;
const ZOOM_MAX = 3;
const ZOOM_STEP = 1.25;

function DiagramOverlay({
  source,
  caption,
  title,
  onClose,
}: {
  source: string;
  caption: string;
  title: string;
  onClose: () => void;
}) {
  const vertical = useIsMobile();
  const { diagram, failed } = useRenderedDiagram(source, vertical);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const viewport = useContentSize(viewportRef);
  // null = the opening scale for the current direction.
  const [zoom, setZoom] = useState<{ key: string; value: number } | null>(null);

  // Back closes this view first, then the drawer underneath.
  useCloseOnBack(true, onClose);

  useEffect(() => {
    closeRef.current?.focus();
    // Capture phase on window runs before the drawer's own Esc handler, so
    // Esc closes only this view.
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [onClose]);

  // Mouse drag pans; touch keeps native scrolling and pinch-zoom.
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(
    null,
  );
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = e.currentTarget;
    drag.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop };
    el.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    if (!start) return;
    e.currentTarget.scrollLeft = start.left - (e.clientX - start.x);
    e.currentTarget.scrollTop = start.top - (e.clientY - start.y);
  };
  const endDrag = () => {
    drag.current = null;
  };

  let fit = 1;
  if (diagram && viewport.width > 0 && viewport.height > 0) {
    fit = Math.min(
      1,
      viewport.width / diagram.width,
      viewport.height / diagram.height,
    );
  }
  const directionKey = vertical ? "TB" : "LR";
  const scale =
    zoom?.key === directionKey
      ? zoom.value
      : Math.min(1, Math.max(fit, READABLE_ZOOM));
  const setScale = (value: number) =>
    setZoom({
      key: directionKey,
      value: Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(value * 100) / 100)),
    });

  // The inline copy stays mounted, so this copy gets its own ids (markers
  // and the scoped <style> resolve by id).
  const svg = diagram?.svg.replaceAll(diagram.id, `${diagram.id}full`);

  const control =
    "mono-furniture flex h-8 min-w-8 cursor-pointer items-center justify-center border-[1.5px] border-[var(--ink)] px-2 text-[var(--ink)] transition-colors hover:border-[var(--red)] hover:text-[var(--red)] disabled:cursor-default disabled:opacity-35 disabled:hover:border-[var(--ink)] disabled:hover:text-[var(--ink)]";

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-[var(--paper)] text-[var(--ink)]"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} architecture diagram`}
    >
      <div className="flex items-center justify-between gap-3 border-b-[1.5px] border-[var(--ink)] px-gutter py-3">
        <p className="mono-furniture min-w-0 truncate text-[var(--muted)]">
          <span className="text-[var(--red)]">ARCHITECTURE</span>
          <span className="hidden sm:inline">{` // ${title}`}</span>
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setScale(scale / ZOOM_STEP)}
            disabled={!diagram || scale <= ZOOM_MIN}
            aria-label="Zoom out"
            className={control}
          >
            −
          </button>
          <button
            type="button"
            onClick={() => setScale(fit)}
            disabled={!diagram}
            aria-label={`Zoom ${Math.round(scale * 100)}%. Fit to screen`}
            title="Fit to screen"
            className={`${control} w-14`}
          >
            {Math.round(scale * 100)}%
          </button>
          <button
            type="button"
            onClick={() => setScale(scale * ZOOM_STEP)}
            disabled={!diagram || scale >= ZOOM_MAX}
            aria-label="Zoom in"
            className={control}
          >
            +
          </button>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className={`${control} ml-1 px-3`}
          >
            CLOSE<span className="hidden sm:inline">&nbsp;[ESC]</span>
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="flex flex-1 cursor-grab overflow-auto overscroll-contain p-gutter active:cursor-grabbing"
      >
        {diagram && svg ? (
          <div
            role="img"
            aria-label={caption}
            className="m-auto shrink-0 select-none"
            style={{ width: diagram.width * scale }}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <p className="mono-furniture m-auto text-[var(--muted)]">
            {failed ? "DIAGRAM UNAVAILABLE" : "DRAWING DIAGRAM…"}
          </p>
        )}
      </div>

      <p className="hidden border-t border-[var(--hairline)] px-gutter py-3 text-sm leading-relaxed text-[var(--muted)] md:block">
        {caption}
      </p>
    </div>,
    document.body,
  );
}
