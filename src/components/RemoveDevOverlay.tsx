"use client";

import { useEffect } from "react";

export default function RemoveDevOverlay() {
  useEffect(() => {
    // Only run in development
    if (process.env.NODE_ENV === "production") return;

    const selectors = [
      "#__next_dev_overlay",
      "#nextjs-dev-overlay",
      ".next-dev-overlay",
      "[data-nextjs-overlay]",
      '[id^="__next_dev_"]',
    ];

    const removeMatching = (root: ParentNode | null = document) => {
      if (!root) return;
      try {
        const els = root.querySelectorAll(selectors.join(","));
        els.forEach((el) => {
          if (el && el.parentNode) el.parentNode.removeChild(el);
        });
      } catch (e) {
        // ignore
      }
    };

    const removeByText = (root: ParentNode | null = document) => {
      if (!root) return;
      try {
        const candidates = Array.from(
          root.querySelectorAll("div,span,button,nav"),
        );
        const pattern = /Route|Turbopack|Route Info|Preferences|Preferences/i;
        candidates.forEach((el) => {
          const txt = (el.textContent || "").trim();
          if (!txt) return;
          if (pattern.test(txt)) {
            // remove the most relevant ancestor (up to 4 levels)
            let node: Element | null = el as Element;
            for (let i = 0; i < 4; i++) {
              if (!node) break;
              const parent: Element | null = node.parentElement;
              if (!parent) break;
              node = parent;
            }
            try {
              if (node && node.parentElement)
                node.parentElement.removeChild(node);
            } catch (e) {
              if (el && el.parentElement) el.parentElement.removeChild(el);
            }
          }
        });
      } catch (e) {
        // ignore
      }
    };

    // initial cleanup: both by known selectors and by overlay text
    removeMatching(document);
    removeByText(document);

    // observe for any new overlay nodes and remove them immediately
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.addedNodes && m.addedNodes.length) {
          m.addedNodes.forEach((node) => {
            if (!(node instanceof Element)) return;
            try {
              if (selectors.some((s) => node.matches(s))) {
                node.remove();
              } else {
                // also check children and by text
                removeMatching(node as ParentNode);
                removeByText(node as ParentNode);
              }
            } catch (e) {
              // node.matches may throw on some SVG nodes; ignore
              removeMatching(node as ParentNode);
              removeByText(node as ParentNode);
            }
          });
        }
      }
    });

    observer.observe(document.documentElement || document.body, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
