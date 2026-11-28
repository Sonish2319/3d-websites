"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { BRAND } from "@/lib/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ChevronDown, Sparkles } from "lucide-react";

export function HeroVideoScrub() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const video = videoRef.current;
      if (!video) return;

      if (reducedMotion) {
        gsap.set(".hero-beat-1, .hero-beat-2, .hero-beat-3", { opacity: 1, y: 0 });
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        // Desktop scrub setup
        const handleScrubInit = () => {
          if (!video.duration || isNaN(video.duration)) return;

          const scrubTl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "+=260%",
              pin: true,
              scrub: 1.2,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // Scrub video playback time
          scrubTl.to(
            video,
            {
              currentTime: video.duration,
              ease: "none",
            },
            0
          );

          // Beat 1: Initial Reveal & Fade Out
          scrubTl
            .fromTo(
              ".hero-beat-1",
              { opacity: 1, y: 0, scale: 1 },
              { opacity: 0, y: -40, scale: 0.95, ease: "power2.inOut", duration: 0.25 },
              0.15
            )
            // Beat 2: Altitude & Terroir Story
            .fromTo(
              ".hero-beat-2",
              { opacity: 0, y: 50, filter: "blur(8px)" },
              { opacity: 1, y: 0, filter: "blur(0px)", ease: "power2.out", duration: 0.2 },
              0.35
            )
            .to(
              ".hero-beat-2",
              { opacity: 0, y: -40, filter: "blur(6px)", ease: "power2.in", duration: 0.2 },
              0.6
            )
            // Beat 3: Pinnacle Viticulture
            .fromTo(
              ".hero-beat-3",
              { opacity: 0, y: 50, filter: "blur(8px)" },
              { opacity: 1, y: 0, filter: "blur(0px)", ease: "power2.out", duration: 0.2 },
              0.75
            );
        };

        if (video.readyState >= 1) {
          handleScrubInit();
        } else {
          video.addEventListener("loadedmetadata", handleScrubInit, { once: true });
        }
      });

      mm.add("(max-width: 767px)", () => {
        // Mobile fallback: lightweight scroll-triggered video or autoplay
        video.play().catch(() => {});
        gsap.fromTo(
          ".hero-beat-1",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.2 }
        );
      });
    },
    { scope: containerRef, dependencies: [reducedMotion, videoLoaded] }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen bg-mustang-950 overflow-hidden"
      aria-label="Mustang Wine Hero Presentation"
    >
      <div className="relative w-full h-screen flex items-center justify-center">
        {/* Background Scrub Video with Ambient Grain & Gradient Overlays */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <video
            ref={videoRef}
            src="/videos/mustang-film-scrub.mp4"
            poster="/images/hero/poster.webp"
            muted
            playsInline
            preload="metadata"
            onLoadedData={() => setVideoLoaded(true)}
            className="w-full h-full object-cover object-center scale-[1.02]"
          />

          {/* Vignette & Contrast Film Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-mustang-950 via-mustang-950/40 to-mustang-950/80 pointer-events-none" />
          <div className="absolute inset-0 bg-radial from-transparent via-mustang-950/20 to-mustang-950/80 pointer-events-none" />
        </div>

        {/* Beat 1: Main Brand Crest & Coordinates */}
        <div className="hero-beat-1 absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none z-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-mustang-gold/30 bg-mustang-950/60 backdrop-blur-md mb-6">
            <Sparkles size={12} className="text-mustang-gold" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-mustang-cream-200">
              High Altitude Viticulture · {BRAND.altitude}
            </span>
          </div>

          <h1 className="font-serif text-5xl sm:text-7xl md:text-9xl text-mustang-cream-50 font-normal tracking-[0.2em] uppercase leading-none drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
            {BRAND.name}
          </h1>

          <p className="mt-4 text-xs sm:text-sm tracking-[0.4em] uppercase text-mustang-gold/90 font-light">
            Nepal Himalaya · Premium Wine
          </p>

          <p className="mt-6 max-w-lg text-xs sm:text-sm text-mustang-cream-200/80 font-light leading-relaxed tracking-wider">
            Forged in the trans-Himalayan rain shadow between Nilgiri and Dhaulagiri.
            Pure snowmelt, intense alpine UV, and extreme terroir.
          </p>

          <div className="mt-12 flex items-center gap-4 pointer-events-auto">
            <Link
              href="#showcase"
              className="py-3 px-8 rounded-full bg-mustang-gold text-mustang-950 font-medium text-xs tracking-widest uppercase hover:bg-mustang-gold-light transition-all duration-300 shadow-xl"
              data-cursor-label="Discover"
            >
              Explore Vintage
            </Link>
            <Link
              href="/story"
              className="py-3 px-8 rounded-full border border-mustang-cream-300/40 text-mustang-cream-100 hover:border-mustang-gold hover:text-mustang-gold text-xs tracking-widest uppercase transition-all duration-300 backdrop-blur-sm"
              data-cursor-label="Story"
            >
              The Terroir
            </Link>
          </div>

          {/* Scroll Prompt */}
          <div className="absolute bottom-10 flex flex-col items-center gap-2 text-mustang-cream-300/60 animate-bounce">
            <span className="text-[9px] uppercase tracking-[0.3em]">Scroll To Unveil</span>
            <ChevronDown size={14} className="text-mustang-gold" />
          </div>
        </div>

        {/* Beat 2: Rain Shadow Narrative */}
        <div className="hero-beat-2 absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none z-20 opacity-0 md:opacity-0">
          <span className="text-xs uppercase tracking-[0.4em] text-mustang-gold mb-4 font-mono">
            Origin · {BRAND.coordinates}
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-7xl text-mustang-cream-50 font-normal tracking-wide max-w-4xl leading-tight">
            Forged In The Rain Shadow Of Eight-Thousand-Meter Giants
          </h2>
          <p className="mt-6 max-w-xl text-xs sm:text-base text-mustang-cream-200/80 leading-relaxed font-light">
            Shielded from monsoon rains by the Annapurna massif, the arid winds of the Kali Gandaki Gorge
            naturally concentrate sugars, aromas, and polyphenols in our high-altitude grapes.
          </p>
        </div>

        {/* Beat 3: Glacial Purity & Vinification */}
        <div className="hero-beat-3 absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none z-20 opacity-0 md:opacity-0">
          <span className="text-xs uppercase tracking-[0.4em] text-mustang-gold mb-4 font-mono">
            Purity · Cold Fermentation
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-7xl text-mustang-cream-50 font-normal tracking-wide max-w-4xl leading-tight">
            Glacial Snowmelt & Ancient Stone Cellars
          </h2>
          <p className="mt-6 max-w-xl text-xs sm:text-base text-mustang-cream-200/80 leading-relaxed font-light">
            Fed by centuries-old glacial springs and matured in French oak beneath Himalayan stone,
            every drop preserves the wild, untamed essence of Mustang.
          </p>
          <div className="mt-8 pointer-events-auto">
            <Link
              href="#terroir"
              className="py-3 px-8 rounded-full border border-mustang-gold text-mustang-gold hover:bg-mustang-gold hover:text-mustang-950 text-xs tracking-widest uppercase transition-all duration-300"
              data-cursor-label="Read"
            >
              Continue Journey
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
