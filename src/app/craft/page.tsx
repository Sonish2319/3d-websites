import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BRAND, CRAFT_STEPS } from "@/lib/constants";
import { Layers, Droplets, Sparkles, Clock } from "lucide-react";

export const metadata = {
  title: "Himalayan Craft | MUSTANG Nepal Himalaya",
  description: "The vinification philosophy behind MUSTANG wine. High-altitude cold fermentation, glacial water wash, and French oak aging beneath mountain stone.",
};

export default function CraftPage() {
  return (
    <div className="w-full bg-mustang-950 text-mustang-cream-100 pt-36 pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-3">
            <Layers size={14} />
            <span>High-Altitude Vinification</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-mustang-cream-50 font-normal tracking-wide">
            Himalayan Craft
          </h1>
          <p className="mt-6 text-sm sm:text-base text-mustang-cream-200/80 leading-relaxed font-light">
            Winemaking at 2,800 meters defies textbook viticulture. Every decision is shaped by low oxygen,
            glacial purity, and the patience required by cold mountain seasons.
          </p>
        </div>

        {/* 4 Steps in Detail */}
        <div className="space-y-16 mb-24">
          {CRAFT_STEPS.map((step) => (
            <div
              key={step.step}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-mustang-900/60 border border-mustang-gold/20 p-8 sm:p-12 rounded-3xl"
            >
              <div className="md:col-span-2">
                <span className="font-serif text-6xl text-mustang-gold/50 font-light">
                  {step.step}
                </span>
              </div>
              <div className="md:col-span-7">
                <span className="text-[10px] tracking-widest uppercase text-mustang-gold block mb-1 font-mono">
                  Stage {step.step} · {step.stat}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-mustang-cream-100 font-medium mb-3">
                  {step.title}
                </h2>
                <p className="text-sm text-mustang-cream-300 leading-relaxed font-light">
                  {step.description}
                </p>
              </div>
              <div className="md:col-span-3 flex md:justify-end">
                <span className="text-xs uppercase tracking-widest px-4 py-2 rounded-full border border-mustang-gold/40 text-mustang-gold">
                  {step.stat}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Cellar Maturation Spotlight */}
        <div className="relative rounded-3xl overflow-hidden border border-mustang-gold/30 p-8 sm:p-16 bg-gradient-to-r from-mustang-900 via-mustang-950 to-mustang-900 shadow-2xl mb-20">
          <div className="max-w-2xl relative z-10">
            <span className="text-xs uppercase tracking-[0.3em] text-mustang-gold font-mono block mb-2">
              The Underground Keep
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-mustang-cream-50 mb-4">
              Resting Beneath Ancient Himalayan Stone
            </h3>
            <p className="text-sm text-mustang-cream-200/80 leading-relaxed font-light mb-8">
              Our barrels are cradled in centuries-old stone cellars built into the mountainside.
              The thick limestone walls naturally regulate temperature and humidity year-round without mechanical
              intervention, letting the wine breathe slowly through fine-grained French oak staves.
            </p>
            <Link
              href="/visit"
              className="py-3 px-8 rounded-full bg-mustang-gold text-mustang-950 font-medium text-xs tracking-widest uppercase hover:bg-mustang-gold-light transition-all"
            >
              Book Cellar Visit
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
