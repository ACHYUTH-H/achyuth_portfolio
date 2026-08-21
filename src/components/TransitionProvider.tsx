"use client";

import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import gsap from "gsap";
import { WORK_SCROLL_FLAG, prefersReducedMotion, scrollToWork } from "@/lib/motion";

type TransitionCtx = {
  navigate: (href: string) => void;
  goWork: (e?: React.MouseEvent) => void;
};

const TransitionContext = createContext<TransitionCtx | null>(null);

export function useTransitionNav() {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error("useTransitionNav must be used within TransitionProvider");
  return ctx;
}

export default function TransitionProvider({ children }: { children: React.ReactNode }) {
  const veilRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const prevPathname = useRef(pathname);

  const navigate = useCallback(
    (href: string) => {
      if (href === pathname) return;
      const veil = veilRef.current;
      if (!veil || prefersReducedMotion()) {
        router.push(href);
        return;
      }
      gsap.timeline()
        .to(veil, { opacity: 1, duration: 0.26, ease: "power2.in" })
        .add(() => router.push(href));
    },
    [pathname, router]
  );

  const goWork = useCallback(
    (e?: React.MouseEvent) => {
      if (e) e.preventDefault();
      if (pathname === "/") {
        scrollToWork();
        return;
      }
      try {
        sessionStorage.setItem(WORK_SCROLL_FLAG, "1");
      } catch {}
      navigate("/");
    },
    [pathname, navigate]
  );

  useEffect(() => {
    if (prevPathname.current === pathname) return;
    prevPathname.current = pathname;
    window.scrollTo(0, 0);
    const veil = veilRef.current;
    if (!veil) return;
    if (prefersReducedMotion()) {
      veil.style.opacity = "0";
      return;
    }
    gsap.to(veil, { opacity: 0, duration: 0.42, ease: "power2.out", delay: 0.04 });
  }, [pathname]);

  return (
    <TransitionContext.Provider value={{ navigate, goWork }}>
      <div
        ref={veilRef}
        style={{
          position: "fixed",
          inset: 0,
          background: "#050505",
          zIndex: 9990,
          pointerEvents: "none",
          opacity: 0,
        }}
      />
      {children}
    </TransitionContext.Provider>
  );
}
