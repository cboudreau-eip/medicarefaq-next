"use client";
import Link from "next/link";
import GuideCta from "@/components/GuideCta";

/**
 * What Does It Cost? Page
 * Design: Comprehensive cost breakdown with comparison tables,
 * premium calculators, and visual cost breakdowns for 2027.
 */

import { useState, useEffect } from "react";

import { trackPhoneClick } from "@/lib/analytics";
import { faqs } from "./cost-faqs";
import {
  ChevronRight,
  ChevronDown,
  Phone,
  ArrowRight,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Shield,
  Heart,
  Pill,
  Building2,
  Calculator,
  Info,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const tableOfContents = [
  { id: "overview", label: "2027 Cost Overview" },
  { id: "part-a", label: "Part a Costs" },
  { id: "part-b", label: "Part B Costs" },
  { id: "part-d", label: "Part D Costs" },
  { id: "medigap", label: "Medigap Costs" },
  { id: "advantage", label: "Medicare Advantage Costs" },
  { id: "total-costs", label: "Total Monthly Costs" },
  { id: "irmaa", label: "IRMAA Surcharges" },
  { id: "savings", label: "Ways to Save" },
  { id: "faqs", label: "FAQs" },
];

const partACosts = [
  { item: "Part A Premium", amount: "$0", note: "For most people (40+ quarters of work)" },
  { item: "Part A buy-in premium", amount: "$328 or $597/mo", note: "Usually $328 with 30 to 39 qualifying quarters or $597 with fewer than 30" },
  { item: "Hospital Deductible", amount: "$1,776", note: "Per benefit period (not per year)" },
  { item: "Days 1–60 Coinsurance", amount: "$0/day", note: "After meeting the deductible" },
  { item: "Days 61–90 Coinsurance", amount: "$444/day", note: "For each day of inpatient hospital stay" },
  { item: "Lifetime Reserve Days (91+)", amount: "$888/day", note: "60 lifetime reserve days total" },
  { item: "Skilled Nursing Facility (Days 21–100)", amount: "$222/day", note: "After first 20 days covered in full" },
];

const partBCosts = [
  { item: "Standard Monthly Premium", amount: "$209.40/mo", note: "Most beneficiaries pay this amount" },
  { item: "Annual Deductible", amount: "$292", note: "Applies to most services" },
  { item: "Coinsurance", amount: "20%", note: "You pay 20% of Medicare-approved amount after deductible" },
  { item: "Outpatient Surgery", amount: "20%", note: "Facility charges may also apply" },
  { item: "Doctor Visits", amount: "20%", note: "After deductible for office and specialist visits" },
  { item: "Durable Medical Equipment", amount: "20%", note: "Wheelchairs, walkers, hospital beds, etc." },
];

const partDCosts = [
  { item: "Stand-alone monthly premium", amount: "$36 projected average", note: "Your plan sets its own premium" },
  { item: "Annual Deductible", amount: "Up to $700", note: "Some plans have $0 deductible" },
  { item: "Initial coverage", amount: "Typically 25% under the standard benefit", note: "Your plan may use copays or different coinsurance" },
  { item: "Catastrophic coverage", amount: "$0", note: "For covered Part D drugs after reaching the annual threshold" },
  { item: "Annual out-of-pocket limit", amount: "$2,400", note: "Excludes premiums and noncovered drugs" },
];

const irmaaBrackets = [
  {"income":"Up to $112,000 / Up to $224,000","partB":"$209.40","partD":"$0.00"},
  {"income":"Over $112,000 to $141,000 / Over $224,000 to $282,000","partB":"$293.10","partD":"$15.40"},
  {"income":"Over $141,000 to $177,000 / Over $282,000 to $354,000","partB":"$418.80","partD":"$39.70"},
  {"income":"Over $177,000 to $212,000 / Over $354,000 to $424,000","partB":"$544.40","partD":"$64.00"},
  {"income":"Over $212,000 but under $500,000 / Over $424,000 but under $750,000","partB":"$670.00","partD":"$88.30"},
  {"income":"$500,000 or more / $750,000 or more","partB":"$711.80","partD":"$96.40"},
];

const totalCostScenarios = [
  {
    name: "Original Medicare + Medigap Plan G + Part D",
    monthly: "$395.40",
    annual: "$4,744.80",
    maxOOP: "Drug and medical costs are separate",
    color: "bg-blue-600",
    items: [
      "Part B Premium: $209.40/mo",
      "Example Plan G premium of $150/mo",
      "Example Part D premium of $36/mo",
      "You pay the $292 Part B deductible with standard Plan G",
    ],
  },
  {
    name: "Medicare Advantage (Part C)",
    monthly: "$209.40",
    annual: "$2,512.80",
    maxOOP: "See your plan’s medical limit",
    color: "bg-teal-600",
    items: [
      "Part B Premium: $209.40/mo (still required)",
      "Example plan premium of $0 with drug coverage",
      "Check visit copays and prescription costs separately",
      "Confirm that your doctors and hospitals are in network",
    ],
  },
  {
    name: "Original Medicare Only (No Supplement)",
    monthly: "$209.40",
    annual: "$2,512.80",
    maxOOP: "Unlimited - no cap on out-of-pocket costs",
    color: "bg-amber-600",
    items: [
      "Part B Premium: $209.40/mo",
      "Usually 20% coinsurance for covered Part B care after the deductible",
      "Hospital deductible: $1,776 per benefit period",
      "No maximum out-of-pocket limit",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function PageContent() {
  const [activeSection, setActiveSection] = useState("overview");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = tableOfContents.map((item) => ({
        id: item.id,
        el: document.getElementById(item.id),
      }));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i].el;
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <article className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-slate-300 mb-8 list-none">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </li>
              <li>
                <Link href="/medicare-101" className="hover:text-white transition-colors">New to Medicare</Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </li>
              <li aria-current="page">
                <span className="text-emerald-300">What Does It Cost?</span>
              </li>
            </ol>
          </nav>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-emerald-300" aria-hidden="true" />
            </div>
            <span className="text-sm font-semibold text-emerald-300 uppercase tracking-wider">2027 Cost Guide</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 max-w-3xl">
            How Much Does Medicare Cost in 2027?
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed">
            A complete breakdown of every Medicare <strong>premium</strong>, <strong>deductible</strong>, <strong>coinsurance</strong>, and out-of-pocket cost - plus how to minimize what you pay.
          </p>

          {/* Quick cost stats */}
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Part B Premium", value: "$209.40/mo" },
              { label: "Part B Deductible", value: "$292/yr" },
              { label: "Hospital Deductible", value: "$1,776" },
              { label: "Part D OOP Cap", value: "$2,400" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <dt className="text-xs text-slate-400 mb-1">{stat.label}</dt>
                <dd className="text-xl md:text-2xl font-bold text-white">{stat.value}</dd>
              </div>
            ))}
          </dl>
          {/* Answer Block - AI Overview optimized */}
          <div className="mt-10 bg-white rounded-xl p-6 shadow-sm">
            <p className="text-base text-slate-800 leading-relaxed">
              <strong>The standard Part B premium is $209.40 a month in 2027.</strong> Most people pay no Part A premium. Budget separately for the $1,776 hospital deductible per benefit period and any drug or supplemental plan premiums.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        <div className="flex gap-12">
          {/* Sticky TOC Sidebar */}
          <aside className="hidden lg:block w-56 shrink-0 order-last">
            <div className="sticky top-24">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">In This Guide</p>
              <nav aria-label="Table of contents">
                <ul className="space-y-1 list-none">
                  {tableOfContents.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={`block text-sm py-1.5 pl-3 border-l-2 transition-colors ${
                          activeSection === item.id
                            ? "border-emerald-500 text-emerald-700 font-medium"
                            : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-8 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <p className="text-sm font-semibold text-emerald-800 mb-2">Need Help?</p>
                <p className="text-xs text-emerald-700 mb-3">Our agents can help you find the most affordable coverage.</p>
                <a href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "costs" })} className="invoca-phone flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-900">
                  <Phone className="w-4 h-4" aria-hidden="true" /> (888) 335-8996
                </a>
              </div>
            </div>
          </aside>

          {/* Content */}
          <main className="flex-1 min-w-0 order-first">
            {/* Overview */}
            <section id="overview" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">2027 Medicare Cost Overview</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Start with the premiums you pay every month, then add the care and prescriptions you expect to use. See the <a className="underline" href="https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles">CMS Part A and B figures</a> and <a className="underline" href="https://www.cms.gov/files/document/2027-announcement.pdf#page=95">Part D limits</a> for the underlying amounts.
              </p>
              <aside aria-label="Important warning about out-of-pocket maximum" className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-amber-900 mb-1">Important: Original Medicare Has No Out-of-Pocket Maximum</p>
                    <p className="text-sm text-amber-800">Unlike most private insurance, Original Medicare alone has <strong>no cap</strong> on how much you can spend out-of-pocket in a year. This is why most beneficiaries add a <strong>Medigap</strong> supplement or choose <strong>Medicare Advantage</strong>.</p>
                  </div>
                </div>
              </aside>
            </section>

            {/* Part A Costs */}
            <div className="mb-16"><GuideCta variant="medicare" /></div>
            <section id="part-a" className="mb-16 scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-blue-600" aria-hidden="true" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900"><strong>Part A</strong> Costs (Hospital Insurance)</h2>
              </div>
              <p className="text-lg text-slate-600 mb-6">
                Part A covers inpatient hospital stays, skilled nursing facility care, hospice, and some home health care. Most people don't pay a <strong>premium</strong> for Part A, but there are significant <strong>deductibles</strong> and <strong>coinsurance</strong>.
              </p>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-blue-50">
                      <th className="text-left p-4 font-semibold text-slate-700">Cost Item</th>
                      <th className="text-left p-4 font-semibold text-slate-700">2027 Amount</th>
                      <th className="text-left p-4 font-semibold text-slate-700">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {partACosts.map((row) => (
                      <tr key={row.item} className="border-t border-slate-100">
                        <td className="p-4 font-medium text-slate-900">{row.item}</td>
                        <td className="p-4 text-slate-900 font-semibold">{row.amount}</td>
                        <td className="p-4 text-slate-500 text-xs">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Part B Costs */}
            <section id="part-b" className="mb-16 scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-teal-600" aria-hidden="true" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900"><strong>Part B</strong> Costs (Medical Insurance)</h2>
              </div>
              <p className="text-lg text-slate-600 mb-6">
                Part B covers outpatient care, equipment and many preventive services. After the deductible, you generally pay 20% of the Medicare-approved amount for covered services. Many preventive services cost $0 when eligibility and assignment requirements are met.
              </p>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-teal-50">
                      <th className="text-left p-4 font-semibold text-slate-700">Cost Item</th>
                      <th className="text-left p-4 font-semibold text-slate-700">2027 Amount</th>
                      <th className="text-left p-4 font-semibold text-slate-700">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {partBCosts.map((row) => (
                      <tr key={row.item} className="border-t border-slate-100">
                        <td className="p-4 font-medium text-slate-900">{row.item}</td>
                        <td className="p-4 text-slate-900 font-semibold">{row.amount}</td>
                        <td className="p-4 text-slate-500 text-xs">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <aside aria-label="Key takeaway about Part B coinsurance" className="mt-4 bg-teal-50 border border-teal-200 rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm text-teal-800">
                    <strong>Budget tip</strong> Original Medicare has no yearly limit on your share of covered medical costs. Check how supplemental coverage would affect what you pay.
                  </p>
                </div>
              </aside>
            </section>

            {/* Part D Costs */}
            <section id="part-d" className="mb-16 scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <Pill className="w-5 h-5 text-purple-600" aria-hidden="true" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900"><strong>Part D</strong> Costs (Prescription Drugs)</h2>
              </div>
              <p className="text-lg text-slate-600 mb-6">
                For 2027, CMS <a className="underline" href="https://www.cms.gov/newsroom/press-releases/medicare-advantage-medicare-prescription-drug-programs-expected-remain-stable-2027">projects a $36 national monthly average</a> for stand-alone Part D plans. Compare your local premium and prescription costs using your pharmacy and medication list.
              </p>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-purple-50">
                      <th className="text-left p-4 font-semibold text-slate-700">Cost Item</th>
                      <th className="text-left p-4 font-semibold text-slate-700">2027 Amount</th>
                      <th className="text-left p-4 font-semibold text-slate-700">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {partDCosts.map((row) => (
                      <tr key={row.item} className="border-t border-slate-100">
                        <td className="p-4 font-medium text-slate-900">{row.item}</td>
                        <td className="p-4 text-slate-900 font-semibold">{row.amount}</td>
                        <td className="p-4 text-slate-500 text-xs">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <aside aria-label="Good news about Part D out-of-pocket cap" className="mt-4 bg-green-50 border border-green-200 rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm text-green-800">
                    <strong>What counts toward the limit?</strong> Your deductible and qualifying payments for covered Part D drugs count toward $2,400. Monthly premiums and noncovered drugs are separate. The former coverage gap ended in 2025.
                  </p>
                </div>
              </aside>
            </section>

            {/* Medigap Costs */}
            <section id="medigap" className="mb-16 scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-indigo-600" aria-hidden="true" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900"><strong>Medigap</strong> (Medicare Supplement) Costs</h2>
              </div>
              <p className="text-lg text-slate-600 mb-6">
                Medigap helps cover certain costs under Original Medicare. In most states the same plan letter has standardized basic benefits. Massachusetts, Minnesota and Wisconsin use different systems.
              </p>

              <div className="grid md:grid-cols-2 gap-4 mb-6">
                {[
                  {
                    plan: "Plan G",
                    label: "Most Popular",
                    premium: "Request a local quote",
                    covers: "Standard Plan G leaves the $292 Part B deductible to you.",
                    color: "border-indigo-300 bg-indigo-50",
                  },
                  {
                    plan: "Plan N",
                    label: "Budget-Friendly",
                    premium: "Request a local quote",
                    covers: "You pay the Part B deductible, some visit copays and any Part B excess charges.",
                    color: "border-slate-300 bg-slate-50",
                  },
                ].map((plan) => (
                  <div key={plan.plan} className={`${plan.color} border rounded-xl p-6`}>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold text-slate-900">{plan.plan}</h3>
                      <span className="text-xs font-semibold bg-white px-2 py-0.5 rounded-full text-slate-600">{plan.label}</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-900 mb-2">{plan.premium}</p>
                    <p className="text-sm text-slate-600">{plan.covers}</p>
                  </div>
                ))}
              </div>

              <p className="text-sm text-slate-500">
                Medigap premiums vary by age, location, gender, and tobacco use. Rates shown are typical ranges. The best time to enroll is during your 6-month <strong>Medigap Open Enrollment Period</strong> (starts when Part B begins).
              </p>
            </section>

            {/* Medicare Advantage Costs */}
            <section id="advantage" className="mb-16 scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-orange-600" aria-hidden="true" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900"><strong>Medicare Advantage</strong> (Part C) Costs</h2>
              </div>
              <p className="text-lg text-slate-600 mb-6">
                <strong>Medicare Advantage</strong> plans are offered by private insurers as an alternative to Original Medicare. Many have $0 premiums (beyond Part B) and include drug coverage and extra benefits, but use provider networks.
              </p>

              <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 mb-6">
                <dl className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Monthly plan premium", value: "Varies" },
                    { label: "Primary care", value: "Check copay" },
                    { label: "Specialist", value: "Check copay" },
                    { label: "Medical limit", value: "Plan specific" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <dt className="text-xs text-orange-700 mb-1">{stat.label}</dt>
                      <dd className="text-xl font-bold text-slate-900">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <aside aria-label="Reminder about Part B premium with Medicare Advantage" className="bg-amber-50 border border-amber-200 rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm text-amber-800">
                    <strong>Remember</strong> to include your Part B premium even with a $0-premium plan. Some plans reduce that premium. Check your Summary of Benefits for medical cost sharing and the annual limit on covered medical services.
                  </p>
                </div>
              </aside>
            </section>

            {/* Total Cost Scenarios */}
            <section id="total-costs" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Total Monthly Cost Scenarios</h2>
              <p className="text-lg text-slate-600 mb-8">
                These examples assume premium-free Part A and standard Part B with no extra charges or premium reductions. The totals cover premiums only. The $150 Plan G and $36 drug plan premiums are examples, not quotes.
              </p>

              <div className="space-y-6">
                {totalCostScenarios.map((scenario) => (
                  <div key={scenario.name} className="border border-slate-200 rounded-xl overflow-hidden">
                    <div className={`${scenario.color} px-6 py-4 text-white`}>
                      <h3 className="text-lg font-bold">{scenario.name}</h3>
                    </div>
                    <div className="p-6">
                      <dl className="grid sm:grid-cols-3 gap-4 mb-4">
                        <div>
                          <dt className="text-xs text-slate-500 mb-1">Monthly premiums</dt>
                          <dd className="text-xl font-bold text-slate-900">{scenario.monthly}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500 mb-1">Annual premiums</dt>
                          <dd className="text-xl font-bold text-slate-900">{scenario.annual}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500 mb-1">Cost sharing</dt>
                          <dd className="text-sm font-semibold text-slate-700">{scenario.maxOOP}</dd>
                        </div>
                      </dl>
                      <ul className="space-y-2 list-none">
                        {scenario.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                            <CheckCircle2 className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* IRMAA */}
            <section id="irmaa" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-slate-900 mb-6"><strong>IRMAA</strong> Surcharges (Higher-Income Beneficiaries)</h2>
              <p className="text-lg text-slate-600 mb-6">
                Social Security generally uses 2025 modified adjusted gross income to set 2027 income-related monthly adjustment amounts (IRMAA). The Part B column includes the standard premium. Add the Part D surcharge to your plan premium. Separate rules apply to married people filing separately.
              </p>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50">
                      <th className="text-left p-4 font-semibold text-slate-700">Income (Single / Joint)</th>
                      <th className="text-left p-4 font-semibold text-slate-700">Part B Premium</th>
                      <th className="text-left p-4 font-semibold text-slate-700">Part D Surcharge</th>
                    </tr>
                  </thead>
                  <tbody>
                    {irmaaBrackets.map((row, i) => (
                      <tr key={i} className={`border-t border-slate-100 ${i === 0 ? "bg-green-50/50" : ""}`}>
                        <td className="p-4 text-slate-900 text-xs">{row.income}</td>
                        <td className="p-4 font-semibold text-slate-900">{row.partB}</td>
                        <td className="p-4 font-semibold text-slate-900">{row.partD}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Ways to Save */}
            <section id="savings" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Ways to Save on Medicare Costs</h2>
              <ul className="grid md:grid-cols-2 gap-4 list-none">
                {[
                  {
                    title: "Medicare Savings Programs (MSPs)",
                    description: "State programs that help pay Part A and/or Part B premiums, deductibles, and coinsurance for low-income beneficiaries.",
                    icon: DollarSign,
                  },
                  {
                    title: "Extra Help // Low-Income Subsidy",
                    description: "Federal program that helps pay Part D premiums, deductibles, and copays. Available to those with limited income and resources.",
                    icon: Heart,
                  },
                  {
                    title: "Compare Plans Annually",
                    description: "Plans change every year. Reviewing your options during the Annual Enrollment Period (Oct 15 – Dec 7) can save you hundreds.",
                    icon: Calculator,
                  },
                  {
                    title: "Use Preventive Services",
                    description: "Medicare covers many preventive services at no cost - annual wellness visits, screenings, and vaccinations. Using them can catch issues early and reduce long-term costs.",
                    icon: Shield,
                  },
                  {
                    title: "Choose Generic Medications",
                    description: "Ask your doctor about generic alternatives. They're typically much cheaper and work the same as brand-name drugs.",
                    icon: Pill,
                  },
                  {
                    title: "Appeal IRMAA if Income Changed",
                    description: "If your income dropped due to retirement, divorce, or other life events, you can request an IRMAA reconsideration using SSA Form SSA-44.",
                    icon: TrendingUp,
                  },
                ].map((item) => (
                  <li key={item.title} className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                      </div>
                      <h3 className="font-bold text-slate-900">{item.title}</h3>
                    </div>
                    <p className="text-sm text-slate-600">{item.description}</p>
                  </li>
                ))}
              </ul>
            </section>

            {/* FAQs */}
            <section id="faqs" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {faqs.map((faq, index) => (
                  <div key={index} className="border border-slate-200 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      aria-expanded={openFaq === index}
                      className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
                    >
                      <span className="font-semibold text-slate-900 pr-4">{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                          openFaq === index ? "rotate-180" : ""
                        }`} aria-hidden="true" />
                    </button>
                    {openFaq === index && (
                      <div className="px-5 pb-5 text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* CTA */}
            <section className="scroll-mt-24">
              <div className="bg-gradient-to-br from-slate-900 to-emerald-900 rounded-2xl p-8 md:p-12 text-white">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Want a Personalized Cost Estimate?</h2>
                <p className="text-slate-300 mb-8 max-w-xl">
                  Our licensed agents can compare plans in your area and help you find the most affordable Medicare coverage for your specific situation - at no cost to you.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "costs" })} className="invoca-phone inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                    Call (888) 335-8996
                  </a>
                  <Link href="/new-to-medicare/checklist" className="inline-flex items-center gap-2 border border-slate-500 hover:border-white text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                    Getting Started Checklist <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>

      </article>
  );
}
