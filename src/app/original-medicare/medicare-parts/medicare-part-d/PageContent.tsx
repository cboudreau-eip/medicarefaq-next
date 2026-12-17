"use client";
import GuideCta from "@/components/GuideCta";

/**
 * Medicare Part D (Prescription Drug Plans) Page
 * Design: Comprehensive guide covering drug plan tiers, coverage phases,
 * costs, enrollment, and the donut hole.
 */

import { useState, useEffect } from "react";
import Link from "next/link";
import ZipFormModal from "@/components/ZipFormModal";
import { trackPhoneClick } from "@/lib/analytics";
import {
  Pill,
  CheckCircle2,
  XCircle,
  ChevronDown,
  Phone,
  ArrowRight,
  AlertTriangle,
  DollarSign,
  Clock,
  Shield,
} from "lucide-react";

const tableOfContents = [
  { id: "overview", label: "What is Part D?" },
  { id: "drug-tiers", label: "Drug Tiers Explained" },
  { id: "coverage-phases", label: "Coverage Phases" },
  { id: "costs", label: "Costs in 2027" },
  { id: "enrollment", label: "When to Enroll" },
  { id: "penalty", label: "Late Enrollment Penalty" },
  { id: "faqs", label: "Frequently Asked Questions" },
  { id: "next-steps", label: "Next Steps" },
];

const drugTiers = [
  { tier: "Tier 1", name: "Preferred Generic", cost: "$0 – $15", desc: "Lowest-cost generic drugs. Most common medications.", color: "bg-green-50 border-green-200" },
  { tier: "Tier 2", name: "Generic", cost: "$5 – $25", desc: "Other generic drugs not on the preferred list.", color: "bg-green-50/50 border-green-100" },
  { tier: "Tier 3", name: "Preferred Brand", cost: "$25 – $60", desc: "Brand-name drugs the plan prefers. Lower copay than non-preferred.", color: "bg-amber-50 border-amber-200" },
  { tier: "Tier 4", name: "Non-Preferred Brand", cost: "$60 – $150", desc: "Brand-name drugs not on the preferred list. Higher cost-sharing.", color: "bg-amber-50/50 border-amber-100" },
  { tier: "Tier 5", name: "Specialty", cost: "25% – 33%", desc: "High-cost specialty drugs. Often coinsurance rather than copay.", color: "bg-red-50 border-red-200" },
];

const coveragePhases = [
  { phase: "1", name: "Deductible", threshold: "Up to $700 in 2027", desc: "You pay for drugs subject to the deductible until you meet it. Some plans charge no deductible or waive it for certain tiers.", color: "bg-slate-100" },
  { phase: "2", name: "Initial Coverage", threshold: "Until qualifying spending reaches $2,400", desc: "You generally pay a copay or coinsurance. Your deductible counts toward the annual limit. The full retail cost of your drugs is not the measure.", color: "bg-blue-100" },

  { phase: "3", name: "Catastrophic Coverage", threshold: "After the $2,400 threshold", desc: "You pay $0 for covered Part D drugs for the remainder of the calendar year. Continue paying any monthly premiums.", color: "bg-green-100" },
];

const faqs = [
  {
    q: "What is the Part D donut hole?",
    a: "The coverage gap, sometimes called the donut hole, ended in 2025. In 2027 you enter catastrophic coverage once qualifying out-of-pocket spending reaches $2,400. You then pay $0 for covered Part D drugs through December.",
  },
  {
    q: "Can I change my Part D plan?",
    a: "Yes. You can switch Part D plans during the Annual Enrollment Period (October 15 – December 7). You should review your plan annually because formularies, premiums, and pharmacy networks change every year.",
  },
  {
    q: "What if my drug isn't on my plan's formulary?",
    a: "You have several options: ask your doctor for a covered alternative, request a formulary exception from your plan, or switch to a plan that covers your medication during the next enrollment period. Your doctor can submit a coverage determination request.",
  },
  {
    q: "Do I need Part D if I have employer coverage?",
    a: "If your employer coverage is 'creditable' (meaning it's at least as good as Part D), you don't need to enroll. Your employer should notify you annually whether your coverage is creditable. Keep this notice — you'll need it to avoid penalties if you enroll later.",
  },
  {
    q: "How much does Part D cost?",
    a: "CMS projects an average premium of $36 per month for stand-alone Part D plans in 2027. Your premium depends on your plan. The maximum deductible is $700 and the annual limit for covered Part D drugs is $2,400, excluding premiums.",
  },
  {
    q: "What is the Extra Help / Low-Income Subsidy program?",
    a: "Extra Help (also called LIS) is a Medicare program that helps people with limited income and resources pay for Part D costs. It can cover premiums, deductibles, and copays. If you qualify for Medicaid, you automatically get Extra Help.",
  },
];

