import React from "react";
import Link from "next/link";
import { BRAND } from "@/lib/constants";

export const metadata = {
  title: "Terms of Service | MUSTANG Nepal Himalaya",
  description: "Terms of service and legal notice for MUSTANG Wine Nepal.",
};

export default function TermsPage() {
  return (
    <div className="w-full bg-mustang-950 text-mustang-cream-100 pt-36 pb-32">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <h1 className="font-serif text-4xl sm:text-5xl text-mustang-cream-50 font-normal mb-8">
          Terms of Service
        </h1>
        <p className="text-xs uppercase tracking-widest text-mustang-gold mb-12 font-mono">
          Last Updated: November 2026 · MUSTANG Nepal Himalaya
        </p>

        <div className="space-y-8 text-xs sm:text-sm text-mustang-cream-200/80 leading-relaxed font-light">
          <section className="space-y-3">
            <h2 className="font-serif text-xl text-mustang-cream-100 font-medium">1. Legal Drinking Age Requirement</h2>
            <p>
              By accessing this website, you explicitly warrant that you are of legal drinking age in the country from which you are accessing the site (minimum 18 years in Nepal and the United Kingdom; 20 years in Japan; 21 years in the United States and India). If you are under the legal drinking age, you must exit this website immediately.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-mustang-cream-100 font-medium">2. Responsible Consumption</h2>
            <p>
              MUSTANG advocates for responsible wine appreciation. Excessive alcohol consumption is detrimental to health. Please enjoy in moderation. Never consume alcohol before driving or operating machinery.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-mustang-cream-100 font-medium">3. Intellectual Property</h2>
            <p>
              All trademarks, photographic assets, label typography, mountain crest emblems, and editorial prose contained herein are the exclusive intellectual property of MUSTANG Nepal Himalaya. Reproduction without prior written authorization is prohibited.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-mustang-stone-800 text-xs text-mustang-cream-400">
          <Link href="/" className="text-mustang-gold hover:underline">
            ← Return to MUSTANG Home
          </Link>
        </div>
      </div>
    </div>
  );
}
