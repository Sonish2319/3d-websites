"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [isPointerFine, setIsPointerFine] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fineQuery = window.matchMedia("(pointer: fine)");
    setIsPointerFine(fineQuery.matches);

    const handler = (e: MediaQueryListEvent) => setIsPointerFine(e.matches);
    fineQuery.addEventListener("change", handler);
    return () => fineQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (!isPointerFine || reducedMotion) return;
    const cursor = cursorRef.current;
    const label = labelRef.current;
    if (!cursor) return;

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.3, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.3, ease: "power3.out" });

    const handlePointerMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const handlePointerOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("[data-cursor-label], a, button");
      if (target) {
        const text = target.getAttribute("data-cursor-label") || "";
        if (label) label.textContent = text;
        gsap.to(cursor, {
          scale: text ? 2.5 : 1.6,
          backgroundColor: text ? "rgba(212, 175, 55, 0.15)" : "rgba(212, 175, 55, 0.25)",
          borderColor: "#D4AF37",
          duration: 0.25,
          ease: "power2.out",
        });
      } else {
        if (label) label.textContent = "";
        gsap.to(cursor, {
          scale: 1,
          backgroundColor: "transparent",
          borderColor: "rgba(212, 175, 55, 0.6)",
          duration: 0.25,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("mouseover", handlePointerOver);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseover", handlePointerOver);
    };
  }, [isPointerFine, reducedMotion]);

  if (!isPointerFine || reducedMotion) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[9999] flex items-center justify-center w-8 h-8 rounded-full border border-mustang-gold/60 backdrop-blur-[1px] transition-opacity duration-300"
      aria-hidden="true"
    >
      <div className="w-1.5 h-1.5 rounded-full bg-mustang-gold" />
      <span
        ref={labelRef}
        className="absolute text-[8px] font-sans tracking-widest text-mustang-gold uppercase pointer-events-none select-none text-center px-1"
      />
    </div>
  );
}
