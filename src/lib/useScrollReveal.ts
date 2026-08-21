"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Fades/lifts every [data-reveal] descendant into place the first time it
 * enters the viewport. Runs once per mount (stable containerRef dependency),
 * so re-renders from unrelated state changes (e.g. toggling a project's
 * detail panel) don't re-trigger it — no "already revealed" marker needed,
 * which matters because React Strict Mode mounts effects twice in dev and
 * a marker set synchronously on the first pass would make the second pass
 * skip elements whose observer got disconnected before it could fire.
 */
export function useScrollReveal(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const reduced = prefersReducedMotion();
    const els = root.querySelectorAll<HTMLElement>("[data-reveal]");
    const observers: IntersectionObserver[] = [];

    els.forEach((el, i) => {
      if (reduced) return;
      gsap.set(el, { opacity: 0, y: 26 });
      const run = () =>
        gsap.to(el, { opacity: 1, y: 0, duration: 0.85, ease: "power3.out", delay: Math.min(i * 0.06, 0.3) });
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              run();
              io.disconnect();
            }
          });
        },
        { rootMargin: "0px 0px -12% 0px" }
      );
      io.observe(el);
      observers.push(io);
    });

    return () => observers.forEach((io) => io.disconnect());
  }, [containerRef]);
}
