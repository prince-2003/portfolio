"use client";

import { useEffect } from "react";

export function useRevealObserver(triggerKey?: string) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const selector = "[data-split-words], [data-rev]";

    if (reduced) {
      document.querySelectorAll(selector).forEach((el) => {
        el.classList.add("is-in");
      });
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

    const observeTargets = (root: ParentNode = document) => {
      root.querySelectorAll(selector).forEach((el) => {
        if (!el.classList.contains("is-in")) {
          observer.observe(el);
        }
      });
    };

    observeTargets();

    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node instanceof HTMLElement) {
            if (node.matches(selector) && !node.classList.contains("is-in")) {
              observer.observe(node);
            }
            observeTargets(node);
          }
        }
      }
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [triggerKey]);
}
