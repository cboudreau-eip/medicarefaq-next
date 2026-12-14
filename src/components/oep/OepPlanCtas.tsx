"use client";

import { Phone } from "lucide-react";
import ZipFormModal from "@/components/ZipFormModal";
import { trackPhoneClick } from "@/lib/analytics";

// Preserve the original article templates' analytics keys for historical reporting.
const placements = {
  blog_post: {
    title: "Have Medicare questions?",
    description: "Our licensed Medicare agents are available to help you find the right coverage.",
    label: "Compare Rates",
    triggerId: "compare-plans-blog-post",
    ctaName: "compare_plans_footer",
  },
  faq_simple: {
    title: "Need Help Understanding Your Medicare Options?",
    description: "Our licensed Medicare experts can help you find the right coverage for your needs.",
    label: "Compare Plans",
    triggerId: "compare-plans-faq-simple",
    ctaName: "compare_plans_footer",
  },
  costs: {
    title: "Get a Personalized Cost Estimate",
    description: "Your actual Medicare costs depend on your location, health, medications, and income. Our licensed agents can give you a personalized cost breakdown at no charge.",
    label: "Compare All Plans",
    triggerId: "compare-all-plans-costs",
    ctaName: "compare_all_plans_footer",
  },
} as const;

type Placement = { pageSection: keyof typeof placements };

function AgentPhone({ pageSection, compact = false }: Placement & { compact?: boolean }) {
  return (
    <a
      href="tel:+18883358996"
      data-invoca-phone-number="18883358996"
      onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: pageSection })}
      className={compact
        ? "invoca-phone whitespace-nowrap font-semibold"
        : "invoca-phone inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-4 py-2.5 font-semibold text-white hover:bg-white/10 transition-colors"}
    >
      {!compact && <><Phone className="w-4 h-4" aria-hidden="true" /> Call </>}(888) 335-8996
    </a>
  );
}

// The original desktop sidebar phone link now sits inside the guide's quick answer.
export function OepAgentHelp({ pageSection }: Placement) {
  return (
    <div className="hidden lg:block mt-4 text-sm">
      Speak with a licensed Medicare agent at <AgentPhone pageSection={pageSection} compact />.
    </div>
  );
}

export function OepClosingCta({ pageSection }: Placement) {
  const cta = placements[pageSection];
  return (
    <section className="mx-auto max-w-[920px] px-5 min-[601px]:px-6 pb-10">
      <div className="rounded-xl border-l-4 border-[#0D9488] bg-[#1B2A4A] p-6 sm:p-8 shadow-sm">
        <h2 className="text-2xl font-bold text-white mb-3">{cta.title}</h2>
        <p className="text-white/90 leading-relaxed mb-5">{cta.description}</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ZipFormModal
            coverageType="ms"
            triggerLabel={cta.label}
            triggerClassName="w-full sm:w-auto rounded-lg bg-[#F97316] hover:bg-[#EA580C] px-6 py-3 font-bold text-white transition-colors"
            pageSection={pageSection}
            triggerId={cta.triggerId}
            ctaName={cta.ctaName}
          />
          <AgentPhone pageSection={pageSection} />
        </div>
      </div>
    </section>
  );
}
