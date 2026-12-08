"use client";

import { useCallback, useEffect, useRef } from "react";

const KEY = "portfolioLayer";

function currentLayer(): number {
  const layer = window.history.state?.[KEY];
  return typeof layer === "number" ? layer : 0;
}

/**
 * Lets the browser/phone back button close an overlay instead of leaving the
 * site. While `active`, the overlay owns one history entry at the same URL:
 * Back pops it and calls `onClose`; closing any other way (button, Esc)
 * removes the entry again so Back keeps working normally afterwards.
 * Overlays stack: each one remembers its depth, so Back closes only the top.
 *
 * Returns `closeThen(fn)`: closes the overlay and runs `fn` once its history
 * entry is gone. Use it when closing leads straight into a navigation (a menu
 * link), so the navigation doesn't land on top of the overlay's entry.
 */
export function useCloseOnBack(active: boolean, onClose: () => void) {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  // Depth of the entry this overlay pushed; 0 while it has none.
  const depthRef = useRef(0);

  useEffect(() => {
    if (!active) return;

    let poppedByBack = false;
    let prevRestoration: ScrollRestoration = "auto";
    const restoreScrollRestoration = () => {
      window.history.scrollRestoration = prevRestoration;
    };

    const onPopState = () => {
      if (depthRef.current && currentLayer() < depthRef.current) {
        poppedByBack = true;
        onCloseRef.current();
      }
    };

    // Deferred so a StrictMode mount/unmount/mount pushes only one entry.
    const pushTimer = window.setTimeout(() => {
      const depth = currentLayer() + 1;
      // Leave the page exactly where it is when Back pops our entry; "auto"
      // would jump to the position saved when the overlay opened.
      prevRestoration = window.history.scrollRestoration;
      window.history.scrollRestoration = "manual";
      // Next.js copies its router state into this entry, so its own popstate
      // handler treats Back as a same-URL traversal (no reload, no scroll).
      window.history.pushState({ [KEY]: depth }, "");
      depthRef.current = depth;
      window.addEventListener("popstate", onPopState);
    }, 0);

    return () => {
      window.clearTimeout(pushTimer);
      window.removeEventListener("popstate", onPopState);
      const depth = depthRef.current;
      depthRef.current = 0;
      if (!depth) return;
      // Closed by the UI rather than Back: drop the entry we added, and only
      // hand scroll restoration back once that traversal has happened.
      if (!poppedByBack && currentLayer() === depth) {
        window.addEventListener("popstate", restoreScrollRestoration, {
          once: true,
        });
        window.history.back();
      } else {
        restoreScrollRestoration();
      }
    };
  }, [active]);

  return useCallback((then: () => void) => {
    const depth = depthRef.current;
    if (depth && currentLayer() === depth) {
      // Back pops our entry; the popstate handler above closes the overlay.
      window.addEventListener("popstate", () => then(), { once: true });
      window.history.back();
    } else {
      onCloseRef.current();
      then();
    }
  }, []);
}
