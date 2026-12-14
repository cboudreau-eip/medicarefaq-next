"use client";

import { Phone } from "lucide-react";
import ZipFormModal from "@/components/ZipFormModal";
import { trackPhoneClick } from "@/lib/analytics";

export default function CostsCta() {
  return (
    <div className="rounded-xl border-l-4 border-[#0D9488] bg-[#1B2A4A] p-6 sm:p-8 shadow-sm">
      <h2 className="text-2xl font-bold text-white mb-3">
        Get a Personalized Cost Estimate
      </h2>
      <p className="text-white/90 leading-relaxed mb-5">
        Your actual Medicare costs depend on your location, health, medications, and income. Our licensed agents can give you a personalized cost breakdown at no charge.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <ZipFormModal
          coverageType="ms"
          triggerLabel="Compare All Plans"
          triggerClassName="w-full sm:w-auto rounded-lg bg-[#F97316] hover:bg-[#EA580C] px-6 py-3 font-bold text-white transition-colors"
          pageSection="costs"
          triggerId="compare-all-plans-costs"
          ctaName="compare_all_plans_footer"
        />
        <a
          href="tel:+18883358996"
          data-invoca-phone-number="18883358996"
          onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "costs" })}
          className="invoca-phone inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-4 py-2.5 font-semibold text-white hover:bg-white/10 transition-colors"
        >
          <Phone className="w-4 h-4" aria-hidden="true" /> Call (888) 335-8996
        </a>
      </div>
    </div>
  );
}
