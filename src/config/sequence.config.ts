import { BRAND, CRAFT_STEPS, TASTING_NOTES, TERROIR_STATS } from "@/lib/constants";

/**
 * Master Scroll Sequence Configuration (`TerroirPourSequence`)
 *
 * All scene boundaries, bottle/cap transforms, angles, easings, organic blob paths,
 * background crossfades, and mapped brand copy live here for rapid tuning without
 * modifying the master GSAP ScrollTrigger timeline.
 *
 * Timeline units are normalized to 0..100 so percentages map 1:1 to timeline time:
 * - Scene 1:  0% -> 15%  (Trans-Himalayan Terroir)
 * - Scene 2: 15% -> 35%  (The Signature Vintage)
 * - Scene 3: 35% -> 60%  (High-Altitude Vinification)
 * - Scene 4: 60% -> 75%  (Transition to the Glass)
 * - Scene 5: 75% -> 100% (The Pour)
 */
export const SEQUENCE_CONFIG = {
  stage: {
    /** Total pinned scroll footprint on desktop (~700vh = 100vh stage + 600% pin distance) */
    desktopPinEnd: "+=600%",
    /** Simplified scroll footprint on mobile/tablet (<1024px) */
    mobilePinEnd: "+=260%",
    /** ScrollTrigger scrub catch-up smoothing */
    scrub: 1,
    /** Normalized timeline total length */
    totalUnits: 100,
  },

  scenes: {
    scene1: {
      id: "terroir",
      label: "scene1-terroir",
      title: "01 · Terroir",
      start: 0,
      end: 15,
    },
    scene2: {
      id: "vintage",
      label: "scene2-vintage",
      title: "02 · Vintage",
      start: 15,
      end: 35,
    },
    scene3: {
      id: "craft",
      label: "scene3-craft",
      title: "03 · Craft",
      start: 35,
      end: 60,
    },
    scene4: {
      id: "transition",
      label: "scene4-glass-transition",
      title: "04 · Glass",
      start: 60,
      end: 75,
    },
    scene5: {
      id: "pour",
      label: "scene5-the-pour",
      title: "05 · Pour",
      start: 75,
      end: 100,
    },
  },

  easings: {
    reveal: "power3.out",
    exit: "power2.in",
    appleExit: "power2.in",
    bottleMove: "power2.inOut",
    bottleTilt: "power2.inOut",
    blobMorph: "power1.inOut",
    crossfade: "power1.inOut",
    capLift: "power2.out",
    pourStream: "power2.inOut",
    liquidRise: "power1.inOut",
  },

  /** Bottle 3D scene-space keyframes (units in Three.js world space, angles in degrees) */
  bottle: {
    desktop: {
      initial: { x: 1.55, y: -0.45, z: 0, scale: 0.56, rotYDeg: -14, rotZDeg: 0, rotXDeg: 0 },
      scene1End: { x: 1.25, y: -0.05, z: 0.25, scale: 0.9, rotYDeg: 185, rotZDeg: 0, rotXDeg: 4 },
      scene2: { x: -1.45, y: 0.05, z: 0.2, scale: 0.96, rotYDeg: 356, rotZDeg: 30, rotXDeg: 4 },
      scene3: { x: 1.45, y: 0.05, z: 0.2, scale: 0.98, rotYDeg: 372, rotZDeg: -30, rotXDeg: 4 },
      scene4: { x: 1.15, y: 0.08, z: 0.35, scale: 1.12, rotYDeg: 360, rotZDeg: 0, rotXDeg: 2 },
      scene5Pour: { x: 1.56, y: 0.92, z: 0.4, scale: 1.04, rotYDeg: 360, rotZDeg: 104, rotXDeg: 6 },
      scene5Return: { x: 1.22, y: 0.12, z: 0.3, scale: 1.08, rotYDeg: 360, rotZDeg: 0, rotXDeg: 2 },
    },
    mobile: {
      initial: { x: 0, y: 0.52, z: 0, scale: 0.5, rotYDeg: 0, rotZDeg: 0, rotXDeg: 0 },
      scene1End: { x: 0, y: 0.55, z: 0, scale: 0.68, rotYDeg: 180, rotZDeg: 0, rotXDeg: 4 },
      scene2: { x: 0, y: 0.65, z: 0, scale: 0.7, rotYDeg: 360, rotZDeg: 18, rotXDeg: 4 },
      scene3: { x: 0, y: 0.65, z: 0, scale: 0.7, rotYDeg: 360, rotZDeg: -18, rotXDeg: 4 },
      scene4: { x: 0.58, y: 0.42, z: 0, scale: 0.74, rotYDeg: 360, rotZDeg: 0, rotXDeg: 2 },
      scene5Pour: { x: 1.08, y: 0.9, z: 0.2, scale: 0.72, rotYDeg: 360, rotZDeg: 102, rotXDeg: 4 },
      scene5Return: { x: 0.62, y: 0.38, z: 0, scale: 0.72, rotYDeg: 360, rotZDeg: 0, rotXDeg: 2 },
    },
    cap: {
      liftY: 0.95,
      driftX: 0.36,
      tiltDeg: 26,
    },
    shadow: {
      initialOpacity: 0.42,
      activeOpacity: 0.55,
      pourOpacity: 0.08,
    },
  },

  /** Himalayan apple behavior in Scene 1 */
  apple: {
    initialScale: 1,
    endScale: 0.28,
    endY: 48,
    endX: -30,
    maxVelocityBlurPx: 14,
    velocityDivisor: 160,
  },

  /** Organic SVG blob morph shapes in normalized 800x800 viewBox */
  blobs: {
    viewBox: "0 0 800 800",
    scene1Path:
      "M586,162 C674,218 726,334 704,448 C682,562 590,664 468,690 C346,716 206,674 134,578 C62,482 62,334 136,232 C210,130 358,76 476,104 C520,114 552,140 586,162 Z",
    scene2Path:
      "M642,214 C718,292 738,426 672,534 C606,642 464,712 342,672 C220,632 128,488 122,356 C116,224 196,106 322,94 C448,82 566,136 642,214 Z",
    scene3Path:
      "M604,132 C704,196 742,350 698,482 C654,614 532,718 400,710 C268,702 126,584 96,442 C66,300 148,144 278,104 C408,64 504,68 604,132 Z",
    scene4ExitXPercent: -75,
  },

  /** Pour stream & liquid fill config for Scene 5 */
  pour: {
    streamColorPrimary: "#D95368",
    streamColorHighlight: "#F7E7CE",
    liquidFillTargetPercent: 76,
    /** Timeline sub-windows inside Scene 5 (75..100) */
    timings: {
      capLiftStart: 75,
      capLiftEnd: 81,
      bottlePourStart: 78,
      bottlePourEnd: 86,
      streamStart: 85,
      streamFull: 88.5,
      fillStart: 86.5,
      fillEnd: 94.5,
      streamStopStart: 93.5,
      streamStopEnd: 97,
      bottleReturnStart: 95.5,
      bottleReturnEnd: 100,
    },
  },

  /** Assets & drop-in replacement paths */
  assets: {
    /** Flip to true after dropping a GLB at public/models/mustang-bottle.glb */
    useExternalBottleGlb: false,
    bottleGlbPath: "/models/mustang-bottle.glb",
    /** Optional PNG replacement for the Scene 1 apple */
    appleImagePath: "/images/story/himalayan-apple.svg",
    bottleTexturePath: "/images/bottles/mustang-bottle-isolated.jpg",
    brandMarkPath: "/images/ui/mustang-crest.svg",
    illustrations: {
      scene2Orchard: "/images/illustrations/orchard-sketch.svg",
      scene3Cellar: "/images/illustrations/cellar-mountain-ink.svg",
      scene4Mountains: "/images/illustrations/himalayan-mist.svg",
    },
    /** Preloaded by WineGlassLoader alongside hero assets */
    preloadList: [
      "/images/story/himalayan-apple.svg",
      "/images/illustrations/orchard-sketch.svg",
      "/images/illustrations/cellar-mountain-ink.svg",
      "/images/illustrations/himalayan-mist.svg",
    ],
  },

  /** Reused existing site copy mapped faithfully onto Scenes 1-4 (no invented claims) */
  copy: {
    scene1: {
      eyebrow: "Trans-Himalayan Terroir",
      heading: "Where Ancient Mountains Shape Every Drop",
      paragraphs: [
        "Nestled at 2,800 meters in Nepal’s Mustang district, our high-altitude vineyards thrive in the arid rain shadow of the Annapurna and Dhaulagiri ranges. Here, the ferocious southern monsoons are barred by colossal peaks, creating an arid desert-like mountain basin.",
        "The high ultraviolet radiation thickens the grape skins, infusing them with rich anthocyanins and complex mountain tannins. Meltwater originating from eternal glaciers slowly filters through ancient limestone and slate, irrigating each vine with mineral purity.",
      ],
      stats: TERROIR_STATS,
    },
    scene2: {
      eyebrow: "The Signature Vintage",
      heading: "MUSTANG RED WINE",
      meta: `Nepal Himalaya · ${BRAND.vintage} · ${BRAND.volume} · ${BRAND.alcohol}`,
      aroma: TASTING_NOTES.aroma,
      palate: TASTING_NOTES.palate,
      finish: TASTING_NOTES.finish,
      maturation: TASTING_NOTES.maturation,
    },
    scene3: {
      eyebrow: "High-Altitude Vinification",
      heading: "Crafted In Mountain Silence",
      body: "In an environment where low atmospheric pressure and freezing temperatures challenge conventional winemaking, our patience transforms alpine extremes into rare refinement.",
      steps: CRAFT_STEPS,
    },
    scene4: {
      eyebrow: `${BRAND.origin} · ${BRAND.altitude}`,
      heading: BRAND.tagline,
      subheading: "Glacial Snowmelt & Ancient Stone Cellars",
      body: "Fed by centuries-old glacial springs and matured in French oak beneath Himalayan stone, every drop preserves the wild, untamed essence of Mustang.",
    },
  },
} as const;
