"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { BRAND, LEGAL_AGES_BY_REGION } from "@/lib/constants";
import { gooeyToast } from "goey-toast";
import { ShieldCheck, AlertCircle } from "lucide-react";

interface AgeGateModalProps {
  minAge?: number;
  onVerified?: () => void;
}

export function AgeGateModal({ minAge = BRAND.minLegalAgeDefault, onVerified }: AgeGateModalProps) {
  const [status, setStatus] = useState<"loading" | "verified" | "underage" | "unverified">("loading");
  const [rememberMe, setRememberMe] = useState(true);
  const [selectedAge, setSelectedAge] = useState(minAge);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const stored = localStorage.getItem("mustang_age_verified");
      if (stored === "true") {
        setStatus("verified");
        onVerified?.();
      } else if (stored === "false") {
        setStatus("underage");
      } else {
        setStatus("unverified");
      }
    } catch {
      // Fallback for private browsing where localStorage might throw
      setStatus("unverified");
    }
  }, [onVerified]);

  const handleVerify = () => {
    try {
      if (rememberMe) {
        localStorage.setItem("mustang_age_verified", "true");
        localStorage.setItem("mustang_age_verified_date", new Date().toISOString());
      }
    } catch {
      // Ignore quota/private mode errors
    }

    setStatus("verified");
    gooeyToast.success("Welcome to MUSTANG", {
      description: "Taste the Himalayas. Please enjoy responsibly.",
      duration: 4000,
    });
    onVerified?.();
  };

  const handleUnderage = () => {
    try {
      localStorage.setItem("mustang_age_verified", "false");
    } catch {
      // Ignore
    }

    setStatus("underage");
    gooeyToast.warning("Access Restricted", {
      description: `You must be ${selectedAge} or older to explore Mustang Wine.`,
      duration: 5000,
    });
  };

  const handleReset = () => {
    try {
      localStorage.removeItem("mustang_age_verified");
    } catch {
      // Ignore
    }
    setStatus("unverified");
  };

  if (status === "loading" || status === "verified") {
    return null;
  }

  // Underage Screen: polite blocking screen
  if (status === "underage") {
    return (
      <div className="fixed inset-0 z-[999] bg-mustang-950 flex items-center justify-center p-6 text-center">
        <div className="max-w-md w-full bg-mustang-900 border border-mustang-gold/30 rounded-2xl p-8 shadow-2xl relative">
          <div className="w-12 h-12 mx-auto mb-4 relative opacity-60">
            <Image
              src="/images/ui/mustang-crest.svg"
              alt="Mustang Crest"
              fill
              className="object-contain"
            />
          </div>
          <AlertCircle className="w-10 h-10 text-mustang-gold mx-auto mb-4 opacity-80" />
          <h2 className="font-serif text-2xl text-mustang-cream-100 mb-3">
            Age Verification Required
          </h2>
          <p className="text-xs text-mustang-cream-300 leading-relaxed mb-6 font-light">
            We apologize, but you must be at least {selectedAge} years of age to enter and explore MUSTANG
            Nepal Himalaya Wine. In accordance with international responsible drinking regulations, access is restricted.
          </p>
          <p className="text-[11px] text-mustang-cream-400 italic mb-6">
            We look forward to welcoming you in the future.
          </p>
          <button
            onClick={handleReset}
            className="text-[11px] text-mustang-gold/70 hover:text-mustang-gold underline uppercase tracking-widest"
          >
            I made a mistake (verify again)
          </button>
        </div>
      </div>
    );
  }

  // Verification Prompt Modal
  return (
    <div className="fixed inset-0 z-[990] bg-mustang-950/85 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-gradient-to-b from-mustang-900/95 to-mustang-950/95 border border-mustang-gold/30 rounded-2xl p-8 sm:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.8)] relative overflow-hidden text-center">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-mustang-600/20 blur-3xl rounded-full pointer-events-none" />

        <div className="w-12 h-12 mx-auto mb-5 relative">
          <Image
            src="/images/ui/mustang-crest.svg"
            alt="Mustang Crest"
            fill
            className="object-contain"
          />
        </div>

        <span className="text-[10px] tracking-[0.4em] uppercase text-mustang-gold font-medium mb-1 block">
          Nepal Himalaya · 2,800m
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl text-mustang-cream-50 font-normal tracking-wide mb-3">
          MUSTANG
        </h2>

        <p className="text-xs text-mustang-cream-200/80 leading-relaxed mb-6 max-w-sm mx-auto font-light">
          Welcome to Mustang Nepal Himalaya Premium Wine. Please verify your legal drinking age to enter our digital estate.
        </p>

        {/* Region / Age Selector Config */}
        <div className="mb-6 flex items-center justify-center gap-2 text-xs text-mustang-cream-300">
          <span>Minimum legal age:</span>
          <select
            value={selectedAge}
            onChange={(e) => setSelectedAge(Number(e.target.value))}
            className="bg-mustang-800 border border-mustang-gold/40 rounded px-2 py-1 text-mustang-gold focus:outline-none focus:border-mustang-gold text-xs"
            aria-label="Select legal age"
          >
            <option value={18}>18+ (Nepal / UK / International)</option>
            <option value={20}>20+ (Japan)</option>
            <option value={21}>21+ (United States / India)</option>
          </select>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
          <button
            onClick={handleVerify}
            className="flex-1 py-3 px-6 rounded-full bg-mustang-gold hover:bg-mustang-gold-light text-mustang-950 font-medium text-xs tracking-widest uppercase transition-all duration-300 shadow-lg hover:shadow-mustang-gold/20 flex items-center justify-center gap-2 group"
            data-cursor-label="Enter"
          >
            <ShieldCheck size={16} className="text-mustang-950 group-hover:scale-110 transition-transform" />
            I am {selectedAge} or older
          </button>
          <button
            onClick={handleUnderage}
            className="py-3 px-6 rounded-full border border-mustang-cream-400/30 hover:border-mustang-cream-200 text-mustang-cream-300 hover:text-mustang-cream-100 text-xs tracking-widest uppercase transition-colors"
          >
            I am under {selectedAge}
          </button>
        </div>

        {/* Remember choice checkbox */}
        <label className="flex items-center justify-center gap-2 text-[11px] text-mustang-cream-400/70 select-none cursor-pointer">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="rounded border-mustang-stone-700 bg-mustang-900 text-mustang-gold focus:ring-0 focus:outline-none"
          />
          Remember my choice on this device
        </label>

        <p className="text-[10px] text-mustang-cream-400/50 mt-6 tracking-wide">
          {BRAND.legalWarning}
        </p>
      </div>
    </div>
  );
}
