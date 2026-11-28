"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function WineGlassIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Glass bowl */}
      <path
        d="M7 2h10l-1.5 8c-.3 1.8-1.8 3-3.5 3h-0c-1.7 0-3.2-1.2-3.5-3L7 2z"
        fill="#D4AF37"
        fillOpacity="0.6"
        stroke="#D4AF37"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Wine level */}
      <path
        d="M8.2 6h7.6l-0.8 4c-.3 1.5-1.4 2.2-3 2.2s-2.7-.7-3-2.2L8.2 6z"
        fill="#8D2838"
        fillOpacity="0.85"
      />
      {/* Stem */}
      <line x1="12" y1="13" x2="12" y2="19" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round" />
      {/* Base */}
      <path
        d="M9 19.5c0 0 1.2-0.5 3-0.5s3 0.5 3 0.5"
        stroke="#D4AF37"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <ellipse cx="12" cy="20" rx="3.5" ry="1" fill="#D4AF37" fillOpacity="0.3" />
    </svg>
  );
}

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
      <WineGlassIcon />
      <span
        ref={labelRef}
        className="absolute text-[8px] font-sans tracking-widest text-mustang-gold uppercase pointer-events-none select-none text-center px-1"
      />
    </div>
  );
}
