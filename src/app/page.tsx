import React from "react";
import { HeroVideoScrub } from "@/components/home/HeroVideoScrub";
import { TerroirPourSequence } from "@/components/story/TerroirPourSequence";
import { MomentsGallery } from "@/components/home/MomentsGallery";
import { AllocationBanner } from "@/components/home/AllocationBanner";

export default function HomePage() {
  return (
    <div className="w-full relative bg-mustang-950">
      {/* 1. Cinematic Hero with Pinned Video Scrub */}
      <HeroVideoScrub />

      {/* 2. Master Pinned 700vh Sequence: Trans-Himalayan Terroir -> The Pour */}
      <TerroirPourSequence />

      {/* 3. Moments Gallery (Horizontal Pin Scroll + Lightbox) */}
      <MomentsGallery />

      {/* 4. Invitation to Contact & Allocation Page */}
      <AllocationBanner />
    </div>
  );
}
