"use client";

import { useEffect, useRef } from "react";
import Hero from "./Hero";
import WorkSection from "./WorkSection";
import ContactTeaser from "./ContactTeaser";
import { useScrollReveal } from "@/lib/useScrollReveal";
import { WORK_SCROLL_FLAG, scrollToWork } from "@/lib/motion";

export default function HomeMain() {
  const mainRef = useRef<HTMLElement>(null);
  useScrollReveal(mainRef);

  useEffect(() => {
    let flagged = false;
    try {
      flagged = sessionStorage.getItem(WORK_SCROLL_FLAG) === "1";
      if (flagged) sessionStorage.removeItem(WORK_SCROLL_FLAG);
    } catch {}
    if (flagged) {
      const t = setTimeout(scrollToWork, 240);
      return () => clearTimeout(t);
    }
  }, []);

  return (
    <main ref={mainRef}>
      <Hero />
      <WorkSection />
      <ContactTeaser />
    </main>
  );
}
