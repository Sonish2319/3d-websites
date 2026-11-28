"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Camera, ArrowRight } from "lucide-react";

const MOMENTS = [
  {
    title: "The Snowmelt Spring",
    location: "Nilgiri Glacial Basin · 3,200m",
    caption: "Centuries-old meltwater filtering through untouched Himalayan slate.",
    image: "/images/hero/mustang-lifestyle.jpg",
  },
  {
    title: "Terraced High Harvest",
    location: "Kagbeni Slopes · 2,800m",
    caption: "Hand-picked grape clusters kissed by intense high-altitude ultraviolet rays.",
    image: "/images/hero/poster.webp",
  },
  {
    title: "French Oak in Mountain Stone",
    location: "Marpha Underground Cellars",
    caption: "Stable alpine humidity and tranquil cold preserve aromatic elegance.",
    image: "/images/hero/mustang-lifestyle.jpg",
  },
  {
    title: "The Altitude Glass",
    location: "Mustang Valley Plateau",
    caption: "Deep ruby clarity raised against the snowcapped peaks of the Annapurnas.",
    image: "/images/hero/poster.webp",
  },
];

export function MomentsGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      const track = trackRef.current;
      const container = containerRef.current;
      if (!track || !container) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        // Horizontal pin scroll with mandatory ease: "none"
        const totalScroll = track.scrollWidth - window.innerWidth + 120;

        gsap.to(track, {
          x: () => -totalScroll,
          ease: "none", // MANDATORY for 1:1 scroll synchronization
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: () => `+=${totalScroll}`,
            pin: true,
            scrub: 1.2,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: containerRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={containerRef}
      className="relative bg-mustang-950 text-mustang-cream-100 overflow-hidden border-t border-mustang-gold/15 py-24 lg:py-0"
    >
      <div className="lg:h-screen lg:flex lg:flex-col lg:justify-center px-6 md:px-12 max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 lg:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-2">
              <Camera size={14} />
              <span>Himalayan Chronicle</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl text-mustang-cream-50 font-normal tracking-wide">
              Moments From The Plateau
            </h2>
          </div>
          <p className="text-xs text-mustang-cream-300 max-w-sm mt-3 md:mt-0 font-light">
            Scroll to experience the light, altitude, and quiet majesty of the Mustang valley.
          </p>
        </div>

        {/* Gallery Track */}
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row gap-8 lg:gap-10 pb-8 lg:pb-0 overflow-x-auto lg:overflow-visible no-scrollbar"
        >
          {MOMENTS.map((moment, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-full sm:w-[420px] lg:w-[480px] bg-mustang-900 border border-mustang-gold/20 rounded-2xl overflow-hidden shadow-2xl group"
              data-cursor-label="View"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-mustang-950">
                <Image
                  src={moment.image}
                  alt={moment.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 480px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mustang-950 via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="p-6">
                <span className="text-[10px] tracking-[0.25em] uppercase text-mustang-gold font-mono block mb-1">
                  {moment.location}
                </span>
                <h3 className="font-serif text-xl text-mustang-cream-100 font-medium mb-2">
                  {moment.title}
                </h3>
                <p className="text-xs text-mustang-cream-300 font-light leading-relaxed">
                  {moment.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