export default function PartD() {
  const [activeSection, setActiveSection] = useState("overview");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = tableOfContents.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(tableOfContents[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <article className="min-h-screen bg-white">

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 pt-8 pb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
        </div>
        <div className="container relative z-10">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-slate-400 mb-6 list-none">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li aria-hidden="true"><ChevronDown className="w-3 h-3 rotate-[-90deg]" aria-hidden="true" /></li>
              <li>
                <span className="text-slate-400">Medicare Plans</span>
              </li>
              <li aria-hidden="true"><ChevronDown className="w-3 h-3 rotate-[-90deg]" aria-hidden="true" /></li>
              <li aria-current="page">
                <span className="text-teal-400">Part D</span>
              </li>
            </ol>
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-600/20 rounded-xl flex items-center justify-center">
              <Pill className="w-6 h-6 text-purple-400" aria-hidden="true" />
            </div>
            <span className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Prescription Drug Plans</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 max-w-3xl" style={{ fontFamily: "'Merriweather', serif" }}>
            Medicare Part D: Prescription Drug Coverage
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mb-8">
            Compare 2027 prescription coverage, pharmacy costs and the $2,400 annual out-of-pocket limit for covered Part D drugs.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#coverage-phases" className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
              How Coverage Works <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "medicare_part_d" })} className="invoca-phone inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-colors border border-white/20">
              <Phone className="w-4 h-4" aria-hidden="true" /> Talk to an Agent
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container">
          <div className="mx-auto flex max-w-[1072px] flex-row-reverse gap-12">
            {/* Sidebar */}
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-28">
                <p className="text-xs font-bold text-teal-700 uppercase tracking-wider mb-4">In This Guide</p>
                <nav aria-label="Table of contents">
                  <ul className="space-y-1 list-none">
                    {tableOfContents.map((item) => (
                      <li key={item.id}>
                        <a href={`#${item.id}`}
                          className={`block text-sm py-1.5 px-3 rounded-md transition-colors ${
                            activeSection === item.id ? "bg-teal-50 text-teal-700 font-semibold" : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                          }`}
                        >{item.label}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="mt-8 p-4 bg-green-50 rounded-xl border border-green-100">
                  <p className="text-sm font-semibold text-green-900 mb-1">2027 Key Number</p>
                  <p className="text-2xl font-bold text-green-700">$2,400</p>
                  <p className="text-xs text-green-700">Annual out-of-pocket cap on Part D drug costs</p>
                </div>
                <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <p className="text-sm font-semibold text-blue-900 mb-1">Need Help?</p>
                  <p className="text-xs text-blue-700 mb-3">Speak with a licensed Medicare agent</p>
                  <ZipFormModal
                    pageSection="medicare_part_d"
                    triggerId="compare-plans-part-d-1"
                    coverageType="pdp"
                    title="Find a Part D Plan"
                    subtitle="Enter your ZIP code to compare Medicare Part D prescription drug plans in your area — free, no obligation."
                    buttonLabel="Compare Plans"
                    trigger={
                      <button className="flex items-center gap-2 text-sm font-bold text-teal-700 hover:text-teal-600 transition-colors w-full">
                        <ArrowRight className="w-4 h-4" aria-hidden="true" /> Compare Part D Plans
                      </button>
                    }
                  />
                  <a href="tel:+18883358996"  data-invoca-phone-number="18883358996"
                    onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "medicare_part_d" })} className="invoca-phone flex items-center gap-2 text-sm font-bold text-blue-700 mt-2">
                    <Phone className="w-4 h-4" aria-hidden="true" /> (888) 335-8996
                  </a>
                </div>
              </div>
            </aside>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Overview */}
              <section id="overview" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  What Is Medicare Part D?
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  <strong>Medicare Part D</strong> is prescription drug coverage offered by private insurance companies that contract with Medicare. It helps pay for the medications your doctor prescribes. Part D is available as a <strong>standalone plan</strong> (PDP) that works with Original Medicare, or as part of a <strong>Medicare Advantage plan</strong> (MA-PD).
                </p>
                <p className="text-slate-600 leading-relaxed mb-8">
                  Each Part D plan has its own <strong>formulary</strong> (list of covered drugs), pharmacy network, and cost structure. Plans vary significantly in what drugs they cover and how much you pay — making it important to compare plans based on your specific medications.
                </p>
                <aside aria-label="Major change: $2,400 out-of-pocket cap" className="bg-teal-50 border-l-4 border-teal-400 p-5 rounded-r-xl mb-8">
                  <p className="font-semibold text-teal-900 mb-1">Major Change: $2,400 Out-of-Pocket Cap</p>
                  <p className="text-sm text-teal-800">
                    The <a className="underline" href="https://www.cms.gov/files/document/2027-announcement.pdf#page=95">2027 Part D spending limit</a> includes your deductible and qualifying payments for covered prescriptions. Premiums and noncovered drugs are separate. Once you reach $2,400, you pay $0 for covered Part D drugs for the rest of the year.
                  </p>
                </aside>
              </section>

              <div className="mb-16"><GuideCta variant="part-d" /></div>
              {/* Drug Tiers */}
              <section id="drug-tiers" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  Drug Tiers Explained
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Drug plans group prescriptions into tiers. These sample costs illustrate how tiers can differ. Check your own plan’s formulary and pharmacy prices for your exact medication.
                </p>
                <ul className="space-y-3 list-none">
                  {drugTiers.map((tier, i) => (
                    <li key={i} className={`p-5 rounded-xl border ${tier.color}`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-bold text-slate-700">{tier.tier}</span>
                          <span className="font-semibold text-slate-900">{tier.name}</span>
                        </div>
                        <span className="text-sm font-bold text-slate-700">{tier.cost}</span>
                      </div>
                      <p className="text-sm text-slate-600">{tier.desc}</p>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Coverage Phases */}
              <section id="coverage-phases" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  The 3 Phases of Part D Coverage
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  The former coverage gap ended in 2025. Follow your progress through these stages on your plan’s Explanation of Benefits.
                </p>
                <ol className="space-y-4 list-none">
                  {coveragePhases.map((phase, i) => (
                    <li key={i} className="flex gap-4 p-5 bg-white rounded-xl border border-slate-200">
                      <div className={`w-12 h-12 ${phase.color} rounded-full flex items-center justify-center shrink-0`}>
                        <span className="font-bold text-slate-700">{phase.phase}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-1">{phase.name}</h3>
                        <p className="text-sm font-medium text-teal-700 mb-1">{phase.threshold}</p>
                        <p className="text-sm text-slate-600">{phase.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Costs */}
              <section id="costs" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  Part D Costs in 2027
                </h2>
                <p className="mb-4">The <a className="underline" href="https://www.cms.gov/newsroom/press-releases/medicare-advantage-medicare-prescription-drug-programs-expected-remain-stable-2027">projected average premium</a> is a national estimate. Your local price may differ. For 2027, <a className="underline" href="https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles">income-related surcharges</a> generally start above $112,000 for individuals or $224,000 for joint filers, using 2025 income.</p>
                <div className="overflow-x-auto rounded-xl border border-slate-200 mb-6">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="text-left py-3 px-4 font-semibold text-slate-700">Cost Component</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-700">2027 Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        ["Stand-alone monthly premium (CMS projection)", "$36 national average"],
                        ["Annual Deductible (maximum)", "$700"],
                        ["Annual Out-of-Pocket Cap", "$2,400"],
                        ["Standard Part B premium (separate from Part D)", "$209.40/month"],
                        ["Part D income surcharge, if applicable", "$15.40 to $96.40/month extra"],
                      ].map(([item, amount], i) => (
                        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}>
                          <td className="py-3 px-4 text-slate-700">{item}</td>
                          <td className="py-3 px-4 text-slate-900 font-semibold">{amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Enrollment */}
              <section id="enrollment" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  When to Enroll in Part D
                </h2>
                <ul className="space-y-4 mb-6 list-none">
                  {[
                    { period: "Initial Enrollment Period (IEP)", dates: "3 months before to 3 months after turning 65", desc: "Your first chance to enroll when you become Medicare-eligible." },
                    { period: "Annual Enrollment Period (AEP)", dates: "October 15 – December 7", desc: "Switch or join a Part D plan. Changes take effect January 1." },
                    { period: "Special Enrollment Period (SEP)", dates: "Varies", desc: "Qualifying events like losing employer coverage, moving, or qualifying for Extra Help." },
                  ].map((item, i) => (
                    <li key={i} className="p-5 bg-white rounded-xl border border-slate-200">
                      <div className="flex items-start gap-3">
                        <Clock className="w-5 h-5 text-teal-600 mt-0.5 shrink-0" aria-hidden="true" />
                        <div>
                          <h3 className="font-semibold text-slate-900 mb-1">{item.period}</h3>
                          <p className="text-sm font-medium text-teal-700 mb-1">{item.dates}</p>
                          <p className="text-sm text-slate-600">{item.desc}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Penalty */}
              <section id="penalty" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  Late Enrollment Penalty
                </h2>
                <aside aria-label="Warning: Late enrollment penalty" className="bg-red-50 rounded-xl p-6 border border-red-100">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-6 h-6 text-red-600 mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <h3 className="font-bold text-red-800 text-lg mb-2">When a penalty may apply</h3>
                      <p className="text-sm text-red-800 mb-4">
                        If you go 63 consecutive days or more without Part D or other creditable drug coverage after your initial enrollment window, you may owe a penalty. It generally lasts while you have Part D. People receiving Extra Help do not pay it.
                      </p>
                      <div className="bg-white rounded-lg p-4 mb-4">
                        <p className="text-sm text-red-900 font-semibold mb-2">How the Penalty Is Calculated:</p>
                        <p className="text-sm text-red-800">
                          Multiply 1% of the <a className="underline" href="https://www.medicare.gov/basics/costs/medicare-costs/avoid-penalties">2027 national base beneficiary premium</a> ($41.33) by your number of full uncovered months. Round the result to the nearest dime.<br />
                          For 24 full months, $41.33 × 0.24 is $9.9192, or <strong>$9.90 a month</strong> in 2027. The amount may change each year.
                        </p>
                      </div>
                      <div className="bg-white rounded-lg p-4">
                        <p className="text-sm text-red-900 font-semibold mb-2">How to Avoid the Penalty:</p>
                        <ul className="space-y-1.5 list-none">
                          {[
                            "Enroll in Part D when first eligible",
                            "Maintain creditable drug coverage (employer, VA, TRICARE)",
                            "Keep your creditable coverage notice as proof",
                          ].map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-red-800">
                              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-red-600" aria-hidden="true" /> {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </aside>
              </section>

              {/* FAQs */}
              <section id="faqs" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {faqs.map((faq, i) => (
                    <div key={i} className="border border-slate-200 rounded-xl overflow-hidden">
                      <button
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        aria-expanded={openFaq === i}
                        className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
                      >
                        <span className="font-semibold text-slate-900 pr-4">{faq.q}</span>
                        <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} aria-hidden="true" />
                      </button>
                      {openFaq === i && (
                        <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">{faq.a}</div>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Next Steps */}
              <section id="next-steps" className="mb-8">
                <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-8 md:p-10 text-white">
                  <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ fontFamily: "'Merriweather', serif" }}>
                    Find the Right Part D Plan for Your Medications
                  </h2>
                  <p className="text-purple-100 mb-6 max-w-xl">
                    Part D plans vary significantly in formularies, pharmacy networks, and costs. Our licensed agents can help you find the plan that covers your specific medications at the lowest cost.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <ZipFormModal
                      pageSection="medicare_part_d"
                      triggerId="compare-plans-part-d-2"
                      coverageType="pdp"
                      title="Find the Right Part D Plan"
                      subtitle="Enter your ZIP code to compare Medicare Part D prescription drug plans that cover your medications — free, no obligation."
                      buttonLabel="Compare Plans"
                      trigger={
                        <button className="inline-flex items-center gap-2 bg-white text-purple-700 font-semibold px-6 py-3 rounded-lg hover:bg-purple-50 transition-colors">
                          Compare Part D Plans <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      }
                    />
                    <a href="tel:+18883358996"  data-invoca-phone-number="18883358996"
                      onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "medicare_part_d" })} className="invoca-phone inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-colors border border-white/30">
                      <Phone className="w-4 h-4" aria-hidden="true" /> Call (888) 335-8996
                    </a>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

    </article>
  );
}
