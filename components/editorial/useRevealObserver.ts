"use client";

import { useEffect } from "react";

const SELECTOR = "[data-split-words], [data-rev]";

/**
 * Adds `is-in` to reveal atoms as they scroll into view.
 *
 * Elements present on load are picked up with one document scan. Elements
 * added later (archive filter changes, route content) are found by watching
 * the page's <main> only, and added nodes are processed once per frame
 * rather than on every individual mutation.
 */
export function useRevealObserver(triggerKey?: string) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      document.querySelectorAll(SELECTOR).forEach((el) => el.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    const observeIn = (root: ParentNode) => {
      if (root instanceof Element && root.matches(SELECTOR) && !root.classList.contains("is-in")) {
        observer.observe(root);
      }
      root.querySelectorAll(SELECTOR).forEach((el) => {
        if (!el.classList.contains("is-in")) observer.observe(el);
      });
    };

    observeIn(document);

    let pending: Element[] = [];
    let rafId = 0;
    const flush = () => {
      rafId = 0;
      const nodes = pending;
      pending = [];
      for (const node of nodes) {
        if (node.isConnected) observeIn(node);
      }
    };

    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node instanceof HTMLElement) pending.push(node);
        }
      }
      if (pending.length > 0 && !rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    });

    const roots = document.querySelectorAll("main");
    if (roots.length === 0) {
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    } else {
      roots.forEach((root) =>
        mutationObserver.observe(root, { childList: true, subtree: true })
      );
    }

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [triggerKey]);
}
