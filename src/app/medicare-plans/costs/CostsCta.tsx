"use client";

import { Phone } from "lucide-react";
import ZipFormModal from "@/components/ZipFormModal";
import { trackPhoneClick } from "@/lib/analytics";

export default function CostsCta() {
  return (
    <div className="bg-gradient-to-br from-green-700 to-green-900 rounded-2xl p-8 md:p-10 text-white text-center">
      <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ fontFamily: "'Merriweather', serif" }}>
        Get a Personalized Cost Estimate
      </h2>
      <p className="text-green-100 mb-6 max-w-xl mx-auto">
        Your actual Medicare costs depend on your location, health, medications, and income. Our licensed agents can give you a personalized cost breakdown at no charge.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <a
          href="tel:+18883358996"
          data-invoca-phone-number="18883358996"
          onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "costs" })}
          className="invoca-phone inline-flex items-center gap-2 bg-white text-green-700 font-semibold px-6 py-3 rounded-lg hover:bg-green-50 transition-colors"
        >
          <Phone className="w-4 h-4" aria-hidden="true" /> Call (888) 335-8996
        </a>
        <ZipFormModal
          coverageType="ms"
          triggerLabel="Compare All Plans"
          triggerClassName="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-colors border border-white/30"
          pageSection="costs"
          triggerId="compare-all-plans-costs"
          ctaName="compare_all_plans_footer"
        />
      </div>
    </div>
  );
}
