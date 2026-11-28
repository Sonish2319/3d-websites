import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BRAND, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative bg-mustang-950 border-t border-mustang-gold/15 text-mustang-cream-200 pt-20 pb-12 overflow-hidden">
      {/* Decorative mountain contour lines glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-32 bg-radial from-mustang-600/10 via-transparent to-transparent pointer-events-none blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="md:col-span-1 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 relative">
                <Image
                  src="/images/ui/mustang-crest.svg"
                  alt="Mustang Crest"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-serif text-2xl tracking-[0.25em] text-mustang-cream-100 font-medium">
                {BRAND.name}
              </span>
            </div>
            <p className="text-xs text-mustang-cream-300/70 leading-relaxed tracking-wide mb-6">
              Born at 2,800m in the trans-Himalayan rain shadow of Nepal. Crafted with patience,
              glacial purity, and French oak barrel refinement.
            </p>
            <div className="text-[11px] text-mustang-gold/80 tracking-widest uppercase">
              {BRAND.coordinates} · Mustang, Nepal
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-mustang-gold mb-6 font-medium">
              Navigation
            </h4>
            <ul className="space-y-3 text-xs tracking-wider">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-mustang-cream-300/80 hover:text-mustang-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Winery & Cellar Tours */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-mustang-gold mb-6 font-medium">
              Cellar & Estate
            </h4>
            <div className="text-xs text-mustang-cream-300/80 space-y-2 leading-relaxed">
              <p>Mustang Valley Viticulture</p>
              <p>Marpha & Kagbeni Terraces</p>
              <p>Mustang District, Gandaki, Nepal</p>
              <p className="pt-2 text-mustang-cream-400">concierge@mustangwine.np</p>
            </div>
          </div>

          {/* Responsible Drinking & Legal Disclaimer */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-mustang-gold mb-6 font-medium">
              Legal & Notice
            </h4>
            <div className="bg-mustang-900/80 border border-mustang-gold/20 p-4 rounded-lg">
              <p className="text-[11px] text-mustang-cream-200/90 leading-relaxed font-serif italic mb-2">
                &ldquo;{BRAND.legalWarning}&rdquo;
              </p>
              <p className="text-[10px] text-mustang-cream-400">
                You must be of legal drinking age in your country of residence to purchase or consume Mustang wine.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-mustang-stone-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-mustang-cream-400/60 gap-4">
          <div>
            © {new Date().getFullYear()} MUSTANG Wine Nepal. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-mustang-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-mustang-gold transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-mustang-gold transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
