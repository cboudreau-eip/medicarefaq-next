"use client";
import Link from "next/link";

/**
 * Medigap by Carrier Index Page
 * Route: /medicare-supplement-plans/medigap-by-carrier
 */

import { useEffect } from "react";
import { Shield, ChevronDown, Phone, ArrowRight, Star, Globe, Building2 } from "lucide-react";
import { CARRIER_DATA } from "@/lib/medigap-carrier-data";
import { trackPhoneClick } from "@/lib/analytics";

const PRICING_BADGE: Record<string, { label: string; color: string }> = {
  quote: { label: "Personal Quote", color: "bg-blue-100 text-blue-700 border-blue-200" },
  budget: { label: "Budget-Friendly", color: "bg-green-100 text-green-700 border-green-200" },
  mid: { label: "Mid-Range", color: "bg-blue-100 text-blue-700 border-blue-200" },
  premium: { label: "Premium", color: "bg-purple-100 text-purple-700 border-purple-200" },
};

export default function PageContent() {

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const topCarriers = CARRIER_DATA.filter((c) => ["mutual-of-omaha-medigap-plans", "aetna-medicare-supplement-plans", "humana-medigap-plans", "united-healthcare-medigap-plans"].includes(c.slug));
  const otherCarriers = CARRIER_DATA.filter((c) => !topCarriers.includes(c));

  return (
    <article className="min-h-screen bg-white">

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 pt-8 pb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-teal-400 rounded-full blur-3xl" />
        </div>
        <div className="container relative z-10">
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-6 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronDown className="w-3 h-3 rotate-[-90deg]" aria-hidden="true" />
            <Link href="/medicare-supplement-plans" className="hover:text-white transition-colors">Medicare Supplement</Link>
            <ChevronDown className="w-3 h-3 rotate-[-90deg]" aria-hidden="true" />
            <span className="text-teal-400">By Carrier</span>
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 max-w-3xl" style={{ fontFamily: "'Merriweather', serif" }}>
            Medigap Plans by Carrier
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mb-8">
            Compare Medicare Supplement plans from {CARRIER_DATA.length} top-rated insurance carriers. All plans are federally standardized - the only difference is the price.
          </p>
          <a href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "medigap_by_carrier" })} className="invoca-phone inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
            <Phone className="w-4 h-4" aria-hidden="true" /> Compare Rates Free
          </a>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-5xl">

          {/* Key reminder */}
          <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl mb-12 flex items-start gap-3">
            <Shield className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-blue-900 mb-1">All Medigap Plans Are Federally Standardized</p>
              <p className="text-sm text-blue-800">
                A Plan G from Mutual of Omaha offers identical benefits to a Plan G from Aetna, Humana, or any other carrier. The only difference between carriers is the monthly premium. This means shopping for the best price is the single most effective way to save money on Medigap.
              </p>
            </div>
          </div>

          {/* Top-rated carriers */}
          <p className="text-slate-600 leading-relaxed mb-8">
            Considering Aetna for Plan G? Our <Link href="/medicare-supplement-plans/medigap-by-carrier/aetna-medicare-supplement-plans/plan-g/" className="text-teal-700 underline font-semibold">dedicated Aetna Plan G guide</Link> explains coverage, pricing, discounts, and what to check before applying. Compare another option in our <Link href="/medicare-supplement-plans/medigap-by-carrier/mutual-of-omaha-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">Mutual of Omaha Plan G guide</Link>, including household discounts and enrollment considerations. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/united-healthcare-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">AARP/UnitedHealthcare Plan G guide</Link> covers membership, premiums, discounts, and wellness extras. See our <Link href="/medicare-supplement-plans/medigap-by-carrier/humana-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">Humana Plan G guide</Link> for coverage, enrollment discounts, and quote comparisons. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/cigna-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">HealthSpring (formerly Cigna) Plan G guide</Link> explains the rebrand, discount conditions, and high-deductible option. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/medico-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">Wellabe (Medico) Plan G guide</Link> explains underwriting companies, household discount differences, and what to verify in a quote. See our <Link href="/medicare-supplement-plans/medigap-by-carrier/bankers-fidelity-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">Bankers Fidelity Plan G guide</Link> for issuer details, coverage, availability, and quote comparisons. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/united-american-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">United American Plan G guide</Link> compares standard and high-deductible coverage and explains how this insurer differs from UnitedHealthcare. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/state-farm-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">State Farm Plan G guide</Link> explains benefits, agent quotes, availability, and enrollment. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/anthem-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">Anthem Plan G guide</Link> explains standard coverage, SELECT hospital rules, and state-specific extras. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/aflac-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">Aflac Plan G guide</Link> explains Tier One underwriting, Aetna administration, discount questions, and renewal costs. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/physicians-mutual-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">Physicians Mutual Plan G guide</Link> compares standard coverage with the Innovative deductible arrangement. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/ace-chubb-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">ACE/Chubb Plan G guide</Link> explains coverage, quote comparisons, and the ACE/INA insurer distinction.
          </p>
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
              Top-Rated Carriers
            </h2>
            <div className="grid md:grid-cols-2 gap-5">
              {topCarriers.map((carrier) => {
                const badge = PRICING_BADGE[carrier.pricingTier];
                return (
                  <Link
                    key={carrier.slug}
                    href={`/medicare-supplement-plans/medigap-by-carrier/${carrier.slug}`}
                    className="block p-6 border border-slate-200 rounded-xl hover:border-teal-400 hover:shadow-md transition-all group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-slate-900 group-hover:text-teal-700 transition-colors">{carrier.slug === "bankers-fidelity-medigap-plans" ? "Bankers Fidelity review" : carrier.shortName}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">Est. {carrier.founded} · {carrier.hq}</p>
                      </div>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${badge.color}`}>{badge.label}</span>
                    </div>
                    <div className="flex items-center gap-3 mb-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-500" aria-hidden="true" /> {carrier.amBestRating}</span>
                      <span className="flex items-center gap-1"><Globe className="w-3 h-3 text-blue-500" aria-hidden="true" /> {carrier.review ? "Confirm availability" : `${carrier.statesAvailable} states`}</span>
                    </div>
                    <p className="text-sm text-slate-600 line-clamp-2 mb-3">{carrier.overview.split(".")[0]}.</p>
                    <div className="flex items-center gap-1 text-teal-700 font-semibold text-sm">
                      View Plans <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* All other carriers */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
              All Carriers
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...topCarriers, ...otherCarriers].map((carrier) => {
                const badge = PRICING_BADGE[carrier.pricingTier];
                return (
                  <Link
                    key={carrier.slug}
                    href={`/medicare-supplement-plans/medigap-by-carrier/${carrier.slug}`}
                    className="block p-4 border border-slate-200 rounded-xl hover:border-teal-400 hover:shadow-sm transition-all group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-slate-800 group-hover:text-teal-700 transition-colors text-sm">{carrier.slug === "bankers-fidelity-medigap-plans" ? "Bankers Fidelity review" : carrier.shortName}</h3>
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full border ${badge.color}`}>{badge.label}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-500 mb-2">
                      <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-500" aria-hidden="true" /> {carrier.amBestRating}</span>
                      <span className="flex items-center gap-1"><Globe className="w-3 h-3 text-blue-500" aria-hidden="true" /> {carrier.review ? "Confirm availability" : `${carrier.statesAvailable} states`}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {carrier.popularPlans.map((p) => (
                        <span key={p} className="text-[10px] font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">Plan {p}</span>
                      ))}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <div className="p-8 bg-gradient-to-br from-blue-900 to-slate-900 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-3">Not Sure Which Carrier to Choose?</h3>
            <p className="text-slate-300 mb-6 max-w-2xl">
              Our licensed Medicare agents compare rates from all major carriers at no cost to you. We'll help you find the best plan and price for your specific situation.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "medigap_by_carrier" })} className="invoca-phone inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                <Phone className="w-4 h-4" aria-hidden="true" /> Call (888) 335-8996
              </a>
              <Link href="/medicare-supplement-plans/compare" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-colors border border-white/20">
                Compare All Plans <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      </article>
  );
}
