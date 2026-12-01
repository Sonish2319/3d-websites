"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { BRAND } from "@/lib/constants";
import { SEQUENCE_CONFIG } from "@/config/sequence.config";

interface WineGlassLoaderProps {
  onComplete?: () => void;
}

export function WineGlassLoader({ onComplete }: WineGlassLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Check if already shown in this session
    const hasShown = sessionStorage.getItem("mustang_loader_shown");
    if (hasShown === "true") {
      setIsVisible(false);
      onComplete?.();
      return;
    }

    const startTime = performance.now();
    const minDuration = 2200; // Minimum 2.2s for cinematic feel
    let animationFrameId: number;
    let assetsLoaded = false;
    let assetRatio = 0;

    // Track real assets: document fonts, hero images, and pinned sequence illustrations
    const checkAssets = async () => {
      try {
        if (document.fonts) {
          await document.fonts.ready;
        }

        const imagesToLoad = [
          "/images/ui/mustang-crest.svg",
          "/images/bottles/mustang-bottle-isolated.jpg",
          "/images/hero/poster.webp",
          ...SEQUENCE_CONFIG.assets.preloadList,
        ];

        let completed = 0;
        const total = imagesToLoad.length;

        await Promise.all(
          imagesToLoad.map(
            (src) =>
              new Promise((resolve) => {
                const img = new window.Image();
                img.src = src;
                const finish = () => {
                  completed += 1;
                  assetRatio = completed / total;
                  resolve(undefined);
                };
                img.onload = finish;
                img.onerror = finish;
              })
          )
        );

        assetsLoaded = true;
        assetRatio = 1;
      } catch {
        assetsLoaded = true;
        assetRatio = 1;
      }
    };

    checkAssets();

    // Progress update loop combining real sequence asset readiness and minimum duration
    const updateProgress = (now: number) => {
      const elapsed = now - startTime;
      const timeProgress = Math.min(100, (elapsed / minDuration) * 100);
      const assetWeighted = assetRatio * 100;

      const targetProgress = assetsLoaded
        ? timeProgress
        : Math.min(88, timeProgress * 0.65 + assetWeighted * 0.35);

      let reachedEnd = false;
      setProgress((prev) => {
        const next = Math.max(prev, Math.round(targetProgress));
        if (next >= 100 && assetsLoaded && elapsed >= minDuration) {
          reachedEnd = true;
          return 100;
        }
        return next;
      });

      if (!reachedEnd && (elapsed < minDuration || !assetsLoaded)) {
        animationFrameId = requestAnimationFrame(updateProgress);
      } else if (assetsLoaded && elapsed >= minDuration) {
        setProgress(100);
      }
    };

    animationFrameId = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [onComplete]);

  // When progress reaches 100%, execute outro animation
  useEffect(() => {
    if (progress >= 100 && loaderRef.current) {
      sessionStorage.setItem("mustang_loader_shown", "true");

      const tl = gsap.timeline({
        onComplete: () => {
          setIsVisible(false);
          onComplete?.();
          ScrollTrigger.refresh();
          window.dispatchEvent(new CustomEvent("mustang_loader_finished"));
        },
      });

      tl.to(".loader-content", {
        opacity: 0,
        y: -30,
        duration: 0.6,
        ease: "power2.inOut",
      }).to(
        loaderRef.current,
        {
          clipPath: "inset(0 0 100% 0)",
          duration: 1.0,
          ease: "power4.inOut",
        },
        "-=0.2"
      );
    }
  }, [progress, onComplete]);

  if (!isVisible) return null;

  return (
    <aside
      ref={loaderRef}
      className="fixed inset-0 z-[1000] bg-mustang-950 flex flex-col items-center justify-center select-none overflow-hidden"
      style={{ clipPath: "inset(0 0 0% 0)" }}
      aria-label="Loading site presentation"
    >
      {/* Background ambient red wine warmth */}
      <div className="absolute w-96 h-96 rounded-full bg-mustang-700/20 blur-[120px] pointer-events-none" />

      <div className="loader-content flex flex-col items-center text-center relative z-10 px-6">
        {/* Brand Crest */}
        <div className="w-12 h-12 relative mb-6">
          <Image
            src="/images/ui/mustang-crest.svg"
            alt="Mustang Crest"
            fill
            className="object-contain"
            priority
          />
        </div>

        <h2 className="font-serif text-2xl md:text-3xl tracking-[0.3em] uppercase text-mustang-cream-100 mb-2">
          {BRAND.name}
        </h2>
        <span className="text-[10px] tracking-[0.4em] uppercase text-mustang-gold mb-8">
          {BRAND.tagline}
        </span>

        {/* Wine Glass Silhouette with Filling Mask */}
        <div className="relative w-28 h-64 my-2">
          <svg
            viewBox="0 0 100 240"
            fill="none"
            className="w-full h-full drop-shadow-[0_10px_25px_rgba(107,32,45,0.3)]"
          >
            <defs>
              {/* Rich Ruby Wine Gradient */}
              <linearGradient id="wineGrad" x1="0" y1="120" x2="0" y2="10" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#441D24" />
                <stop offset="50%" stopColor="#8D2838" />
                <stop offset="90%" stopColor="#B33A4D" />
                <stop offset="100%" stopColor="#D95368" />
              </linearGradient>

              {/* Clip path defining the interior bowl of the wine glass */}
              <clipPath id="glassInnerBowlClip">
                <path d="M 21 12 C 21 78, 26 116, 50 116 C 74 116, 79 78, 79 12 Z" />
              </clipPath>
            </defs>

            {/* Glass Outline: Stem and Base */}
            <line x1="50" y1="117" x2="50" y2="216" stroke="#D4AF37" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
            <ellipse cx="50" cy="218" rx="30" ry="5" stroke="#D4AF37" strokeWidth="2.5" opacity="0.6" />
            <ellipse cx="50" cy="218" rx="24" ry="3" stroke="#D4AF37" strokeWidth="1" opacity="0.3" />

            {/* Inner Liquid (revealed via dynamic clip-path from bottom 116 down to top 12) */}
            <g clipPath="url(#glassInnerBowlClip)">
              <rect
                x="15"
                y="10"
                width="70"
                height="110"
                fill="url(#wineGrad)"
                style={{
                  clipPath: `inset(${Math.max(0, 100 - progress)}% 0 0 0)`,
                  transition: "clip-path 0.15s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              />
              {/* Meniscus surface highlight when pouring */}
              {progress > 5 && progress < 100 && (
                <ellipse
                  cx="50"
                  cy={116 - (progress / 100) * 104}
                  rx={26 * (0.6 + (progress / 100) * 0.4)}
                  ry="3"
                  fill="#F7E7CE"
                  opacity="0.6"
                />
              )}
            </g>

            {/* Outer Glass Rim & Bowl Stroke */}
            <path
              d="M 20 12 C 20 78, 25 117, 50 117 C 75 117, 80 78, 80 12"
              stroke="#D4AF37"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.75"
            />
            {/* Top Rim Ellipse */}
            <ellipse cx="50" cy="12" rx="30" ry="4" stroke="#D4AF37" strokeWidth="1.5" opacity="0.5" />
          </svg>
        </div>

        {/* Progress Counter & Subtitle */}
        <div className="mt-4 flex flex-col items-center">
          <span className="font-serif text-3xl font-light text-mustang-cream-100 tracking-wider">
            {progress}%
          </span>
          <p className="text-xs uppercase tracking-[0.25em] text-mustang-cream-300/70 mt-2 font-light">
            Pouring your first glass from Mustang…
          </p>
        </div>
      </div>
    </aside>
  );
}
