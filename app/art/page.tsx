"use client";
import {
  motion,
  MotionValue,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import React, { useEffect, useMemo, useState } from "react";

import { reverseArray } from "@/lib/utils";

interface PhotographyAsset {
  url: string;
  title?: string;
}

interface GridSlot extends PhotographyAsset {
  id: string;
  col: number;
  index: number;
  row: number;
}

interface GridItemProps {
  data: GridSlot;
  mapX: MotionValue<number>;
  mapY: MotionValue<number>;
  winSize: { w: number; h: number };
  totalW: number;
  totalH: number;
  index: number;
}

const CELL_WIDTH = 380;
const CELL_HEIGHT = 475;
const GAP = 30;
const INITIAL_PADDING = 100;

const MY_PHOTOGRAPHY: PhotographyAsset[] = reverseArray([
  { url: "/pfp.png", title: "Portrait Study" },
  { url: "/apple-icon.png", title: "Emblem Mark" },
  { url: "/projects/anubhav.webp", title: "Anubhav Archive" },
  { url: "/projects/meet-bot.webp", title: "Meet-Bot Relay" },
  { url: "/projects/pixa.webp", title: "Pixa/UI Plate" },
  { url: "/projects/stashr.webp", title: "Stashr Index" },
  { url: "/work/bounce-daily.png", title: "Bounce Daily" },
  { url: "/work/breethr.png", title: "Breethr" },
  { url: "/work/cauldron.png", title: "Cauldron" },
  { url: "/work/kalyxa.png", title: "Kalyxa" },
  { url: "/work/karigar.png", title: "Karigar" },
  { url: "/work/litmus.png", title: "Litmus" },
  { url: "/work/opensight.png", title: "Opensight" },
  { url: "/work/pin-it.png", title: "Pin-It" },
]);

export default function InfiniteGrid() {
  const mapX = useMotionValue(INITIAL_PADDING);
  const mapY = useMotionValue(INITIAL_PADDING);

  const [winSize, setWinSize] = useState({ w: 0, h: 0 });

  const [isFullView, setIsFullView] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setWinSize({ w: window.innerWidth, h: window.innerHeight });
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const gridLayout = useMemo(() => {
    if (winSize.w === 0) return { slots: [], totalW: 0, totalH: 0 };

    const cols = Math.ceil(winSize.w / (CELL_WIDTH + GAP)) + 2;
    const rows = Math.ceil(winSize.h / (CELL_HEIGHT + GAP)) + 2;

    const finalCols = Math.max(cols, 6);
    const finalRows = Math.max(rows, 5);

    const totalW = finalCols * (CELL_WIDTH + GAP);
    const totalH = finalRows * (CELL_HEIGHT + GAP);

    const slots: GridSlot[] = Array.from({ length: finalCols * finalRows }).map(
      (_, i) => {
        const assetIndex = i % MY_PHOTOGRAPHY.length;
        return {
          id: `slot-${i}`,
          ...MY_PHOTOGRAPHY[assetIndex],
          index: MY_PHOTOGRAPHY.length - assetIndex,
          col: i % finalCols,
          row: Math.floor(i / finalCols),
        };
      }
    );

    return { slots, totalW, totalH };
  }, [winSize]);

  const springX = useSpring(mapX, { stiffness: 40, damping: 20, mass: 0.6 });
  const springY = useSpring(mapY, { stiffness: 40, damping: 20, mass: 0.6 });

  const handleWheel = (e: React.WheelEvent) => {
    mapX.set(mapX.get() - e.deltaX);
    mapY.set(mapY.get() - e.deltaY);
  };

  const handlePan = (_: PointerEvent, info: { delta: { x: number; y: number } }) => {
    mapX.set(mapX.get() + info.delta.x);
    mapY.set(mapY.get() + info.delta.y);
  };

  const viewport =
    "h-svh w-full overflow-hidden relative touch-none bg-[var(--cream)] pt-12";

  if (winSize.w === 0) return <div className={viewport} />;

  return (
    <div className="relative bg-[var(--cream)] text-[var(--ink)]">
      <div className="fixed inset-x-0 top-12 z-30 flex items-center justify-between gap-4 border-b-[1.5px] border-[var(--ink)] bg-[var(--paper)] px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="mono-furniture text-[var(--red)]">ART ARCHIVE</span>
          <span className="mono-furniture hidden text-[var(--muted)] sm:inline">
            DRAG OR SCROLL TO PAN CANVAS
          </span>
        </div>
        <button
          type="button"
          onClick={() => setIsFullView((prev) => !prev)}
          className="mono-furniture cursor-pointer border-[1.5px] border-[var(--ink)] bg-[var(--cream)] px-3 py-1 text-[var(--ink)] hover:border-[var(--red)] hover:text-[var(--red)] transition-colors"
        >
          {isFullView ? "MUTE VEIL" : "FULL CLARITY"}
        </button>
      </div>

      <div className={viewport} onWheel={handleWheel}>
        {!isFullView && (
          <div className="pointer-events-none fixed inset-0 z-[3] bg-[var(--loam)]/25" />
        )}

        <motion.div
          className="w-full h-full absolute inset-0"
          onPan={handlePan}
          style={{ cursor: "grab" }}
          whileTap={{ cursor: "grabbing" }}
        >
          {gridLayout.slots.map((slot) => (
            <GridItem
              key={slot.id}
              data={slot}
              mapX={springX}
              mapY={springY}
              winSize={winSize}
              totalW={gridLayout.totalW}
              totalH={gridLayout.totalH}
              index={slot.index}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function GridItem({
  data,
  mapX,
  mapY,
  winSize,
  index,
  totalW,
  totalH,
}: GridItemProps) {
  const baseX = data.col * (CELL_WIDTH + GAP);
  const baseY = data.row * (CELL_HEIGHT + GAP);

  const x = useTransform(mapX, (latest) => {
    let rawX = (baseX + latest + totalW * 1000) % totalW;
    if (rawX < -CELL_WIDTH) rawX += totalW;
    if (rawX > winSize.w + (CELL_WIDTH + GAP)) rawX -= totalW;
    return rawX;
  });

  const y = useTransform(mapY, (latest) => {
    let rawY = (baseY + latest + totalH * 1000) % totalH;
    if (rawY < -CELL_HEIGHT) rawY += totalH;
    if (rawY > winSize.h + (CELL_HEIGHT + GAP)) rawY -= totalH;
    return rawY;
  });

  const opacity = useTransform([x, y], ([latestX, latestY]) => {
    const buffer = 200;
    return (latestX as number) > -CELL_WIDTH - buffer &&
      (latestX as number) < winSize.w + buffer &&
      (latestY as number) > -CELL_HEIGHT - buffer &&
      (latestY as number) < winSize.h + buffer
      ? 1
      : 0;
  });

  return (
    <motion.div
      className="group absolute flex flex-col overflow-hidden border-[1.5px] border-[var(--ink)] bg-[var(--paper)] select-none will-change-transform"
      style={{ x, y, opacity, width: CELL_WIDTH, height: CELL_HEIGHT }}
    >
      <div className="relative flex-1 overflow-hidden border-b-[1.5px] border-[var(--ink)] bg-[var(--cream)]">
        <img
          src={data.url}
          className="h-full w-full object-cover pointer-events-none transition-transform duration-700 group-hover:scale-105"
          alt={data.title || "Editorial archive frame"}
          loading="lazy"
        />
      </div>
      <div className="flex items-center justify-between bg-[var(--paper)] px-3 py-2">
        <span className="mono-furniture text-[var(--red)]">
          INDX. {index.toString().padStart(4, "0")}
        </span>
        <span className="mono-furniture text-[var(--muted)]">PLATE</span>
      </div>
    </motion.div>
  );
}