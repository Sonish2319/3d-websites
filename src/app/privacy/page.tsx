import React from "react";
import Link from "next/link";
import { BRAND } from "@/lib/constants";

export const metadata = {
  title: "Privacy Policy | MUSTANG Nepal Himalaya",
  description: "Privacy policy and data protection commitments for MUSTANG Wine Nepal.",
};

export default function PrivacyPage() {
  return (
    <div className="w-full bg-mustang-950 text-mustang-cream-100 pt-36 pb-32">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <h1 className="font-serif text-4xl sm:text-5xl text-mustang-cream-50 font-normal mb-8">
          Privacy Policy
        </h1>
        <p className="text-xs uppercase tracking-widest text-mustang-gold mb-12 font-mono">
          Last Updated: November 2026 · MUSTANG Nepal Himalaya
        </p>

        <div className="space-y-8 text-xs sm:text-sm text-mustang-cream-200/80 leading-relaxed font-light">
          <section className="space-y-3">
            <h2 className="font-serif text-xl text-mustang-cream-100 font-medium">1. Introduction</h2>
            <p>
              MUSTANG (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the Estate&rdquo;) is dedicated to safeguarding the personal privacy of our collectors, distributor partners, and visitors. This Privacy Policy details how we handle information collected through our digital presence.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-mustang-cream-100 font-medium">2. Age Verification Information</h2>
            <p>
              In accordance with legal drinking regulations in Nepal and international export jurisdictions, our website prompts visitors to confirm their legal drinking age. We store an anonymous verification flag in your browser&apos;s local storage to prevent repetitive prompts. We do not store personally identifiable birth dates.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-mustang-cream-100 font-medium">3. Distribution & Allocation Inquiries</h2>
            <p>
              When you submit a contact or allocation request, we collect your name, corporate email address, business entity, country, and inquiry details solely to respond to your commercial request. We never sell, rent, or distribute your corporate details to third-party marketing brokers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-mustang-cream-100 font-medium">4. Contact & Inquiries</h2>
            <p>
              For privacy inquiries or data removal requests, please contact our data concierge at concierge@mustangwine.np.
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
