import React from "react";
import Link from "next/link";
import { BRAND } from "@/lib/constants";
import { ArrowRight, Building2 } from "lucide-react";

export function AllocationBanner() {
  return (
    <section className="relative py-24 md:py-32 bg-mustang-950 text-mustang-cream-100 border-t border-mustang-gold/15 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-4">
          <Building2 size={14} />
          <span>Allocation &amp; Partnerships</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl text-mustang-cream-50 font-normal tracking-wide leading-tight mb-6">
          Boutique Allocations &amp; Worldwide Distribution
        </h2>
        <p className="text-sm sm:text-base text-mustang-cream-200/80 leading-relaxed font-light max-w-2xl mx-auto mb-10">
          Due to extreme high-altitude yields, {BRAND.name} Nepal Himalaya produces strictly numbered,
          vintage-allocated quantities. Connect with our estate concierge in Kagbeni &amp; Marpha.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-3 py-4 px-9 rounded-full bg-mustang-gold hover:bg-mustang-gold-light text-mustang-950 font-medium text-xs tracking-widest uppercase transition-all duration-300 shadow-xl group"
          data-cursor-label="Inquire"
        >
          <span>Contact &amp; Allocation Inquiries</span>
          <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
