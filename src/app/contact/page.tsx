import React from "react";
import { DealerContactSection } from "@/components/home/DealerContactSection";
import { BRAND } from "@/lib/constants";
import { Mail } from "lucide-react";

export const metadata = {
  title: "Contact & Allocation | MUSTANG Nepal Himalaya",
  description:
    "Connect with MUSTANG Nepal Himalaya for boutique wine allocations, distributor partnerships, and estate inquiries.",
};

export default function ContactPage() {
  return (
    <div className="w-full bg-mustang-950 text-mustang-cream-100 pt-28 md:pt-36">
      <div className="max-w-7xl mx-auto px-6 md:px-12 pb-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-3">
            <Mail size={14} />
            <span>Mustang Estate Concierge</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-mustang-cream-50 font-normal tracking-wide">
            Contact &amp; Allocations
          </h1>
          <p className="mt-5 text-sm sm:text-base text-mustang-cream-200/80 leading-relaxed font-light">
            {BRAND.description} Reach our estate team in Kagbeni &amp; Marpha for private collector
            allocations, hospitality placements, and international distribution.
          </p>
        </div>
      </div>

      <DealerContactSection />
    </div>
  );
}
