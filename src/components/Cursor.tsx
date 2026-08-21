"use client";

import { useEffect, useRef } from "react";
import { hasFinePointer } from "@/lib/motion";

type CursorStateName = "default" | "link" | "cta" | "view" | "open";

const STATE_MAP: Record<CursorStateName, { size: number; fill: 0 | 1; text: string }> = {
  default: { size: 40, fill: 0, text: "" },
  link: { size: 62, fill: 0, text: "" },
  cta: { size: 74, fill: 0, text: "" },
  view: { size: 96, fill: 1, text: "view" },
  open: { size: 88, fill: 1, text: "open" },
};

/**
 * Physical custom cursor: a lagging ring + a tight dot, with inertia,
 * magnetic pull toward [data-magnetic] targets, and fill/label states
 * driven by [data-cursor] targets anywhere in the document.
 */
export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!hasFinePointer()) return;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!ring || !dot) return;

    ring.style.display = "flex";
    dot.style.display = "block";

    const p = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      tx: window.innerWidth / 2,
      ty: window.innerHeight / 2,
      rx: window.innerWidth / 2,
      ry: window.innerHeight / 2,
    };
    const target = { size: 40, fill: 0 as 0 | 1, text: "" };
    let currentState: CursorStateName = "default";
    let magnet: Element | null = null;
    let ringSize = 40;
    let raf = 0;

    const applyState = (name: string) => {
      const s = STATE_MAP[(name as CursorStateName)] || STATE_MAP.default;
      currentState = (name as CursorStateName) in STATE_MAP ? (name as CursorStateName) : "default";
      target.size = s.size;
      target.fill = s.fill;
      target.text = s.text;
      if (label && s.text) label.textContent = s.text;
    };

    const onMove = (e: PointerEvent) => {
      p.tx = e.clientX;
      p.ty = e.clientY;
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        p.tx += (cx - e.clientX) * 0.32;
        p.ty += (cy - e.clientY) * 0.32;
      }
    };
    const onDown = () => {
      target.size = Math.max(22, target.size * 0.7);
    };
    const onUp = () => applyState(currentState);
    const onOver = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const cursorEl = t?.closest?.("[data-cursor]");
      if (cursorEl) applyState(cursorEl.getAttribute("data-cursor") || "default");
      const magneticEl = t?.closest?.("[data-magnetic]");
      if (magneticEl) magnet = magneticEl;
    };
    const onOut = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (t?.closest?.("[data-cursor]")) applyState("default");
      const related = e.relatedTarget as Element | null;
      if (!related?.closest?.("[data-magnetic]")) magnet = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const tick = () => {
      p.x = lerp(p.x, p.tx, 0.34);
      p.y = lerp(p.y, p.ty, 0.34);
      p.rx = lerp(p.rx, p.tx, 0.19);
      p.ry = lerp(p.ry, p.ty, 0.19);
      dot.style.transform = `translate3d(${p.x}px,${p.y}px,0)`;
      ringSize = lerp(ringSize, target.size, 0.16);
      ring.style.width = `${ringSize}px`;
      ring.style.height = `${ringSize}px`;
      ring.style.margin = `${-ringSize / 2}px 0 0 ${-ringSize / 2}px`;
      ring.style.transform = `translate3d(${p.rx}px,${p.ry}px,0)`;
      ring.style.background = target.fill ? "rgba(232,228,220,0.95)" : "transparent";
      ring.style.borderColor = target.fill ? "rgba(232,228,220,0.95)" : "rgba(232,228,220,0.45)";
      dot.style.opacity = target.fill ? "0" : "1";
      if (label) label.style.opacity = target.fill && target.text ? "1" : "0";
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 40,
          height: 40,
          margin: "-20px 0 0 -20px",
          border: "1px solid rgba(232,228,220,0.45)",
          borderRadius: 999,
          pointerEvents: "none",
          zIndex: 9999,
          display: "none",
          alignItems: "center",
          justifyContent: "center",
          willChange: "transform",
        }}
      >
        <span
          ref={labelRef}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#050505",
            opacity: 0,
            whiteSpace: "nowrap",
          }}
        />
      </div>
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 5,
          height: 5,
          margin: "-2.5px 0 0 -2.5px",
          background: "#e8e4dc",
          borderRadius: 999,
          pointerEvents: "none",
          zIndex: 10000,
          display: "none",
          willChange: "transform",
        }}
      />
    </>
  );
}
