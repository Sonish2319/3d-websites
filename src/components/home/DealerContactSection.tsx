"use client";

import React, { useState } from "react";
import { gooeyToast } from "goey-toast";
import { BRAND } from "@/lib/constants";
import { Mail, Send, Building2, MapPin, Phone } from "lucide-react";

export function DealerContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    businessType: "distributor",
    country: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      gooeyToast.error("Missing Information", {
        description: "Please complete all required fields before submitting.",
      });
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        gooeyToast.success("Inquiry Received", {
          description: "Our estate concierge will review your allocation request within 24 hours.",
          duration: 5000,
        });
        setFormData({
          name: "",
          email: "",
          businessType: "distributor",
          country: "",
          message: "",
        });
      } else {
        throw new Error(data.message || "Submission failed");
      }
    } catch {
      gooeyToast.error("Submission Failed", {
        description: "Unable to deliver inquiry. Please write directly to concierge@mustangwine.np",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="dealers"
      className="relative py-28 md:py-40 bg-mustang-950 text-mustang-cream-100 overflow-hidden border-t border-mustang-gold/15"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Estate Allocation Inquiries */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-3">
                <Building2 size={14} />
                <span>Allocation & Partnerships</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl text-mustang-cream-50 font-normal tracking-wide leading-tight mb-6">
                Boutique Allocations & Worldwide Distribution
              </h2>
              <p className="text-sm text-mustang-cream-200/80 leading-relaxed font-light mb-8">
                Due to extreme high-altitude yields, MUSTANG Nepal Himalaya produces strictly numbered,
                vintage-allocated quantities. We partner with Michelin-starred establishments, boutique
                importers, and distinguished private collectors globally.
              </p>

              <div className="space-y-4 pt-6 border-t border-mustang-stone-800 text-xs">
                <div className="flex items-start gap-3 text-mustang-cream-300">
                  <MapPin size={16} className="text-mustang-gold flex-shrink-0 mt-0.5" />
                  <span>Kagbeni & Marpha Valleys, Mustang, Gandaki, Nepal</span>
                </div>
                <div className="flex items-center gap-3 text-mustang-cream-300">
                  <Mail size={16} className="text-mustang-gold flex-shrink-0" />
                  <span>concierge@mustangwine.np</span>
                </div>
                <div className="flex items-center gap-3 text-mustang-cream-300">
                  <Phone size={16} className="text-mustang-gold flex-shrink-0" />
                  <span>+977-69-440000</span>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 rounded-xl bg-mustang-900/60 border border-mustang-gold/20">
              <span className="text-[10px] tracking-widest uppercase text-mustang-gold block mb-1">
                Responsible Viticulture
              </span>
              <p className="text-[11px] text-mustang-cream-300/70 font-light italic">
                &ldquo;{BRAND.legalWarning}&rdquo;
              </p>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7 bg-gradient-to-b from-mustang-900/80 to-mustang-950/80 border border-mustang-gold/30 rounded-2xl p-8 sm:p-12 shadow-2xl backdrop-blur-md">
            <h3 className="font-serif text-2xl text-mustang-cream-50 font-medium mb-2">
              Request Allocation or Representation
            </h3>
            <p className="text-xs text-mustang-cream-300 mb-8 font-light">
              Complete the form below to receive our technical portfolio and vintage allocation schedule.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-[11px] uppercase tracking-widest text-mustang-cream-300 block mb-2 font-medium">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Jean-Luc Dupont"
                    className="w-full bg-mustang-950/80 border border-mustang-stone-700 rounded-lg px-4 py-3 text-xs text-mustang-cream-100 placeholder:text-mustang-cream-400/40 focus:outline-none focus:border-mustang-gold transition-colors"
                  />
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-widest text-mustang-cream-300 block mb-2 font-medium">
                    Corporate Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. sommelier@estate.com"
                    className="w-full bg-mustang-950/80 border border-mustang-stone-700 rounded-lg px-4 py-3 text-xs text-mustang-cream-100 placeholder:text-mustang-cream-400/40 focus:outline-none focus:border-mustang-gold transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-[11px] uppercase tracking-widest text-mustang-cream-300 block mb-2 font-medium">
                    Organization Type
                  </label>
                  <select
                    value={formData.businessType}
                    onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                    className="w-full bg-mustang-950/80 border border-mustang-stone-700 rounded-lg px-4 py-3 text-xs text-mustang-cream-100 focus:outline-none focus:border-mustang-gold transition-colors"
                  >
                    <option value="distributor">Wine Importer / Distributor</option>
                    <option value="sommelier">Michelin Restaurant / Hotel</option>
                    <option value="retail">Boutique Wine Retailer</option>
                    <option value="collector">Private Connoisseur / Collector</option>
                    <option value="media">Wine Journalist / Press</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-widest text-mustang-cream-300 block mb-2 font-medium">
                    Country / Territory
                  </label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    placeholder="e.g. Nepal, Japan, France, USA"
                    className="w-full bg-mustang-950/80 border border-mustang-stone-700 rounded-lg px-4 py-3 text-xs text-mustang-cream-100 placeholder:text-mustang-cream-400/40 focus:outline-none focus:border-mustang-gold transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-widest text-mustang-cream-300 block mb-2 font-medium">
                  Message / Vintage Interest *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Detail your venue, requested vintage case volume, or inquiry specifics..."
                  className="w-full bg-mustang-950/80 border border-mustang-stone-700 rounded-lg px-4 py-3 text-xs text-mustang-cream-100 placeholder:text-mustang-cream-400/40 focus:outline-none focus:border-mustang-gold transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-full bg-mustang-gold hover:bg-mustang-gold-light text-mustang-950 font-medium text-xs tracking-widest uppercase transition-all duration-300 shadow-xl disabled:opacity-50 flex items-center justify-center gap-2 group"
                data-cursor-label="Submit"
              >
                {submitting ? (
                  <span>Transmitting to Mustang Estate…</span>
                ) : (
                  <>
                    <Send size={14} className="group-hover:translate-x-1 transition-transform" />
                    <span>Submit Allocation Inquiry</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
