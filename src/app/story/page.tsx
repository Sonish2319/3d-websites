import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BRAND, TERROIR_STATS } from "@/lib/constants";
import { Mountain, Wind, Sun, Compass } from "lucide-react";

export const metadata = {
  title: "Origin & Terroir | MUSTANG Nepal Himalaya",
  description: "Discover the high-altitude terroir of Mustang, Nepal. Situated at 2,800m in the rain shadow of Annapurna and Dhaulagiri.",
};

export default function StoryPage() {
  return (
    <div className="w-full bg-mustang-950 text-mustang-cream-100 pt-36 pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-3">
            <Compass size={14} />
            <span>The Himalayan Sanctuary</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-mustang-cream-50 font-normal tracking-wide">
            Origin & Terroir
          </h1>
          <p className="mt-6 text-sm sm:text-base text-mustang-cream-200/80 leading-relaxed font-light">
            In the northern trans-Himalayan reaches of Nepal lies Mustang—a high-altitude desert kingdom
            shielded from southern monsoons by the colossal Annapurna and Dhaulagiri mountain massifs.
          </p>
        </div>

        {/* Hero Terroir Imagery */}
        <div className="relative aspect-[21/9] rounded-3xl overflow-hidden border border-mustang-gold/25 mb-20 shadow-2xl">
          <Image
            src="/images/hero/mustang-lifestyle.jpg"
            alt="Mustang high altitude landscape"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-mustang-950 via-mustang-950/20 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-mustang-gold font-mono">
                {BRAND.coordinates}
              </span>
              <h3 className="font-serif text-2xl text-mustang-cream-100">
                Kagbeni Valley & Kali Gandaki Canyon
              </h3>
            </div>
            <span className="text-xs tracking-widest uppercase px-3 py-1 rounded-full bg-mustang-950/80 text-mustang-cream-200 border border-mustang-gold/30">
              Altitude: 2,800m / 9,186ft
            </span>
          </div>
        </div>

        {/* Narrative Deep Dive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          <div className="lg:col-span-7 space-y-6 text-sm sm:text-base text-mustang-cream-200/80 leading-relaxed font-light">
            <h2 className="font-serif text-3xl text-mustang-cream-50 font-normal">
              The Trans-Himalayan Rain Shadow
            </h2>
            <p>
              While southern Nepal experiences heavy monsoon rainfall between June and September,
              Mustang remains arid and dry. The colossal Himalayan wall forces all clouds to shed their moisture
              on the southern slopes, leaving Mustang with under 250 millimeters of precipitation annually.
            </p>
            <p>
              This arid climate prevents fungal diseases and grape rot organically. Strong diurnal temperature
              swings—warm sunny afternoons reaching 24°C dropping precipitously to near-freezing nights—slow down
              grape ripening, preserving aromatic freshness, vibrant natural acidity, and deep color concentration.
            </p>
            <p>
              The legendary Kali Gandaki winds blow fiercely up the gorge every afternoon, naturally cooling the canopy
              and maintaining pristine conditions across our terraced plots.
            </p>
          </div>

          <div className="lg:col-span-5 bg-mustang-900 border border-mustang-gold/25 p-8 rounded-2xl space-y-6">
            <h3 className="font-serif text-xl text-mustang-cream-100 border-b border-mustang-stone-800 pb-4">
              Key Terroir Pillars
            </h3>
            {TERROIR_STATS.map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="font-serif text-2xl text-mustang-gold font-light">{stat.value}</span>
                <span className="text-xs uppercase tracking-widest text-mustang-cream-100 font-medium">{stat.label}</span>
                <span className="text-xs text-mustang-cream-400 mt-1">{stat.detail}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-8 border-t border-mustang-stone-800">
          <Link
            href="/craft"
            className="inline-flex items-center gap-3 py-3 px-8 rounded-full bg-mustang-gold text-mustang-950 font-medium text-xs tracking-widest uppercase hover:bg-mustang-gold-light transition-all"
          >
            <span>Discover Our Crafting Philosophy</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
