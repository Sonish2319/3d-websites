import React from "react";
import { HeroVideoScrub } from "@/components/home/HeroVideoScrub";
import { OriginTerroirSection } from "@/components/home/OriginTerroirSection";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { CraftingSection } from "@/components/home/CraftingSection";
import { MomentsGallery } from "@/components/home/MomentsGallery";
import { DealerContactSection } from "@/components/home/DealerContactSection";

export default function HomePage() {
  return (
    <div className="w-full relative bg-mustang-950">
      {/* 1. Cinematic Hero with Pinned Video Scrub */}
      <HeroVideoScrub />

      {/* 2. Origin & Trans-Himalayan Terroir */}
      <OriginTerroirSection />

      {/* 3. Signature Vintage Product Showcase with Interactive Depth Parallax */}
      <ProductShowcase />

      {/* 4. Crafting Process & Vinification Milestones */}
      <CraftingSection />

      {/* 5. Moments Gallery (Fake Horizontal Pin Scroll) */}
      <MomentsGallery />

      {/* 6. Dealer & Collector Allocation Inquiries */}
      <DealerContactSection />
    </div>
  );
}
