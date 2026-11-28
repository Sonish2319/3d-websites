import React from "react";
import Link from "next/link";
import { BRAND } from "@/lib/constants";

export const metadata = {
  title: "Cookie Policy | MUSTANG Nepal Himalaya",
  description: "Information regarding cookie and local storage usage on MUSTANG Wine Nepal.",
};

export default function CookiesPage() {
  return (
    <div className="w-full bg-mustang-950 text-mustang-cream-100 pt-36 pb-32">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <h1 className="font-serif text-4xl sm:text-5xl text-mustang-cream-50 font-normal mb-8">
          Cookie & Local Storage Policy
        </h1>
        <p className="text-xs uppercase tracking-widest text-mustang-gold mb-12 font-mono">
          Last Updated: November 2026 · MUSTANG Nepal Himalaya
        </p>

        <div className="space-y-8 text-xs sm:text-sm text-mustang-cream-200/80 leading-relaxed font-light">
          <section className="space-y-3">
            <h2 className="font-serif text-xl text-mustang-cream-100 font-medium">1. Essential Local Storage Items</h2>
            <p>
              We utilize minimal client-side browser storage strictly for necessary operational and legal compliance purposes:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-mustang-cream-300">
              <li>
                <strong className="text-mustang-cream-100">mustang_age_verified:</strong> Stores your confirmation of legal drinking age so you do not need to re-verify on every subsequent page view.
              </li>
              <li>
                <strong className="text-mustang-cream-100">mustang_loader_shown:</strong> Stores a session flag indicating that the initial cinematic wine-glass pouring preloader has already completed during your current session.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-mustang-cream-100 font-medium">2. No Third-Party Tracking Cookies</h2>
            <p>
              Our website does not employ third-party surveillance, advertising retargeting, or invasive cross-site tracking cookies.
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
