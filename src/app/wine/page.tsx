import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BRAND, TASTING_NOTES } from "@/lib/constants";
import { Wine, Award, Droplets, Sparkles } from "lucide-react";

export const metadata = {
  title: "The Wine Range | MUSTANG Nepal Himalaya",
  description: "Explore the Mustang Nepal Himalaya wine collection. High-altitude 2023 Reserve, alpine apple wine, and French oak matured vintages.",
};

const WINE_RANGE = [
  {
    name: "Mustang Reserve Red",
    vintage: "2023 Vintage",
    elevation: "2,800m",
    alcohol: "13.5% vol",
    format: "750 ml",
    headline: "The Signature Expression of High-Altitude Nepal",
    description:
      "A concentrated, deep ruby red forged in extreme alpine sunlight. Ripe mountain blackberries, crushed juniper berries, and refined French oak barrique tannins.",
    image: "/images/bottles/mustang-bottle-isolated.jpg",
    specs: ["18 Months French Oak", "Limestone & Slate Till", "Native Yeast Ferment"],
  },
  {
    name: "Mustang Himalayan Apple Blanc",
    vintage: "2023 Vintage",
    elevation: "2,600m",
    alcohol: "12.0% vol",
    format: "750 ml",
    headline: "Crisp Glacial Orchard Vinification",
    description:
      "Crafted from heritage high-altitude organic apples of Marpha orchards. Crisp mountain acidity, dried pear blossom, and vibrant glacial minerality.",
    image: "/images/bottles/mustang-bottle-isolated.jpg",
    specs: ["Cold Steel Fermented", "Marpha Heritage Orchards", "Zero Residual Sugar"],
  },
  {
    name: "Nilgiri Grand Reserve",
    vintage: "2021 Special Edition",
    elevation: "2,850m",
    alcohol: "14.0% vol",
    format: "750 ml",
    headline: "Single-Terrace Extreme Altitude Allocation",
    description:
      "Selected from the most sun-drenched terrace of Kagbeni. Matured 24 months in medium-plus toasted French oak. Highly limited allocation.",
    image: "/images/bottles/mustang-bottle-isolated.jpg",
    specs: ["24 Months French Oak", "Single-Terrace Selection", "Numbered Bottles"],
  },
];

export default function WinePage() {
  return (
    <div className="w-full bg-mustang-950 text-mustang-cream-100 pt-36 pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-3">
            <Wine size={14} />
            <span>The Vintage Portfolio</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-mustang-cream-50 font-normal tracking-wide">
            The Wine Range
          </h1>
          <p className="mt-6 text-sm sm:text-base text-mustang-cream-200/80 leading-relaxed font-light">
            Each bottle of MUSTANG reflects the extreme geography of the trans-Himalayan plateau:
            intense ultraviolet rays, arid mountain winds, and glacial snowmelt filtration.
          </p>
        </div>

        {/* Wine Collection Cards */}
        <div className="space-y-24 mb-24">
          {WINE_RANGE.map((wine, idx) => (
            <div
              key={wine.name}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-mustang-900/60 border border-mustang-gold/20 rounded-3xl p-8 sm:p-12 shadow-2xl backdrop-blur-sm"
            >
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative w-48 sm:w-56 aspect-[1/2] drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]">
                  <Image
                    src={wine.image}
                    alt={wine.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="lg:col-span-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-mustang-gold/10 text-mustang-gold border border-mustang-gold/30">
                      {wine.vintage}
                    </span>
                    <span className="text-xs text-mustang-cream-400 tracking-wider">
                      Elevation: {wine.elevation} · {wine.alcohol} · {wine.format}
                    </span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl text-mustang-cream-50 font-normal mb-2">
                    {wine.name}
                  </h2>
                  <p className="text-xs uppercase tracking-[0.2em] text-mustang-gold/80 mb-6 font-mono">
                    {wine.headline}
                  </p>

                  <p className="text-sm text-mustang-cream-200/80 leading-relaxed font-light mb-8 max-w-2xl">
                    {wine.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {wine.specs.map((spec) => (
                      <span
                        key={spec}
                        className="text-[11px] px-3 py-1 rounded-md bg-mustang-950 border border-mustang-stone-700 text-mustang-cream-300"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-6 border-t border-mustang-stone-800">
                  <Link
                    href="/dealers"
                    className="py-3 px-6 rounded-full bg-mustang-gold text-mustang-950 font-medium text-xs tracking-widest uppercase hover:bg-mustang-gold-light transition-all"
                  >
                    Inquire For Allocation
                  </Link>
                  <Link
                    href="/story"
                    className="py-3 px-6 rounded-full border border-mustang-gold/30 text-mustang-cream-100 hover:text-mustang-gold text-xs tracking-widest uppercase transition-all"
                  >
                    Terroir Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sommelier & Cellar Notes */}
        <div className="p-8 sm:p-12 rounded-3xl bg-radial from-mustang-900 to-mustang-950 border border-mustang-gold/30 text-center max-w-3xl mx-auto">
          <Sparkles className="w-8 h-8 text-mustang-gold mx-auto mb-4 opacity-80" />
          <h3 className="font-serif text-2xl text-mustang-cream-100 mb-3">
            Serving & Cellaring Guidelines
          </h3>
          <p className="text-xs sm:text-sm text-mustang-cream-300 font-light leading-relaxed mb-6">
            Due to high-altitude vinification, our wines benefit from gentle decanting 30 minutes prior to service.
            Serve at cellar temperature (16°C – 18°C) in a wide-bowled glass to release the intricate alpine aromatics.
          </p>
          <div className="text-[11px] text-mustang-gold/80 uppercase tracking-widest">
            {BRAND.legalWarning}
          </div>
        </div>
      </div>
    </div>
  );
}
