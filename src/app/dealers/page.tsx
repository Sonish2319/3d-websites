import React from "react";
import { DealerContactSection } from "@/components/home/DealerContactSection";
import { BRAND } from "@/lib/constants";
import { Globe, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Distributors & Allocation | MUSTANG Nepal Himalaya",
  description: "Worldwide allocation inquiries and distributor network for MUSTANG Nepal Himalaya premium wine.",
};

const DISTRIBUTION_TERRITORIES = [
  { region: "Nepal & South Asia", status: "Active Allocation", contact: "nepal@mustangwine.np" },
  { region: "United Kingdom & Europe", status: "Selective Distribution", contact: "europe@mustangwine.np" },
  { region: "Japan & East Asia", status: "Boutique Importers", contact: "asia@mustangwine.np" },
  { region: "North America", status: "Vintage Allocation Waitlist", contact: "americas@mustangwine.np" },
];

export default function DealersPage() {
  return (
    <div className="w-full bg-mustang-950 text-mustang-cream-100 pt-36 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-3">
            <Globe size={14} />
            <span>Global Distribution</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-mustang-cream-50 font-normal tracking-wide">
            Dealers & Allocation
          </h1>
          <p className="mt-6 text-sm sm:text-base text-mustang-cream-200/80 leading-relaxed font-light">
            Due to our high-altitude vineyard terrain, yields are strictly limited per vintage.
            We partner with licensed importers, certified sommeliers, and luxury hospitality venues.
          </p>
        </div>

        {/* Territory Status Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {DISTRIBUTION_TERRITORIES.map((t, i) => (
            <div key={i} className="bg-mustang-900 border border-mustang-gold/20 p-6 rounded-2xl">
              <span className="text-[10px] tracking-widest uppercase text-mustang-gold block mb-2 font-mono">
                {t.status}
              </span>
              <h3 className="font-serif text-lg text-mustang-cream-100 mb-2">{t.region}</h3>
              <p className="text-xs text-mustang-cream-400 font-mono">{t.contact}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Embedded Form Component */}
      <DealerContactSection />
    </div>
  );
}
