"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { SEQUENCE_CONFIG } from "@/config/sequence.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Compass, Layers, Mountain, Wine, ArrowRight } from "lucide-react";
import type { BottleTimelineProxy } from "./Bottle3DStage";

// Lazy-load Three.js / React Three Fiber off the critical path
const Bottle3DStage = dynamic(() => import("./Bottle3DStage"), {
  ssr: false,
  loading: () => null,
});

const DEG2RAD = Math.PI / 180;

function toBottleRadians(pose: {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotXDeg: number;
  rotYDeg: number;
  rotZDeg: number;
}) {
  return {
    x: pose.x,
    y: pose.y,
    z: pose.z,
    scale: pose.scale,
    rotX: pose.rotXDeg * DEG2RAD,
    rotY: pose.rotYDeg * DEG2RAD,
    rotZ: pose.rotZDeg * DEG2RAD,
  };
}

export function TerroirPourSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const appleWrapRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const sceneIndicatorRef = useRef<HTMLSpanElement>(null);
  const pourSurfaceRef = useRef<SVGEllipseElement>(null);
  const pourClipRectRef = useRef<SVGRectElement>(null);
  const invalidateRef = useRef<(() => void) | null>(null);

  const reducedMotion = useReducedMotion();
  const [fontsReady, setFontsReady] = useState(false);
  const [mount3D, setMount3D] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  const initialDesktop = SEQUENCE_CONFIG.bottle.desktop.initial;
  const bottleProxyRef = useRef<BottleTimelineProxy>({
    x: initialDesktop.x,
    y: initialDesktop.y,
    z: initialDesktop.z,
    scale: initialDesktop.scale,
    rotX: initialDesktop.rotXDeg * DEG2RAD,
    rotY: initialDesktop.rotYDeg * DEG2RAD,
    rotZ: initialDesktop.rotZDeg * DEG2RAD,
    capLiftY: 0,
    capDriftX: 0,
    capTiltZ: 0,
    capOpacity: 1,
    shadowOpacity: SEQUENCE_CONFIG.bottle.shadow.initialOpacity,
  });

  // Track font readiness so SplitText splits after custom fonts load
  useEffect(() => {
    if (typeof window === "undefined") return;
    let active = true;

    const mq = window.matchMedia("(max-width: 1023px)");
    setIsMobileViewport(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setIsMobileViewport(e.matches);
    mq.addEventListener("change", onMqChange);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active) setFontsReady(true);
      });
    } else {
      setFontsReady(true);
    }

    return () => {
      active = false;
      mq.removeEventListener("change", onMqChange);
    };
  }, []);

  // Lazy-mount Three.js canvas only when section nears viewport
  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMount3D(true);
          observer.disconnect();
        }
      },
      { rootMargin: "700px 0px" }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [reducedMotion]);

  // Refresh ScrollTrigger after loader finishes or 3D stage mounts
  useEffect(() => {
    if (typeof window === "undefined") return;
    const onLoaderDone = () => ScrollTrigger.refresh();
    window.addEventListener("mustang_loader_finished", onLoaderDone);
    if (mount3D) {
      const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
      return () => {
        window.removeEventListener("mustang_loader_finished", onLoaderDone);
        window.clearTimeout(id);
      };
    }
    return () => window.removeEventListener("mustang_loader_finished", onLoaderDone);
  }, [mount3D]);

  useGSAP(
    () => {
      if (reducedMotion || !fontsReady) return;

      const stage = stageRef.current;
      const container = containerRef.current;
      if (!stage || !container) return;

      const mm = gsap.matchMedia();
      const createdSplits: SplitText[] = [];

      const buildMasterSequence = (isMobile: boolean) => {
        const cfg = SEQUENCE_CONFIG;
        const { scenes, easings, pour, blobs, apple } = cfg;
        const bottleCfg = isMobile ? cfg.bottle.mobile : cfg.bottle.desktop;
        const proxy = bottleProxyRef.current;

        // Reset bottle proxy to Scene 1 opening pose
        Object.assign(proxy, toBottleRadians(bottleCfg.initial), {
          capLiftY: 0,
          capDriftX: 0,
          capTiltZ: 0,
          capOpacity: 1,
          shadowOpacity: cfg.bottle.shadow.initialOpacity,
        });
        invalidateRef.current?.();

        // Prepare masked text splits for Scenes 2 & 3 (aria: "auto" keeps headings readable)
        const s2HeadingSplit = SplitText.create(".scene-2-heading", {
          type: "lines",
          mask: "lines",
          aria: "auto",
        });
        const s2BodySplit = SplitText.create(".scene-2-body", {
          type: "lines",
          mask: "lines",
          aria: "auto",
        });
        const s3HeadingSplit = SplitText.create(".scene-3-heading", {
          type: "lines",
          mask: "lines",
          aria: "auto",
        });
        const s3BodySplit = SplitText.create(".scene-3-body", {
          type: "lines",
          mask: "lines",
          aria: "auto",
        });
        createdSplits.push(s2HeadingSplit, s2BodySplit, s3HeadingSplit, s3BodySplit);

        // Initial deterministic states before timeline scrubs
        gsap.set(".scene-panel-1", { autoAlpha: 1, y: 0 });
        gsap.set([".scene-panel-2", ".scene-panel-3", ".scene-panel-4"], { autoAlpha: 0 });
        gsap.set([s2HeadingSplit.lines, s2BodySplit.lines], { yPercent: 110, opacity: 0 });
        gsap.set([s3HeadingSplit.lines, s3BodySplit.lines], { yPercent: 110, opacity: 0 });
        gsap.set([".bg-scene-2", ".bg-scene-3", ".bg-scene-4"], { opacity: 0 });
        gsap.set(".bg-scene-1", { opacity: 1 });
        gsap.set(".story-blob-wrap", { xPercent: 0, yPercent: 0, scale: 1, opacity: 0.9 });
        gsap.set(".story-blob-path", { attr: { d: blobs.scene1Path } });
        gsap.set(".apple-hero-visual", { scale: apple.initialScale, x: 0, y: 0, opacity: 1 });
        gsap.set(".pour-glass-group", { y: 180, opacity: 0 });
        gsap.set(".pour-stream-path", { drawSVG: "0% 0%", opacity: 0 });

        // Liquid fill helper state synced to clip rect & surface ellipse
        const liquidState = { fill: 0, streamPhase: 0 };
        const updateLiquidDOM = () => {
          const pct = Math.max(0, Math.min(1, liquidState.fill));
          const maxFillPx = 112; // matches bowl interior depth in SVG viewBox (y: 626..738)
          const currentHeight = pct * maxFillPx;
          const surfaceY = 738 - currentHeight;

          if (pourClipRectRef.current) {
            pourClipRectRef.current.setAttribute("y", surfaceY.toFixed(2));
            pourClipRectRef.current.setAttribute("height", (currentHeight + 12).toFixed(2));
          }
          if (pourSurfaceRef.current) {
            // Meniscus widens smoothly as bowl flares upward
            const rx = 24 + pct * 38;
            pourSurfaceRef.current.setAttribute("cy", surfaceY.toFixed(2));
            pourSurfaceRef.current.setAttribute("rx", rx.toFixed(2));
            pourSurfaceRef.current.setAttribute("opacity", pct > 0.03 ? "0.9" : "0");
          }
        };
        updateLiquidDOM();

        const masterTl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: isMobile ? cfg.stage.mobilePinEnd : cfg.stage.desktopPinEnd,
            pin: true,
            scrub: cfg.stage.scrub,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              // Repaint Three.js canvas on demand
              invalidateRef.current?.();

              // Update vertical progress rail
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleY(${self.progress})`;
              }

              // Update lightweight DOM label indicator
              if (sceneIndicatorRef.current) {
                const p = self.progress * 100;
                let activeTitle: string = scenes.scene1.title;
                if (p >= scenes.scene5.start) activeTitle = scenes.scene5.title;
                else if (p >= scenes.scene4.start) activeTitle = scenes.scene4.title;
                else if (p >= scenes.scene3.start) activeTitle = scenes.scene3.title;
                else if (p >= scenes.scene2.start) activeTitle = scenes.scene2.title;
                if (sceneIndicatorRef.current.textContent !== activeTitle) {
                  sceneIndicatorRef.current.textContent = activeTitle;
                }
              }

              // Scroll-velocity motion blur on Scene 1 Himalayan apple
              if (appleWrapRef.current) {
                const p = self.progress * 100;
                if (p > 0.2 && p < scenes.scene1.end) {
                  const vel = Math.abs(self.getVelocity());
                  const blurPx = Math.min(apple.maxVelocityBlurPx, vel / apple.velocityDivisor);
                  appleWrapRef.current.style.filter =
                    blurPx > 0.4 ? `blur(${blurPx.toFixed(1)}px)` : "none";
                } else if (appleWrapRef.current.style.filter !== "none") {
                  appleWrapRef.current.style.filter = "none";
                }
              }
            },
          },
        });

        // Total normalized timeline duration = 100 units (labels map directly to %)
        masterTl.addLabel(scenes.scene1.label, scenes.scene1.start);
        masterTl.addLabel(scenes.scene2.label, scenes.scene2.start);
        masterTl.addLabel(scenes.scene3.label, scenes.scene3.start);
        masterTl.addLabel(scenes.scene4.label, scenes.scene4.start);
        masterTl.addLabel(scenes.scene5.label, scenes.scene5.start);

        /* =====================================================================
         * SCENE 1 (0% -> 15%): Trans-Himalayan Terroir
         * - Apple shrinks, blurs with scroll velocity, and fades out
         * - Bottle scales up & rotates on Y (back label visible mid-rotation)
         * ===================================================================== */
        const s1End = toBottleRadians(bottleCfg.scene1End);
        masterTl
          .to(
            ".apple-hero-visual",
            {
              scale: apple.endScale,
              x: apple.endX,
              y: apple.endY,
              opacity: 0,
              duration: 12,
              ease: easings.appleExit,
            },
            scenes.scene1.start
          )
          .to(
            proxy,
            {
              x: s1End.x,
              y: s1End.y,
              z: s1End.z,
              scale: s1End.scale,
              rotX: s1End.rotX,
              rotY: s1End.rotY,
              shadowOpacity: cfg.bottle.shadow.activeOpacity,
              duration: 14,
              ease: easings.bottleMove,
            },
            scenes.scene1.start
          )
          .to(
            ".scene-panel-1",
            {
              autoAlpha: 0,
              y: -28,
              duration: 4.5,
              ease: easings.exit,
            },
            10.5
          );

        /* =====================================================================
         * SCENE 2 (15% -> 35%): The Signature Vintage
         * - Bottle tilts +30° & moves across to left-center
         * - Organic SVG blob morphs to shape 2
         * - Existing ProductShowcase heading/body slide in via SplitText masks
         * - Background illustration crossfades to Orchard Sketch
         * ===================================================================== */
        const s2Pose = toBottleRadians(bottleCfg.scene2);
        masterTl
          .to(
            proxy,
            {
              x: s2Pose.x,
              y: s2Pose.y,
              z: s2Pose.z,
              scale: s2Pose.scale,
              rotX: s2Pose.rotX,
              rotY: s2Pose.rotY,
              rotZ: s2Pose.rotZ,
              duration: 8,
              ease: easings.bottleTilt,
            },
            scenes.scene2.start
          )
          .to(
            ".story-blob-path",
            {
              morphSVG: { shape: blobs.scene2Path, type: isMobile ? "linear" : "rotational" },
              duration: 10,
              ease: easings.blobMorph,
            },
            scenes.scene2.start
          )
          .to(".bg-scene-1", { opacity: 0.25, duration: 7, ease: easings.crossfade }, scenes.scene2.start)
          .to(".bg-scene-2", { opacity: 1, duration: 8, ease: easings.crossfade }, scenes.scene2.start)
          .set(".scene-panel-2", { autoAlpha: 1 }, scenes.scene2.start + 1)
          .to(
            s2HeadingSplit.lines,
            {
              yPercent: 0,
              opacity: 1,
              stagger: 0.6,
              duration: 5,
              ease: easings.reveal,
            },
            scenes.scene2.start + 2
          )
          .to(
            s2BodySplit.lines,
            {
              yPercent: 0,
              opacity: 1,
              stagger: 0.35,
              duration: 5.5,
              ease: easings.reveal,
            },
            scenes.scene2.start + 3.5
          )
          // Exit Scene 2 copy cleanly before Scene 3
          .to(
            ".scene-panel-2",
            {
              autoAlpha: 0,
              y: -24,
              duration: 3.5,
              ease: easings.exit,
            },
            scenes.scene3.start - 3.5
          );

        /* =====================================================================
         * SCENE 3 (35% -> 60%): High-Altitude Vinification
         * - Bottle swings across to -30° on the right
         * - Organic blob morphs to shape 3
         * - Existing CraftingSection copy swaps in with masked reveals
         * - Background crossfades to Mountain Stone Cellar Ink-Wash
         * ===================================================================== */
        const s3Pose = toBottleRadians(bottleCfg.scene3);
        masterTl
          .to(
            proxy,
            {
              x: s3Pose.x,
              y: s3Pose.y,
              z: s3Pose.z,
              scale: s3Pose.scale,
              rotX: s3Pose.rotX,
              rotY: s3Pose.rotY,
              rotZ: s3Pose.rotZ,
              duration: 9,
              ease: easings.bottleTilt,
            },
            scenes.scene3.start
          )
          .to(
            ".story-blob-path",
            {
              morphSVG: { shape: blobs.scene3Path, type: isMobile ? "linear" : "rotational" },
              duration: 11,
              ease: easings.blobMorph,
            },
            scenes.scene3.start
          )
          .to(".bg-scene-2", { opacity: 0, duration: 8, ease: easings.crossfade }, scenes.scene3.start)
          .to(".bg-scene-3", { opacity: 1, duration: 9, ease: easings.crossfade }, scenes.scene3.start)
          .set(".scene-panel-3", { autoAlpha: 1 }, scenes.scene3.start + 1.5)
          .to(
            s3HeadingSplit.lines,
            {
              yPercent: 0,
              opacity: 1,
              stagger: 0.6,
              duration: 5,
              ease: easings.reveal,
            },
            scenes.scene3.start + 2.5
          )
          .to(
            s3BodySplit.lines,
            {
              yPercent: 0,
              opacity: 1,
              stagger: 0.35,
              duration: 6,
              ease: easings.reveal,
            },
            scenes.scene3.start + 4
          )
          .fromTo(
            ".scene-3-step",
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, stagger: 1.2, duration: 5, ease: easings.reveal },
            scenes.scene3.start + 6
          )
          // Exit Scene 3 copy cleanly before Scene 4
          .to(
            ".scene-panel-3",
            {
              autoAlpha: 0,
              y: -24,
              duration: 3.5,
              ease: easings.exit,
            },
            scenes.scene4.start - 3.5
          );

        /* =====================================================================
         * SCENE 4 (60% -> 75%): Transition to the Glass
         * - Decorative blob slides away
         * - Bottle becomes large and upright at right-center
         * - Background crossfades to Misty Himalayan Mountains
         * - Empty glass rises in at bottom-center; closing heading appears
         * ===================================================================== */
        const s4Pose = toBottleRadians(bottleCfg.scene4);
        masterTl
          .to(
            ".story-blob-wrap",
            {
              xPercent: blobs.scene4ExitXPercent,
              scale: 0.8,
              opacity: 0,
              duration: 9,
              ease: easings.exit,
            },
            scenes.scene4.start
          )
          .to(
            proxy,
            {
              x: s4Pose.x,
              y: s4Pose.y,
              z: s4Pose.z,
              scale: s4Pose.scale,
              rotX: s4Pose.rotX,
              rotY: s4Pose.rotY,
              rotZ: s4Pose.rotZ,
              duration: 10,
              ease: easings.bottleMove,
            },
            scenes.scene4.start
          )
          .to(".bg-scene-3", { opacity: 0, duration: 8, ease: easings.crossfade }, scenes.scene4.start)
          .to(".bg-scene-4", { opacity: 1, duration: 10, ease: easings.crossfade }, scenes.scene4.start)
          .to(
            ".pour-glass-group",
            {
              y: 0,
              opacity: 1,
              duration: 9,
              ease: easings.reveal,
            },
            scenes.scene4.start + 3
          )
          .fromTo(
            ".scene-panel-4",
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0, duration: 8, ease: easings.reveal },
            scenes.scene4.start + 4
          );

        /* =====================================================================
         * SCENE 5 (75% -> 100%): The Pour
         * - Cap lifts off and floats away
         * - Bottle rises & rotates nearly horizontal, neck over the glass
         * - Ruby/pink wine stream draws in; wine rises inside glass with surface meniscus
         * - Stream stops, bottle tilts back upright, glass stays filled
         * ===================================================================== */
        const s5Pour = toBottleRadians(bottleCfg.scene5Pour);
        const s5Return = toBottleRadians(bottleCfg.scene5Return);
        const pt = pour.timings;

        masterTl
          // 5a: Cap lifts off & floats away
          .to(
            proxy,
            {
              capLiftY: cfg.bottle.cap.liftY,
              capDriftX: cfg.bottle.cap.driftX,
              capTiltZ: cfg.bottle.cap.tiltDeg * DEG2RAD,
              capOpacity: 0,
              duration: pt.capLiftEnd - pt.capLiftStart,
              ease: easings.capLift,
            },
            pt.capLiftStart
          )
          // 5b: Bottle rises & tilts horizontal above glass
          .to(
            proxy,
            {
              x: s5Pour.x,
              y: s5Pour.y,
              z: s5Pour.z,
              scale: s5Pour.scale,
              rotX: s5Pour.rotX,
              rotY: s5Pour.rotY,
              rotZ: s5Pour.rotZ,
              shadowOpacity: cfg.bottle.shadow.pourOpacity,
              duration: pt.bottlePourEnd - pt.bottlePourStart,
              ease: easings.bottleTilt,
            },
            pt.bottlePourStart
          )
          // 5c: Stream starts drawing down from bottle neck into glass
          .set(".pour-stream-path", { opacity: 1 }, pt.streamStart)
          .fromTo(
            ".pour-stream-path",
            { drawSVG: "0% 0%" },
            {
              drawSVG: "0% 100%",
              duration: pt.streamFull - pt.streamStart,
              ease: easings.pourStream,
            },
            pt.streamStart
          )
          // 5d: Wine level rises inside glass with animated surface ellipse
          .to(
            liquidState,
            {
              fill: pour.liquidFillTargetPercent / 100,
              duration: pt.fillEnd - pt.fillStart,
              ease: easings.liquidRise,
              onUpdate: updateLiquidDOM,
            },
            pt.fillStart
          )
          // 5e: Stream retracts cleanly into glass and fades
          .to(
            ".pour-stream-path",
            {
              drawSVG: "100% 100%",
              opacity: 0,
              duration: pt.streamStopEnd - pt.streamStopStart,
              ease: easings.pourStream,
            },
            pt.streamStopStart
          )
          // 5f: Bottle tilts back upright while glass remains filled
          .to(
            proxy,
            {
              x: s5Return.x,
              y: s5Return.y,
              z: s5Return.z,
              scale: s5Return.scale,
              rotX: s5Return.rotX,
              rotY: s5Return.rotY,
              rotZ: s5Return.rotZ,
              shadowOpacity: cfg.bottle.shadow.activeOpacity,
              duration: pt.bottleReturnEnd - pt.bottleReturnStart,
              ease: easings.bottleMove,
            },
            pt.bottleReturnStart
          )
          .fromTo(
            ".scene-4-cta",
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 4, ease: easings.reveal },
            pt.bottleReturnStart
          );
      };

      mm.add("(min-width: 1024px)", () => buildMasterSequence(false));
      mm.add("(max-width: 1023px)", () => buildMasterSequence(true));

      return () => {
        createdSplits.forEach((s) => s.revert());
      };
    },
    { scope: containerRef, dependencies: [reducedMotion, fontsReady], revertOnUpdate: true }
  );

  const { copy, assets, pour, blobs } = SEQUENCE_CONFIG;

  /* -------------------------------------------------------------------------
   * REDUCED MOTION STATIC FALLBACK: Accessible stacked showcase, zero scrub
   * ------------------------------------------------------------------------- */
  if (reducedMotion) {
    return (
      <section
        id="terroir"
        className="relative py-24 bg-mustang-950 text-mustang-cream-100 border-t border-mustang-gold/15"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-24">
          {/* Scene 1 Static */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-4">
                <Compass size={14} />
                <span>{copy.scene1.eyebrow}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl text-mustang-cream-50 font-normal tracking-wide leading-tight mb-6">
                {copy.scene1.heading}
              </h2>
              {copy.scene1.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-base text-mustang-cream-200/80 leading-relaxed font-light mb-5">
                  {p}
                </p>
              ))}
              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-mustang-stone-800">
                {copy.scene1.stats.map((stat, idx) => (
                  <div key={idx} className="flex flex-col">
                    <span className="font-serif text-2xl text-mustang-gold font-light">{stat.value}</span>
                    <span className="text-xs uppercase tracking-widest text-mustang-cream-100 mt-1">{stat.label}</span>
                    <span className="text-[11px] text-mustang-cream-400 mt-0.5">{stat.detail}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 relative aspect-[4/5] rounded-2xl overflow-hidden border border-mustang-gold/25 bg-mustang-900">
              <Image
                src="/images/hero/mustang-lifestyle.jpg"
                alt="Mustang Nepal Himalaya Wine against Himalayan snow peaks"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Scene 2 Static */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-12 border-t border-mustang-gold/15">
            <div className="lg:col-span-5 relative aspect-[3/4] max-w-sm mx-auto w-full rounded-2xl overflow-hidden border border-mustang-gold/20 bg-mustang-900">
              <Image
                src={assets.bottleTexturePath}
                alt="Mustang Nepal Himalaya Red Wine bottle"
                fill
                className="object-contain p-4"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium">
                <Wine size={14} />
                <span>{copy.scene2.eyebrow}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl text-mustang-cream-50 font-normal">
                {copy.scene2.heading}
              </h2>
              <p className="text-xs uppercase tracking-[0.25em] text-mustang-gold/90">{copy.scene2.meta}</p>
              <p className="text-sm text-mustang-cream-200/80 leading-relaxed font-light">{copy.scene2.aroma}</p>
              <p className="text-sm text-mustang-cream-200/80 leading-relaxed font-light">{copy.scene2.palate}</p>
              <p className="text-sm text-mustang-cream-200/80 leading-relaxed font-light">{copy.scene2.finish}</p>
            </div>
          </div>

          {/* Scene 3 & 4 Static */}
          <div className="pt-12 border-t border-mustang-gold/15">
            <div className="max-w-3xl mb-10">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-3">
                <Layers size={14} />
                <span>{copy.scene3.eyebrow}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl text-mustang-cream-50 font-normal mb-4">
                {copy.scene3.heading}
              </h2>
              <p className="text-sm text-mustang-cream-200/80 font-light">{copy.scene3.body}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {copy.scene3.steps.map((s) => (
                <div key={s.step} className="bg-mustang-900/80 border border-mustang-gold/20 rounded-2xl p-6">
                  <span className="font-serif text-2xl text-mustang-gold/80">{s.step}</span>
                  <h3 className="font-serif text-xl text-mustang-cream-50 mt-2 mb-2">{s.title}</h3>
                  <p className="text-xs text-mustang-cream-300/80 font-light leading-relaxed">{s.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-14 text-center">
              <h3 className="font-serif text-3xl text-mustang-gold mb-4">{copy.scene4.heading}</h3>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 py-3 px-8 rounded-full bg-mustang-gold text-mustang-950 font-medium text-xs tracking-widest uppercase"
              >
                <span>Inquire For Allocation</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* -------------------------------------------------------------------------
   * PINNED SCROLL SEQUENCE STAGE (Desktop ~700vh, Mobile Simplified)
   * ------------------------------------------------------------------------- */
  return (
    <section
      id="terroir"
      ref={containerRef}
      className="relative w-full bg-mustang-950 text-mustang-cream-100 border-t border-mustang-gold/15"
      aria-label="Mustang Trans-Himalayan Terroir to Pour Experience"
    >
      <div
        ref={stageRef}
        className="relative w-full h-screen overflow-hidden flex items-center justify-center"
      >
        {/* LAYER 0: Background Illustrations Crossfade Stack */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          {/* Scene 1 Background: Subtle topographic pattern + atmospheric glow */}
          <div className="bg-scene-1 absolute inset-0 bg-topo-pattern opacity-70">
            <div className="absolute top-1/3 right-1/4 w-[520px] h-[520px] rounded-full bg-mustang-600/15 blur-[140px]" />
          </div>

          {/* Scene 2 Background: Himalayan Orchard Sketch */}
          <div className="bg-scene-2 absolute inset-0 opacity-0">
            <Image
              src={assets.illustrations.scene2Orchard}
              alt=""
              fill
              className="object-cover opacity-80"
              sizes="100vw"
            />
          </div>

          {/* Scene 3 Background: Stone Cellar & Mountain Ink-Wash */}
          <div className="bg-scene-3 absolute inset-0 opacity-0">
            <Image
              src={assets.illustrations.scene3Cellar}
              alt=""
              fill
              className="object-cover opacity-85"
              sizes="100vw"
            />
          </div>

          {/* Scene 4-5 Background: Misty Himalayan Mountains */}
          <div className="bg-scene-4 absolute inset-0 opacity-0">
            <Image
              src={assets.illustrations.scene4Mountains}
              alt=""
              fill
              className="object-cover opacity-95"
              sizes="100vw"
            />
          </div>

          {/* Subtle gradient legibility scrim */}
          <div className="absolute inset-0 bg-gradient-to-b from-mustang-950/60 via-transparent to-mustang-950/75" />
        </div>

        {/* LAYER 1: Organic Morphing Blob Shape (MorphSVGPlugin) */}
        <div
          className="story-blob-wrap absolute inset-0 flex items-center justify-center pointer-events-none z-10"
          aria-hidden="true"
        >
          <svg
            viewBox={blobs.viewBox}
            className="w-[82vw] max-w-[760px] h-auto opacity-85"
            fill="none"
          >
            <defs>
              <radialGradient id="storyBlobFill" cx="45%" cy="42%" r="60%">
                <stop offset="0%" stopColor="#6B202D" stopOpacity="0.42" />
                <stop offset="55%" stopColor="#2B1B1E" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.14" />
              </radialGradient>
            </defs>
            <path
              className="story-blob-path"
              d={blobs.scene1Path}
              fill="url(#storyBlobFill)"
              stroke="#D4AF37"
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />
          </svg>
        </div>

        {/* LAYER 2: Scene 1 Large Himalayan Apple Visual (right stage beside small upright bottle) */}
        <div
          className="absolute inset-0 max-w-7xl mx-auto px-6 md:px-12 pointer-events-none z-15 flex items-center"
          aria-hidden="true"
        >
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="hidden lg:block lg:col-span-6" />
            <div className="lg:col-span-6 flex items-center justify-center lg:justify-start relative">
              <div
                ref={appleWrapRef}
                className="apple-hero-visual relative w-52 h-52 sm:w-64 sm:h-64 lg:w-80 lg:h-80 lg:-ml-6 drop-shadow-[0_26px_42px_rgba(0,0,0,0.85)] will-change-transform"
              >
                <Image
                  src={assets.appleImagePath}
                  alt=""
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 256px, 320px"
                />
              </div>
            </div>
          </div>
        </div>

        {/* LAYER 3: Lazy-Loaded Real-Time 3D Bottle & Removable Cap (Scenes 1-5) */}
        <div className="absolute inset-0 z-20 pointer-events-none" aria-hidden="true">
          {mount3D && (
            <Bottle3DStage
              proxyRef={bottleProxyRef}
              invalidateRef={invalidateRef}
              isMobile={isMobileViewport}
            />
          )}
        </div>

        {/* LAYER 4: Scene 4-5 Wine Glass & Animated Pour Stream Overlay */}
        <div
          className="absolute inset-0 z-25 pointer-events-none flex items-center justify-center"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1000 900"
            className="w-full h-full max-w-[1200px]"
            preserveAspectRatio="xMidYMid meet"
            fill="none"
          >
            <defs>
              {/* Ruby / Rose-Pink Pour Stream Gradient */}
              <linearGradient id="pourStreamGrad" x1="504" y1="315" x2="500" y2="710" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={pour.streamColorHighlight} stopOpacity="0.9" />
                <stop offset="25%" stopColor={pour.streamColorPrimary} stopOpacity="0.95" />
                <stop offset="100%" stopColor="#8D2838" stopOpacity="0.95" />
              </linearGradient>

              {/* Wine Glass Liquid Gradient */}
              <linearGradient id="sequenceWineLiquid" x1="500" y1="745" x2="500" y2="598" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3B1018" />
                <stop offset="50%" stopColor="#8D2838" />
                <stop offset="85%" stopColor="#B33A4D" />
                <stop offset="100%" stopColor={pour.streamColorPrimary} />
              </linearGradient>

              {/* Clip path matching interior glass bowl */}
              <clipPath id="sequenceGlassBowlClip">
                <path d="M 426 600 C 426 692, 434 744, 500 744 C 566 744, 574 692, 574 600 Z" />
              </clipPath>
            </defs>

            {/* Pouring Ruby Stream (aligned beneath horizontal bottle neck -> glass center) */}
            <path
              className="pour-stream-path"
              d="M 504 380 C 503 462, 501 565, 500 714"
              stroke="url(#pourStreamGrad)"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <path
              className="pour-stream-path"
              d="M 504 380 C 503 462, 501 565, 500 714"
              stroke="#FAF7F2"
              strokeOpacity="0.42"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Bottom-Center Rising Wine Glass */}
            <g className="pour-glass-group">
              {/* Soft ground reflection under glass foot */}
              <ellipse cx="500" cy="862" rx="64" ry="11" fill="#000000" fillOpacity="0.55" />

              {/* Rising Liquid clipped to interior glass bowl */}
              <g clipPath="url(#sequenceGlassBowlClip)">
                <rect
                  ref={pourClipRectRef}
                  x="410"
                  y="738"
                  width="180"
                  height="12"
                  fill="url(#sequenceWineLiquid)"
                />
                {/* Animated Surface Meniscus Ellipse */}
                <ellipse
                  ref={pourSurfaceRef}
                  cx="500"
                  cy="738"
                  rx="28"
                  ry="5.5"
                  fill="#F7E7CE"
                  fillOpacity="0.55"
                  opacity="0"
                />
              </g>

              {/* Glass Stem & Foot */}
              <line
                x1="500"
                y1="745"
                x2="500"
                y2="854"
                stroke="#D4AF37"
                strokeOpacity="0.72"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <ellipse
                cx="500"
                cy="856"
                rx="48"
                ry="8"
                stroke="#D4AF37"
                strokeOpacity="0.7"
                strokeWidth="2.8"
              />
              <ellipse
                cx="500"
                cy="856"
                rx="36"
                ry="4.5"
                stroke="#FAF7F2"
                strokeOpacity="0.25"
                strokeWidth="1.2"
              />

              {/* Glass Outer Bowl Silhouette & Specular Highlight */}
              <path
                d="M 424 600 C 424 694, 434 745, 500 745 C 566 745, 576 694, 576 600"
                stroke="#D4AF37"
                strokeOpacity="0.82"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 437 616 C 438 672, 446 708, 468 726"
                stroke="#FAF7F2"
                strokeOpacity="0.32"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Top Rim Ellipse */}
              <ellipse
                cx="500"
                cy="600"
                rx="76"
                ry="11"
                stroke="#D4AF37"
                strokeOpacity="0.6"
                strokeWidth="2"
              />
            </g>
          </svg>
        </div>

        {/* LAYER 5: Real Accessible Scene Typography Panels */}
        <div className="relative z-30 w-full max-w-7xl mx-auto px-6 md:px-12 h-full flex items-center pointer-events-none">
          {/* SCENE 1 PANEL: Trans-Himalayan Terroir (Left 6 columns, matches original section) */}
          <div className="scene-panel-1 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 pointer-events-auto">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-4">
                <Compass size={14} />
                <span>{copy.scene1.eyebrow}</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl text-mustang-cream-50 font-normal tracking-wide leading-tight mb-6">
                {copy.scene1.heading}
              </h2>

              <p className="text-sm sm:text-base text-mustang-cream-200/80 leading-relaxed font-light mb-5">
                {copy.scene1.paragraphs[0]}
              </p>

              <p className="hidden sm:block text-sm sm:text-base text-mustang-cream-200/80 leading-relaxed font-light mb-8">
                {copy.scene1.paragraphs[1]}
              </p>

              <div className="grid grid-cols-2 gap-4 sm:gap-6 pt-5 border-t border-mustang-stone-800">
                {copy.scene1.stats.map((stat, idx) => (
                  <div key={idx} className="flex flex-col">
                    <span className="font-serif text-2xl sm:text-3xl text-mustang-gold font-light tabular-nums">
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
            </div>
            <div className="hidden lg:block lg:col-span-6" />
          </div>

          {/* SCENE 2 PANEL: The Signature Vintage (Right side while bottle tilts +30° on left) */}
          <div className="scene-panel-2 absolute inset-x-6 md:inset-x-12 flex justify-end items-center invisible">
            <div className="w-full lg:w-[54%] bg-mustang-950/55 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-6 lg:p-0 rounded-2xl border border-mustang-gold/15 lg:border-0 pointer-events-auto">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-3">
                <Wine size={14} />
                <span>{copy.scene2.eyebrow}</span>
              </div>

              <h2 className="scene-2-heading font-serif text-3xl sm:text-5xl lg:text-6xl text-mustang-cream-50 font-normal tracking-wide leading-[1.05] mb-3">
                {copy.scene2.heading}
              </h2>

              <p className="text-xs uppercase tracking-[0.25em] text-mustang-gold/90 font-light mb-6">
                {copy.scene2.meta}
              </p>

              <div className="scene-2-body space-y-4 border-t border-mustang-stone-800 pt-5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-mustang-gold font-mono block mb-1">
                    Bouquet &amp; Aromatics
                  </span>
                  <p className="font-serif text-base sm:text-lg text-mustang-cream-100 leading-relaxed">
                    {copy.scene2.aroma}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-mustang-gold font-mono block mb-1">
                    Palate &amp; Structure
                  </span>
                  <p className="font-serif text-base sm:text-lg text-mustang-cream-100 leading-relaxed">
                    {copy.scene2.palate}
                  </p>
                </div>
                <div className="hidden sm:block">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-mustang-gold font-mono block mb-1">
                    Maturation
                  </span>
                  <p className="text-xs sm:text-sm text-mustang-cream-300 font-light">
                    {copy.scene2.maturation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* SCENE 3 PANEL: High-Altitude Vinification (Left side while bottle swings -30° on right) */}
          <div className="scene-panel-3 absolute inset-x-6 md:inset-x-12 flex justify-start items-center invisible">
            <div className="w-full lg:w-[54%] bg-mustang-950/60 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-6 lg:p-0 rounded-2xl border border-mustang-gold/15 lg:border-0 pointer-events-auto">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-3">
                <Layers size={14} />
                <span>{copy.scene3.eyebrow}</span>
              </div>

              <h2 className="scene-3-heading font-serif text-3xl sm:text-5xl text-mustang-cream-50 font-normal tracking-wide leading-[1.08] mb-4">
                {copy.scene3.heading}
              </h2>

              <p className="scene-3-body text-xs sm:text-sm text-mustang-cream-200/80 leading-relaxed font-light mb-6 max-w-xl">
                {copy.scene3.body}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {copy.scene3.steps.map((step) => (
                  <div
                    key={step.step}
                    className="scene-3-step bg-mustang-900/75 border border-mustang-gold/20 rounded-xl p-4 backdrop-blur-sm"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-serif text-lg text-mustang-gold">{step.step}</span>
                      <span className="text-[9px] uppercase tracking-widest text-mustang-gold/80 font-mono">
                        {step.stat}
                      </span>
                    </div>
                    <h3 className="font-serif text-base text-mustang-cream-50 mb-1">
                      {step.title}
                    </h3>
                    <p className="text-[11px] text-mustang-cream-300/80 font-light leading-snug">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SCENE 4-5 CLOSING PANEL: Top-left above the pouring bottle & center glass */}
          <div className="scene-panel-4 absolute top-24 sm:top-28 left-6 md:left-12 max-w-lg invisible pointer-events-auto">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-3">
              <Mountain size={14} />
              <span>{copy.scene4.eyebrow}</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-6xl text-mustang-cream-50 font-normal tracking-wide leading-none mb-4">
              {copy.scene4.heading}
            </h2>

            <p className="font-serif text-lg sm:text-xl text-mustang-gold/90 mb-3">
              {copy.scene4.subheading}
            </p>

            <p className="text-xs sm:text-sm text-mustang-cream-200/80 leading-relaxed font-light mb-6">
              {copy.scene4.body}
            </p>

            <div className="scene-4-cta opacity-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 py-3 px-7 rounded-full bg-mustang-gold hover:bg-mustang-gold-light text-mustang-950 font-medium text-xs tracking-widest uppercase transition-all duration-300 shadow-xl"
                data-cursor-label="Inquire"
              >
                <span>Inquire For Allocation</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* LAYER 6: Minimal Progress Indicator Rail (Desktop, scoped inside stage) */}
        <div
          className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col items-end gap-3 z-30 pointer-events-none"
          aria-hidden="true"
        >
          <span
            ref={sceneIndicatorRef}
            className="text-[10px] tracking-[0.28em] uppercase font-mono text-mustang-gold/85"
          >
            {SEQUENCE_CONFIG.scenes.scene1.title}
          </span>
          <div className="w-[2px] h-28 bg-mustang-stone-800/80 rounded-full overflow-hidden">
            <div
              ref={progressBarRef}
              className="w-full h-full bg-mustang-gold origin-top"
              style={{ transform: "scaleY(0)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
