"use client";
import Link from "next/link";

/**
 * Medicare Supplement Plans 2027 Page
 * Route: /medicare-supplement-plans/medicare-supplement-plans-2026
 */

import { useEffect } from "react";
import { Shield, ChevronDown, Phone, ArrowRight, TrendingUp, DollarSign, AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { trackPhoneClick, trackCtaClick } from "@/lib/analytics";
import ZipFormModal from "@/components/ZipFormModal";

const COST_CHANGES_2027 = [
  { item: "Part A deductible", value2026: "$1,736", value2027: "$1,776", change: "+$40", impact: "Per inpatient benefit period. Standard Plans G and N cover this deductible." },
  { item: "Part B deductible", value2026: "$283", value2027: "$292", change: "+$9", impact: "Annual amount. Standard Plans G and N leave it to you." },
  { item: "High-deductible F and G", value2026: "$2,950", value2027: "$3,050", change: "+$100", impact: "Annual qualifying expenses before the policy pays. Premiums do not count." },
  { item: "Plan K annual limit", value2026: "$8,000", value2027: "$8,360", change: "+$360", impact: "Plan K pays 100% of covered services after you meet both this limit and the annual Part B deductible." },
  { item: "Plan L annual limit", value2026: "$4,000", value2027: "$4,180", change: "+$180", impact: "Plan L also requires you to meet the annual Part B deductible before full coverage." },
  { item: "Skilled nursing days 21–100", value2026: "$217", value2027: "$222", change: "+$5", impact: "Daily coinsurance for covered days. Standard Plans G and N cover it." },
];

const POPULAR_PLANS_2027 = [
  {
    letter: "G",
    slug: "plan-g",
    label: "Standard",
    labelColor: "bg-teal-500",
    cost: "Part B deductible: $292",
    summary: "Covers the Part A deductible and most Part B cost sharing, including excess charges.",
  },
  {
    letter: "N",
    slug: "plan-n",
    label: "Copays",
    labelColor: "bg-green-500",
    cost: "Some office visits: up to $20",
    summary: "You pay the Part B deductible and possible copays, including up to $50 for an emergency visit without inpatient admission. Excess charges are excluded.",
  },
  {
    letter: "HD-G",
    slug: "high-deductible-plan-g",
    label: "High deductible",
    labelColor: "bg-emerald-600",
    cost: "Annual deductible: $3,050",
    summary: "Compare the premium savings with the expenses you would pay before benefits begin.",
  },
];

const WHAT_CHANGED = [
  {
    title: "Eligibility for Plans C and F",
    desc: "People first eligible for Medicare on or after January 1, 2020 cannot buy Plan C or F. Existing policyholders can keep their coverage.",
  },
  {
    title: "How standard Plan G works",
    desc: "Plan G pays the Part A hospital deductible. You still pay the annual Part B deductible, premiums and costs for excluded services.",
  },
  {
    title: "High-deductible plans",
    desc: "The high deductible rises $100 to $3,050. Plan G counts your Part B deductible toward that amount but does not reimburse it.",
  },
  {
    title: "Premium Increases Vary by Insurer",
    desc: "Insurers can charge different amounts for the same standardized benefits. Request quotes for the same ZIP code, start date and plan type.",
  },
];

export default function PageContent() {

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <article className="min-h-screen bg-white">

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 pt-8 pb-16 overflow-hidden">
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
            <span className="text-teal-400">Plans 2027</span>
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
            <span className="text-xs font-bold text-white uppercase tracking-wider px-3 py-1 rounded-full bg-teal-600">
              2027 Update
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 max-w-3xl" style={{ fontFamily: "'Merriweather', serif" }}>
            Medicare Supplement Plans 2027
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mb-8">
            Updated deductibles, out-of-pocket maximums, and what's changed for Medigap plans in 2027.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "medicare_supplement_plans_2026" })} className="invoca-phone inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
              <Phone className="w-4 h-4" aria-hidden="true" /> Compare 2027 Rates
            </a>
            <Link href="/medicare-supplement-plans/compare" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-colors border border-white/20">
              Compare All Plans <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-4xl">

          {/* Key 2027 Numbers */}
          <div className="mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-3" style={{ fontFamily: "'Merriweather', serif" }}>
              Key 2027 Medicare Cost Numbers
            </h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              CMS adjusts Medicare cost-sharing amounts annually. These changes directly affect what Medigap plans cover and what you pay out of pocket.
            </p>
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <div className="bg-slate-900 text-white grid grid-cols-[minmax(0,1fr)_3rem_3rem_3rem] gap-1 sm:grid-cols-[minmax(0,1fr)_5rem_5rem_5rem] sm:gap-4 px-2 sm:px-4 py-3">
                <span className="text-xs font-bold uppercase tracking-wider">Cost Item</span>
                <span className="text-xs font-bold uppercase tracking-wider text-center">2026</span>
                <span className="text-xs font-bold uppercase tracking-wider text-center">2027</span>
                <span className="text-xs font-bold uppercase tracking-wider text-center">Change</span>
              </div>
              {COST_CHANGES_2027.map((row, i) => (
                <div key={i} className={`px-2 sm:px-4 py-4 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"} border-b border-slate-100 last:border-0`}>
                  <div className="grid grid-cols-[minmax(0,1fr)_3rem_3rem_3rem] gap-1 sm:grid-cols-[minmax(0,1fr)_5rem_5rem_5rem] sm:gap-4 items-start mb-2">
                    <span className="break-words font-semibold text-slate-800 text-sm">{row.item}</span>
                    <span className="text-sm text-slate-500 text-center">{row.value2026}</span>
                    <span className="text-sm font-bold text-slate-900 text-center">{row.value2027}</span>
                    <span className="text-xs font-semibold text-amber-700 text-center whitespace-nowrap">{row.change}</span>
                  </div>
                  <p className="text-xs text-slate-500 col-span-4 pl-0">{row.impact}</p>
                </div>
              ))}
            </div>
          </div>

          {/* What Changed */}
          <div className="mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
              What Changed for Medigap in 2027
            </h2>
            <div className="space-y-5">
              {WHAT_CHANGED.map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-5 border border-slate-200 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Most Popular Plans 2027 */}
          <div className="mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
              Medigap Plans to Compare in 2027
            </h2>
            <div className="grid md:grid-cols-3 gap-5">
              {POPULAR_PLANS_2027.map((plan) => (
                <div key={plan.letter} className="p-6 border border-slate-200 rounded-xl hover:border-teal-400 hover:shadow-md transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-black text-slate-900">Plan {plan.letter}</span>
                    <span className={`text-xs font-bold text-white px-2 py-0.5 rounded-full ${plan.labelColor}`}>{plan.label}</span>
                  </div>
                  <p className="text-xs text-slate-500 mb-2">{plan.cost}</p>
                  <p className="text-sm text-slate-600 mb-4">{plan.summary}</p>
                  <Link href={`/medicare-supplement-plans/${plan.slug}`} className="inline-flex items-center gap-1 text-teal-700 font-semibold text-sm hover:underline">
                    Learn More <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Premium Trends */}
          <div className="mb-14 p-6 bg-blue-50 rounded-xl border border-blue-200">
            <div className="flex items-start gap-3 mb-4">
              <DollarSign className="w-6 h-6 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
              <h2 className="text-xl font-bold text-blue-900">2027 Premium Comparison</h2>
            </div>
            <p className="text-slate-700 mb-4 text-sm leading-relaxed">
              Medicare sets the deductibles and limits above. Insurers set monthly premiums. Ask for a quote based on your circumstances and check how the price could change at renewal.
            </p>
            <ul className="space-y-2 mb-4">
              {[
                "Compare standard and high-deductible policies separately.",
                "Check which discounts apply and when they end.",
                "Ask whether your premium can increase as you age.",
                "Review recent rate changes for the same policy in your state.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex items-start gap-2 p-3 bg-white rounded-lg border border-blue-100">
              <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs text-blue-800">
                Multiply the monthly premium by 12 and add your expected cost sharing. Confirm approval and a start date for a replacement policy before canceling your current coverage.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="p-8 bg-gradient-to-br from-blue-900 to-slate-900 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-3">Compare 2027 Medigap Rates</h3>
            <p className="text-slate-300 mb-6 max-w-2xl">
              Our licensed Medicare agents compare 2027 rates from multiple carriers at no cost to you. Find the best plan for your needs and budget.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "medicare_supplement_plans_2026" })} className="invoca-phone inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                <Phone className="w-4 h-4" aria-hidden="true" /> Call (888) 335-8996
              </a>
              <ZipFormModal
                coverageType="ms"
                triggerLabel="Compare Rates Online"
                triggerClassName="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-colors border border-white/20"
                pageSection="medicare_supplement_plans_2026"
                triggerId="compare-rates-online-supp-2026"
              />
            </div>
          </div>
        </div>
      </section>

      </article>
  );
}
