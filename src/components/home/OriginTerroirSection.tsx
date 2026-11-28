"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { BRAND, TERROIR_STATS } from "@/lib/constants";
import { Compass, Mountain, Wind, SunMedium } from "lucide-react";

export function OriginTerroirSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Image clip-path reveal
      gsap.fromTo(
        ".terroir-image-reveal",
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".terroir-image-reveal",
            start: "top 80%",
            once: true,
          },
        }
      );

      // Subtle parallax on the terroir card
      gsap.to(".terroir-parallax-card", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      // Stagger stats reveal
      gsap.fromTo(
        ".terroir-stat-item",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".terroir-stats-grid",
            start: "top 85%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="terroir"
      ref={sectionRef}
      className="relative py-28 md:py-40 bg-mustang-950 text-mustang-cream-100 overflow-hidden border-t border-mustang-gold/15"
    >
      {/* Topographic line backdrop */}
      <div className="absolute inset-0 bg-topo-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Narrative & Philosophy */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-4">
              <Compass size={14} />
              <span>Trans-Himalayan Terroir</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl text-mustang-cream-50 font-normal tracking-wide leading-tight mb-6">
              Where Ancient Mountains Shape Every Drop
            </h2>

            <p className="text-sm sm:text-base text-mustang-cream-200/80 leading-relaxed font-light mb-6">
              Nestled at 2,800 meters in Nepal’s Mustang district, our high-altitude vineyards thrive
              in the arid rain shadow of the Annapurna and Dhaulagiri ranges. Here, the ferocious southern
              monsoons are barred by colossal peaks, creating an arid desert-like mountain basin.
            </p>

            <p className="text-sm sm:text-base text-mustang-cream-200/80 leading-relaxed font-light mb-10">
              The high ultraviolet radiation thickens the grape skins, infusing them with rich anthocyanins
              and complex mountain tannins. Meltwater originating from eternal glaciers slowly filters through
              ancient limestone and slate, irrigating each vine with mineral purity.
            </p>

            {/* Terroir Stats Grid */}
            <div className="terroir-stats-grid grid grid-cols-2 gap-6 pt-6 border-t border-mustang-stone-800">
              {TERROIR_STATS.map((stat, idx) => (
                <div key={idx} className="terroir-stat-item flex flex-col">
                  <span className="font-serif text-2xl sm:text-3xl text-mustang-gold font-light">
                    {stat.value}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-mustang-cream-100 mt-1">
                    {stat.label}
                  </span>
                  <span className="text-[11px] text-mustang-cream-400 mt-0.5 leading-snug">
                    {stat.detail}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Link
                href="/story"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-mustang-gold hover:text-mustang-cream-50 transition-colors group"
                data-cursor-label="Read"
              >
                <span>Read Full Origin Story</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Imagery with Prayer Flags & Stupa */}
          <div className="lg:col-span-6 relative">
            <div className="terroir-parallax-card relative rounded-2xl overflow-hidden border border-mustang-gold/25 shadow-2xl bg-mustang-900">
              <div className="terroir-image-reveal aspect-[4/5] relative w-full overflow-hidden">
                <Image
                  src="/images/hero/mustang-lifestyle.jpg"
                  alt="Mustang Nepal Himalaya Wine with Himalayan stupa and snow peaks"
                  fill
                  className="object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mustang-950/80 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Caption Overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-mustang-950/80 backdrop-blur-md border border-mustang-gold/20">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-base text-mustang-cream-100">
                    Kagbeni & Marpha Valleys
                  </span>
                  <span className="text-[10px] tracking-widest uppercase text-mustang-gold">
                    Altitude 2,800m
                  </span>
                </div>
                <p className="text-[11px] text-mustang-cream-300/70 mt-1 font-light">
                  Snowmelt from Nilgiri and ancient Buddhist chortens overlook the terraced vineyards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
