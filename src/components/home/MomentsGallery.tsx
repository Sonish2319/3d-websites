"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Camera, X } from "lucide-react";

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

/* ─── Lightbox Modal ─── */
function Lightbox({
  moment,
  onClose,
}: {
  moment: (typeof MOMENTS)[number] | null;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Escape key handler
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  // Animate in
  useEffect(() => {
    if (!moment || !overlayRef.current || !contentRef.current) return;

    // Prevent body scroll
    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(
      overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.35 }
    );
    tl.fromTo(
      contentRef.current,
      { scale: 0.9, opacity: 0, y: 30 },
      { scale: 1, opacity: 1, y: 0, duration: 0.4 },
      "-=0.2"
    );

    return () => {
      document.body.style.overflow = "";
    };
  }, [moment]);

  if (!moment) return null;

  const handleClose = () => {
    if (!overlayRef.current || !contentRef.current) {
      onClose();
      return;
    }

    const tl = gsap.timeline({
      defaults: { ease: "power2.in" },
      onComplete: onClose,
    });
    tl.to(contentRef.current, { scale: 0.95, opacity: 0, y: 20, duration: 0.25 });
    tl.to(overlayRef.current, { opacity: 0, duration: 0.2 }, "-=0.1");
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9990] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={moment.title}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-mustang-950/85 backdrop-blur-md"
        onClick={handleClose}
      />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 w-full max-w-3xl bg-mustang-900 border border-mustang-gold/20 rounded-2xl overflow-hidden shadow-2xl"
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-mustang-950/80 border border-mustang-gold/30 flex items-center justify-center text-mustang-cream-200 hover:text-mustang-gold hover:border-mustang-gold/60 transition-colors"
          aria-label="Close lightbox"
        >
          <X size={18} />
        </button>

        {/* Image */}
        <div className="relative aspect-[16/10] w-full bg-mustang-950">
          <Image
            src={moment.image}
            alt={moment.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-mustang-950 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Details */}
        <div className="p-6 sm:p-8">
          <span className="text-[10px] tracking-[0.25em] uppercase text-mustang-gold font-mono block mb-2">
            {moment.location}
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-mustang-cream-50 font-medium mb-3">
            {moment.title}
          </h3>
          <p className="text-sm text-mustang-cream-300 font-light leading-relaxed max-w-lg">
            {moment.caption}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── Gallery Section ─── */
export function MomentsGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => setSelectedIndex(null), []);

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
    <>
      <section
        id="moments"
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
                className="flex-shrink-0 w-full sm:w-[420px] lg:w-[480px] bg-mustang-900 border border-mustang-gold/20 rounded-2xl overflow-hidden shadow-2xl group cursor-pointer"
                data-cursor-label="View"
                onClick={() => setSelectedIndex(index)}
                role="button"
                tabIndex={0}
                aria-label={`View ${moment.title}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedIndex(index);
                  }
                }}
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

      {/* Lightbox */}
      <Lightbox
        moment={selectedIndex !== null ? MOMENTS[selectedIndex] : null}
        onClose={handleClose}
      />
    </>
  );
}
