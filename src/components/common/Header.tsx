"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { BRAND, NAV_LINKS } from "@/lib/constants";
import { Menu, X, ShieldCheck, Volume2, VolumeX } from "lucide-react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-mustang-950/85 backdrop-blur-md py-4 border-b border-mustang-gold/15 shadow-2xl"
          : "bg-gradient-to-b from-mustang-950/90 via-mustang-950/40 to-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo & Mountain Crest */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none focus:ring-1 focus:ring-mustang-gold"
          data-cursor-label="Home"
        >
          <div className="w-8 h-8 relative transition-transform duration-500 group-hover:scale-105">
            <Image
              src="/images/ui/mustang-crest.svg"
              alt="Mustang Crest"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl tracking-[0.25em] text-mustang-cream-100 font-medium group-hover:text-mustang-gold transition-colors">
              {BRAND.name}
            </span>
            <span className="text-[9px] tracking-[0.3em] uppercase text-mustang-gold/75 -mt-0.5">
              Nepal Himalaya
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs uppercase tracking-[0.2em] transition-all relative py-1 hover:text-mustang-gold ${
                  isActive
                    ? "text-mustang-gold font-medium"
                    : "text-mustang-cream-300/80 hover:text-mustang-cream-50"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-mustang-gold" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Status Actions */}
        <div className="hidden sm:flex items-center gap-4">
          <Link
            href="/dealers"
            className="text-[11px] uppercase tracking-[0.2em] px-4 py-2 rounded-full border border-mustang-gold/40 text-mustang-cream-100 hover:border-mustang-gold hover:bg-mustang-gold/10 transition-all duration-300"
            data-cursor-label="Inquire"
          >
            Distributors
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-mustang-cream-200 hover:text-mustang-gold p-2 focus:outline-none"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[72px] bg-mustang-950/98 backdrop-blur-2xl z-40 px-8 py-12 flex flex-col justify-between border-t border-mustang-gold/20">
          <nav className="flex flex-col gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-2xl tracking-wider text-mustang-cream-100 hover:text-mustang-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="pt-8 border-t border-white/10 flex flex-col gap-4">
            <Link
              href="/dealers"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3 rounded-full bg-mustang-gold text-mustang-950 font-medium text-xs tracking-widest uppercase"
            >
              Distributor Inquiries
            </Link>
            <p className="text-[10px] text-center text-mustang-cream-400 tracking-wider">
              {BRAND.legalWarning}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
