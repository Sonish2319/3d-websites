# MUSTANG — Nepal Himalaya Premium Wine
### Award-Quality, Cinematic, Scroll-Driven Brand Website

Built with **Next.js 15 (App Router)**, **Tailwind CSS**, **GSAP & ScrollTrigger**, **Lenis Smooth Scroll**, and **GooeyToast**.

---

## 🏔️ 1. Project Overview
- **Brand**: MUSTANG (Nepal Himalaya Premium Wine)
- **Terroir**: Trans-Himalayan rain shadow of Annapurna & Dhaulagiri, altitude 2,800m (9,186 ft), Kagbeni & Marpha valleys, Nepal.
- **Tone**: Cinematic, editorial, calm, earthy, rooted in high-altitude viticulture.
- **Motion Philosophy**: Anti-Slop cinematic restraint, strict `prefers-reduced-motion` compliance, hardware-accelerated transforms and clip-paths only, zero layout shifts.

---

## 🚀 2. Quickstart & Installation

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build for production
npm run build

# 4. Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the estate presentation.

---

## 🎨 3. Motion System & Trigger Points Guide

Every animation trigger is clearly labeled so you can fine-tune scroll thresholds, pin distances, and scrub responsiveness:

| Feature / Section | File Location | Key Trigger & Timing Parameters | How to Tweak |
| :--- | :--- | :--- | :--- |
| **Wine-Glass Preloader** | `src/components/common/WineGlassLoader.tsx` | `minDuration = 2200` (2.2s minimum) <br> Outro ease: `power4.inOut` (1.0s) | Adjust `minDuration` to increase/decrease the minimum display time before the hero reveals. |
| **Age Verification Gate** | `src/components/common/AgeGateModal.tsx` | Stored in `localStorage["mustang_age_verified"]` <br> Default legal age: `18` (configurable via dropdown to `20` or `21`) | Modify `BRAND.minLegalAgeDefault` in `src/lib/constants.ts` to change the global baseline age. |
| **Hero Film Scrub** | `src/components/home/HeroVideoScrub.tsx` | `start: "top top"` <br> `end: "+=260%"` (scroll distance) <br> `scrub: 1.2` (cinematic lag) | Increase `end: "+=320%"` to make the scroll take longer, or lower `scrub: 0.8` for more instant video response. |
| **Hero Narrative Overlays** | `src/components/home/HeroVideoScrub.tsx` | Beat 1: fades out at `0.15 - 0.25`<br>Beat 2: `0.35 - 0.6`<br>Beat 3: `0.75 - 1.0` | Adjust the timeline offsets (`0.35`, `0.6`, etc.) in `scrubTl` to shift when text cards appear. |
| **Terroir Image Mask Reveal** | `src/components/home/OriginTerroirSection.tsx` | `start: "top 80%"` <br> `clipPath: inset(0 0 100% 0)` → `inset(0 0 0% 0)` <br> Duration: `1.2s`, `power4.out` | Change `start: "top 70%"` if you want the image to reveal earlier or later as you scroll down. |
| **Product Bottle 3D Tilt** | `src/components/home/ProductShowcase.tsx` | `quickTo(bottle, "rotationY", { duration: 0.5 })` <br> Max angle: `12deg` | Change `x * 12` to `x * 20` for stronger tilt, or `x * 6` for even subtler movement. |
| **Crafting Milestone Timeline** | `src/components/home/CraftingSection.tsx` | `start: "top 60%"`, `end: "bottom 80%"` <br> `scrub: true` on gold progress line | Adjust `start` to change when the vertical gold line starts tracing down the 4 stages. |
| **Moments Horizontal Gallery** | `src/components/home/MomentsGallery.tsx` | `start: "top top"` <br> `end: () => +=${totalScroll}` <br> `ease: "none"` (mandatory for 1:1 scroll) | Adjust card width `w-[480px]` in Tailwind or `totalScroll` offset for faster or slower translation. |
| **Custom Cursor Follower** | `src/components/common/CustomCursor.tsx` | `quickTo(cursor, "x", { duration: 0.3 })` <br> Scales `1.6x` on links and `2.5x` with label | Change `duration: 0.2` for snappier follow, or `duration: 0.4` for dreamier lag. |

---

## 📦 4. Asset Inventory

| Asset Name | Path | Description & Specs |
| :--- | :--- | :--- |
| **Hero Film (Scrub)** | `public/videos/mustang-film-scrub.mp4` | 1280×710, 24fps, H.264, **All Intra-frames (`-g 1`)**, FastStart enabled. |
| **Hero Film (Mobile)** | `public/videos/mustang-film-mobile.mp4` | 720×400, 24fps, lightweight H.264 (`CRF 26`), FastStart enabled. |
| **Video Poster** | `public/images/hero/poster.webp` | WebP fallback snapshot extracted from `home-film.mp4`. |
| **Isolated Bottle** | `public/images/bottles/mustang-bottle-isolated.jpg` | High-res cutout of MUSTANG Nepal Himalaya Red Wine bottle. |
| **Lifestyle Landscape** | `public/images/hero/mustang-lifestyle.jpg` | High-res photo of Mustang wine, glass, grapes, stupa, prayer flags & snow peaks. |
| **Wine Glass Vector** | `public/images/ui/wine-glass.svg` | Precision SVG glass silhouette for preloader clip-path liquid pouring. |
| **Brand Crest** | `public/images/ui/mustang-crest.svg` | Gold Himalayan peak crest inspired by the bottle label. |

---

## 🎬 5. FFmpeg Preparation Commands

If you ever need to re-encode new footage or create custom resolutions:

### 1. Desktop Scrub-Optimized Video (Keyframe Every Frame)
```bash
ffmpeg -i "your-source-video.mp4" -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" -c:v libx264 -profile:v high -preset slow -crf 20 -g 1 -keyint_min 1 -an -movflags +faststart "public/videos/mustang-film-scrub.mp4"
```

### 2. Mobile Lightweight Video
```bash
ffmpeg -i "your-source-video.mp4" -vf "scale=1080:720:force_original_aspect_ratio=decrease" -c:v libx264 -profile:v main -preset medium -crf 26 -g 24 -an -movflags +faststart "public/videos/mustang-film-mobile.mp4"
```

### 3. WebP Video Poster Frame
```bash
ffmpeg -ss 00:00:02 -i "your-source-video.mp4" -vframes 1 -q:v 85 "public/images/hero/poster.webp"
```

---

## 📄 6. Route Sitemap
- `/` — Homepage: Hero Video Scrub, Terroir Story, Product Showcase, Crafting Process, Horizontal Moments Gallery, Dealer Form, Footer.
- `/wine` — Detailed Wine Portfolio, Tasting Notes, Viticultural Specs, and Allocation Guidance.
- `/story` — Origin and Trans-Himalayan Terroir: Rain Shadow, 2,800m Altitude, Soil & Glacial Hydrology.
- `/craft` — Four-stage Vinification Philosophy, French Oak Barrique aging, and Himalayan stone cellars.
- `/visit` — Cellar Visits, Tasting Room Experiences, Jomsom Mountain Flight Information.
- `/journal` — Editorial Dispatches, Vintage Harvest Reports, and Alpine Viticulture Chronicles.
- `/dealers` — Distributor Network, Global Allocation Directory, and Direct Inquiries.
- `/privacy` — Comprehensive Privacy Disclosures.
- `/terms` — Terms of Service and Responsible Drinking Mandates.
- `/cookies` — Local Storage and Cookie Declarations.
- `/api/contact` — Secure Server Route for Inquiries with Configurable Provider Hooks.
