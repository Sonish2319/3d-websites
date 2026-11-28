"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { BRAND, TASTING_NOTES } from "@/lib/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Wine, Award, Sparkles, Droplets, Clock } from "lucide-react";

export function ProductShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bottleCardRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<"tasting" | "specs" | "pairing">("tasting");
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      // Subtle parallax on the bottle wrapper
      gsap.fromTo(
        ".showcase-bottle-wrapper",
        { yPercent: 12 },
        {
          yPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        }
      );

      // Mouse-reactive 3D tilt on fine pointer devices
      const bottle = bottleCardRef.current;
      if (!bottle || window.matchMedia("(pointer: coarse)").matches) return;

      const xTo = gsap.quickTo(bottle, "rotationY", { duration: 0.5, ease: "power2.out" });
      const yTo = gsap.quickTo(bottle, "rotationX", { duration: 0.5, ease: "power2.out" });

      const handlePointerMove = (e: PointerEvent) => {
        const rect = bottle.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
        const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
        xTo(x * 12);
        yTo(-y * 12);
      };

      const handlePointerLeave = () => {
        xTo(0);
        yTo(0);
      };

      bottle.addEventListener("pointermove", handlePointerMove);
      bottle.addEventListener("pointerleave", handlePointerLeave);

      return () => {
        bottle.removeEventListener("pointermove", handlePointerMove);
        bottle.removeEventListener("pointerleave", handlePointerLeave);
      };
    },
    { scope: containerRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="showcase"
      ref={containerRef}
      className="relative py-28 md:py-40 bg-gradient-to-b from-mustang-950 via-mustang-900 to-mustang-950 text-mustang-cream-100 overflow-hidden border-t border-mustang-gold/15"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-mustang-600/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-3">
            <Wine size={14} />
            <span>The Signature Vintage</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl text-mustang-cream-50 font-normal tracking-wide">
            MUSTANG RED WINE
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-mustang-cream-300 tracking-[0.25em] uppercase font-light">
            Nepal Himalaya · 2023 Reserve · {BRAND.volume} · {BRAND.alcohol}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Interactive 3D Bottle Showcase with Parallax */}
          <div className="lg:col-span-5 flex justify-center perspective-[1000px]">
            <div
              ref={bottleCardRef}
              className="showcase-bottle-wrapper relative w-full max-w-sm aspect-[1/2] flex items-center justify-center p-6 rounded-3xl bg-radial from-mustang-800/40 via-mustang-950/60 to-transparent border border-mustang-gold/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-sm cursor-grab active:cursor-grabbing"
              style={{ transformStyle: "preserve-3d" }}
              data-cursor-label="Tilt"
            >
              {/* Backlight Halo */}
              <div className="absolute inset-0 bg-radial from-mustang-gold/15 to-transparent blur-2xl rounded-full pointer-events-none" />

              {/* Isolated Product Bottle Cutout */}
              <div className="relative w-full h-[90%] drop-shadow-[0_25px_35px_rgba(0,0,0,0.9)]">
                <Image
                  src="/images/bottles/mustang-bottle-isolated.jpg"
                  alt="Mustang Nepal Himalaya Premium Red Wine Bottle"
                  fill
                  className="object-contain"
                  priority
                  sizes="(max-width: 768px) 80vw, 350px"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute top-8 right-6 bg-mustang-950/90 border border-mustang-gold/40 px-3 py-1.5 rounded-full shadow-lg backdrop-blur-md">
                <span className="text-[10px] tracking-widest uppercase text-mustang-gold font-medium">
                  Altitude 2,800m
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Tasting Notes, Specs & Pairing Tabs */}
          <div className="lg:col-span-7 flex flex-col">
            {/* Tab Navigation */}
            <div className="flex items-center gap-2 p-1.5 rounded-full bg-mustang-950 border border-mustang-gold/25 max-w-md mb-8">
              <button
                onClick={() => setActiveTab("tasting")}
                className={`flex-1 py-2 text-xs uppercase tracking-widest rounded-full transition-all duration-300 ${
                  activeTab === "tasting"
                    ? "bg-mustang-gold text-mustang-950 font-medium shadow-md"
                    : "text-mustang-cream-300 hover:text-mustang-cream-100"
                }`}
              >
                Tasting Notes
              </button>
              <button
                onClick={() => setActiveTab("specs")}
                className={`flex-1 py-2 text-xs uppercase tracking-widest rounded-full transition-all duration-300 ${
                  activeTab === "specs"
                    ? "bg-mustang-gold text-mustang-950 font-medium shadow-md"
                    : "text-mustang-cream-300 hover:text-mustang-cream-100"
                }`}
              >
                Viticulture
              </button>
              <button
                onClick={() => setActiveTab("pairing")}
                className={`flex-1 py-2 text-xs uppercase tracking-widest rounded-full transition-all duration-300 ${
                  activeTab === "pairing"
                    ? "bg-mustang-gold text-mustang-950 font-medium shadow-md"
                    : "text-mustang-cream-300 hover:text-mustang-cream-100"
                }`}
              >
                Pairings
              </button>
            </div>

            {/* Tab 1: Tasting Notes */}
            {activeTab === "tasting" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-mustang-stone-800 pb-5">
                  <span className="text-[11px] uppercase tracking-[0.25em] text-mustang-gold font-mono block mb-1">
                    Visual Character
                  </span>
                  <p className="font-serif text-lg text-mustang-cream-100">
                    {TASTING_NOTES.appearance}
                  </p>
                </div>

                <div className="border-b border-mustang-stone-800 pb-5">
                  <span className="text-[11px] uppercase tracking-[0.25em] text-mustang-gold font-mono block mb-1">
                    Bouquet & Aromatics
                  </span>
                  <p className="font-serif text-lg text-mustang-cream-100 leading-relaxed">
                    {TASTING_NOTES.aroma}
                  </p>
                </div>

                <div className="border-b border-mustang-stone-800 pb-5">
                  <span className="text-[11px] uppercase tracking-[0.25em] text-mustang-gold font-mono block mb-1">
                    Palate & Structure
                  </span>
                  <p className="font-serif text-lg text-mustang-cream-100 leading-relaxed">
                    {TASTING_NOTES.palate}
                  </p>
                </div>

                <div className="pb-2">
                  <span className="text-[11px] uppercase tracking-[0.25em] text-mustang-gold font-mono block mb-1">
                    Finish & Minerality
                  </span>
                  <p className="font-serif text-lg text-mustang-cream-100 leading-relaxed">
                    {TASTING_NOTES.finish}
                  </p>
                </div>
              </div>
            )}

            {/* Tab 2: Viticulture & Technical Specs */}
            {activeTab === "specs" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="grid grid-cols-2 gap-6 pb-6 border-b border-mustang-stone-800">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-mustang-cream-400">Elevation</span>
                    <p className="font-serif text-xl text-mustang-cream-100 mt-1">{TASTING_NOTES.elevation}</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-mustang-cream-400">Aging Vessel</span>
                    <p className="font-serif text-xl text-mustang-cream-100 mt-1">French Oak Barriques</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-mustang-cream-400">Fermentation</span>
                    <p className="font-serif text-xl text-mustang-cream-100 mt-1">Cold Temperature Controlled</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-mustang-cream-400">Alcohol By Volume</span>
                    <p className="font-serif text-xl text-mustang-cream-100 mt-1">{BRAND.alcohol}</p>
                  </div>
                </div>

                <p className="text-xs text-mustang-cream-300 leading-relaxed font-light">
                  Hand-tended by mountain families of Kagbeni and Marpha. Cold winter air acts as a natural cellar
                  refrigeration, prolonging the maturation period and yielding unmatched silkiness.
                </p>
              </div>
            )}

            {/* Tab 3: Gastronomic Pairings */}
            {activeTab === "pairing" && (
              <div className="space-y-6 animate-fadeIn">
                <p className="font-serif text-xl text-mustang-cream-100 leading-relaxed mb-4">
                  {TASTING_NOTES.pairing}
                </p>
                <p className="text-xs text-mustang-cream-300 leading-relaxed font-light">
                  The crisp natural acidity and focused mountain tannins pair exquisitely with savory, gamey,
                  and spice-scented mountain dishes. Serve cellar-cool at 16°C – 18°C (60°F – 64°F) in a large Bordeaux bowl.
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-4 pt-6 border-t border-mustang-stone-800">
              <Link
                href="/dealers"
                className="py-3 px-8 rounded-full bg-mustang-gold hover:bg-mustang-gold-light text-mustang-950 font-medium text-xs tracking-widest uppercase transition-all duration-300 shadow-xl"
                data-cursor-label="Inquire"
              >
                Inquire For Allocation
              </Link>
              <Link
                href="/wine"
                className="py-3 px-8 rounded-full border border-mustang-gold/40 hover:border-mustang-gold text-mustang-cream-100 hover:text-mustang-gold text-xs tracking-widest uppercase transition-all duration-300"
              >
                Explore Full Range
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
