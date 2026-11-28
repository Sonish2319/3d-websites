"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { CRAFT_STEPS } from "@/lib/constants";
import { Sparkles, Layers, ShieldCheck } from "lucide-react";

export function CraftingSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Progress line animation along the vertical track
      gsap.fromTo(
        ".craft-track-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            end: "bottom 80%",
            scrub: true,
          },
        }
      );

      // Staggered reveal for each step card
      gsap.utils.toArray<HTMLElement>(".craft-step-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              once: true,
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="craft"
      ref={containerRef}
      className="relative py-28 md:py-40 bg-mustang-950 text-mustang-cream-100 overflow-hidden border-t border-mustang-gold/15"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 md:mb-28">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-3">
            <Layers size={14} />
            <span>High-Altitude Vinification</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-mustang-cream-50 font-normal tracking-wide">
            Crafted In Mountain Silence
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-mustang-cream-300/80 max-w-xl mx-auto font-light leading-relaxed">
            In an environment where low atmospheric pressure and freezing temperatures challenge conventional winemaking,
            our patience transforms alpine extremes into rare refinement.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Golden Progress Track */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 -translate-x-1/2 w-[2px] bg-mustang-stone-800">
            <div className="craft-track-fill w-full h-full bg-gradient-to-b from-mustang-gold via-mustang-gold-light to-mustang-600 origin-top transform" />
          </div>

          <div className="space-y-16 md:space-y-24">
            {CRAFT_STEPS.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={step.step}
                  className={`craft-step-card relative flex flex-col md:flex-row items-center gap-8 md:gap-16 ${
                    isEven ? "md:flex-row-reverse text-left md:text-left" : "text-left"
                  }`}
                >
                  {/* Step Card Content */}
                  <div className="flex-1 bg-mustang-900/80 border border-mustang-gold/25 p-8 sm:p-10 rounded-2xl shadow-xl backdrop-blur-sm relative group hover:border-mustang-gold/60 transition-colors duration-500">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-serif text-3xl font-light text-mustang-gold/80">
                        {step.step}
                      </span>
                      <span className="text-[10px] tracking-widest uppercase px-3 py-1 rounded-full bg-mustang-gold/10 text-mustang-gold border border-mustang-gold/30">
                        {step.stat}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl text-mustang-cream-50 font-medium mb-3 group-hover:text-mustang-gold transition-colors">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-mustang-cream-300/80 leading-relaxed font-light">
                      {step.description}
                    </p>
                  </div>

                  {/* Center Node Indicator for Desktop */}
                  <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-mustang-950 border-2 border-mustang-gold z-10 shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                    <div className="w-3 h-3 rounded-full bg-mustang-gold animate-pulse" />
                  </div>

                  {/* Empty Spacer Column for Symmetry */}
                  <div className="hidden md:block flex-1" />
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-20 text-center">
          <Link
            href="/craft"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-mustang-gold hover:text-mustang-cream-50 transition-colors group"
            data-cursor-label="Explore"
          >
            <span>Learn More About Our Vinification Philosophy</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
