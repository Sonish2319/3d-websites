import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Calendar, Clock, Plane, Compass } from "lucide-react";

export const metadata = {
  title: "Cellar Visit & Tasting Room | MUSTANG Nepal Himalaya",
  description: "Experience high-altitude wine tasting in Mustang, Nepal. Private estate tours, barrel tastings, and mountain flights to Jomsom.",
};

export default function VisitPage() {
  return (
    <div className="w-full bg-mustang-950 text-mustang-cream-100 pt-36 pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-3">
            <Compass size={14} />
            <span>Estate Journey</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-mustang-cream-50 font-normal tracking-wide">
            Visit The Estate
          </h1>
          <p className="mt-6 text-sm sm:text-base text-mustang-cream-200/80 leading-relaxed font-light">
            Journey to 2,800m altitude where the sacred peaks of Nilgiri and Dhaulagiri tower above ancient
            terraced vineyards. We welcome collectors and enthusiasts for bespoke cellar visits and tastings by prior appointment.
          </p>
        </div>

        {/* Travel & Experience Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          <div className="bg-mustang-900/80 border border-mustang-gold/25 p-8 rounded-2xl flex flex-col justify-between">
            <div>
              <Plane className="w-8 h-8 text-mustang-gold mb-4" />
              <h3 className="font-serif text-xl text-mustang-cream-100 mb-2">Arrival via Jomsom</h3>
              <p className="text-xs text-mustang-cream-300 leading-relaxed font-light">
                Scheduled morning mountain flights connect Pokhara to Jomsom Airport (JMO) in 20 breathtaking minutes,
                flying directly through the deepest gorge on Earth.
              </p>
            </div>
            <span className="text-[10px] tracking-widest uppercase text-mustang-gold mt-6 block">
              20 Min Flight from Pokhara
            </span>
          </div>

          <div className="bg-mustang-900/80 border border-mustang-gold/25 p-8 rounded-2xl flex flex-col justify-between">
            <div>
              <Clock className="w-8 h-8 text-mustang-gold mb-4" />
              <h3 className="font-serif text-xl text-mustang-cream-100 mb-2">Private Cellar Tasting</h3>
              <p className="text-xs text-mustang-cream-300 leading-relaxed font-light">
                Guided walkthrough of our underground stone barrel room followed by a tutored tasting of current
                vintage allocations alongside local alpine charcuterie.
              </p>
            </div>
            <span className="text-[10px] tracking-widest uppercase text-mustang-gold mt-6 block">
              Approx. 2.5 Hours
            </span>
          </div>

          <div className="bg-mustang-900/80 border border-mustang-gold/25 p-8 rounded-2xl flex flex-col justify-between">
            <div>
              <Calendar className="w-8 h-8 text-mustang-gold mb-4" />
              <h3 className="font-serif text-xl text-mustang-cream-100 mb-2">Optimal Visiting Seasons</h3>
              <p className="text-xs text-mustang-cream-300 leading-relaxed font-light">
                Autumn harvest (September – November) offers crisp mountain light and golden vineyards.
                Spring (March – May) features blossoming orchards against pure snow peaks.
              </p>
            </div>
            <span className="text-[10px] tracking-widest uppercase text-mustang-gold mt-6 block">
              Spring & Autumn Preferred
            </span>
          </div>
        </div>

        {/* Appointment Inquiry Card */}
        <div className="bg-gradient-to-r from-mustang-900 via-mustang-950 to-mustang-900 border border-mustang-gold/30 rounded-3xl p-8 sm:p-14 text-center max-w-2xl mx-auto shadow-2xl">
          <h2 className="font-serif text-2xl sm:text-3xl text-mustang-cream-50 font-normal mb-3">
            Schedule a Private Visit
          </h2>
          <p className="text-xs sm:text-sm text-mustang-cream-300 font-light leading-relaxed mb-8">
            Due to the boutique nature of our facilities, all estate and cellar tours are strictly by appointment.
            Please submit your travel dates at least 14 days in advance.
          </p>
          <Link
            href="/dealers"
            className="py-3 px-8 rounded-full bg-mustang-gold text-mustang-950 font-medium text-xs tracking-widest uppercase hover:bg-mustang-gold-light transition-all shadow-xl"
          >
            Contact Estate Concierge
          </Link>
        </div>
      </div>
    </div>
  );
}
