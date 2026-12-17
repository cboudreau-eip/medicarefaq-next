"use client";
import GuideCta from "@/components/GuideCta";

/**
 * Medicare Part B (Medical Insurance) Page
 * Design: Comprehensive guide covering outpatient coverage, 2027 premiums,
 * eligibility, enrollment, and IRMAA surcharges.
 */

import { useState } from "react";
import Link from "next/link";
import { trackPhoneClick } from "@/lib/analytics";
import {
  Stethoscope,
  CheckCircle2,
  XCircle,
  ChevronDown,
  Phone,
  ArrowRight,
  AlertTriangle,
  DollarSign,
  Clock,
  Shield,
  Heart,
  FileText,
  TrendingUp,
} from "lucide-react";
const tableOfContents = [
  { id: "overview", label: "What is Part B?" },
  { id: "coverage", label: "What Part B Covers" },
  { id: "costs", label: "2027 Premiums & Costs" },
  { id: "irmaa", label: "IRMAA Income Surcharges" },
  { id: "eligibility", label: "Who Qualifies" },
  { id: "enrollment", label: "When to Enroll" },
  { id: "penalty", label: "Late Enrollment Penalty" },
  { id: "faqs", label: "Frequently Asked Questions" },
];

const coverageItems = [
  { covered: true, item: "Doctor visits (primary care and specialists)" },
  { covered: true, item: "Outpatient hospital services and surgery" },
  { covered: true, item: "Preventive care (annual wellness visit, screenings, vaccines)" },
  { covered: true, item: "Durable medical equipment (wheelchairs, walkers, CPAP machines)" },
  { covered: true, item: "Lab tests, X-rays, and diagnostic imaging" },
  { covered: true, item: "Mental health services (outpatient)" },
  { covered: true, item: "Ambulance services (when medically necessary)" },
  { covered: true, item: "Physical, occupational, and speech therapy (outpatient)" },
  { covered: true, item: "Diabetes supplies and self-management training" },
  { covered: false, item: "Prescription drugs (covered by Part D)" },
  { covered: false, item: "Routine dental, vision, and hearing care" },
  { covered: false, item: "Cosmetic surgery" },
  { covered: false, item: "Acupuncture (except for chronic low back pain)" },
  { covered: false, item: "Long-term custodial care" },
];

const irmaaBrackets = [
  {"income":"$112,000 or less","mfj":"$224,000 or less","premium":"$209.40","surcharge":"$0"},
  {"income":"Over $112,000 to $141,000","mfj":"Over $224,000 to $282,000","premium":"$293.10","surcharge":"$83.70"},
  {"income":"Over $141,000 to $177,000","mfj":"Over $282,000 to $354,000","premium":"$418.80","surcharge":"$209.40"},
  {"income":"Over $177,000 to $212,000","mfj":"Over $354,000 to $424,000","premium":"$544.40","surcharge":"$335.00"},
  {"income":"Over $212,000 but below $500,000","mfj":"Over $424,000 but below $750,000","premium":"$670.00","surcharge":"$460.60"},
  {"income":"$500,000 or more","mfj":"$750,000 or more","premium":"$711.80","surcharge":"$502.40"},
];

const faqs = [
  {
    q: "What is the Medicare Part B premium in 2027?",
    a: "The standard Medicare Part B premium in 2027 is $209.40 per month. Higher-income beneficiaries pay more through IRMAA surcharges, which are based on income reported two years prior (2025 income for 2027 premiums).",
  },
  {
    q: "What is the Part B deductible in 2027?",
    a: "The Medicare Part B deductible in 2027 is $292. After you meet the deductible, Medicare typically pays 80% of approved costs and you pay the remaining 20% coinsurance — with no out-of-pocket cap.",
  },
  {
    q: "Can I delay Part B enrollment if I have employer coverage?",
    a: "You may qualify for a Special Enrollment Period through group coverage based on your current employment or your spouse’s. Check with Social Security and your benefits office before delaying Part B.",
  },
  {
    q: "What happens if I miss my Part B enrollment window?",
    a: "If no exception applies, each full 12 months of delay after your initial window generally adds 10% of the standard premium. You usually pay this penalty for as long as you have Part B.",
  },
  {
    q: "Does Part B cover preventive care at no cost?",
    a: "Yes. Medicare Part B covers many preventive services at no cost to you — including the annual wellness visit, flu shots, mammograms, colonoscopies, and various cancer screenings — when you see a Medicare-participating provider.",
  },
  {
    q: "What is the Part B 20% coinsurance?",
    a: "After you meet the $292 deductible, Medicare Part B pays 80% of approved charges for covered services. You're responsible for the remaining 20%. There is no out-of-pocket maximum, so a serious illness can result in significant costs. A Medigap plan can cover this 20% coinsurance.",
  },
];

export default function PageContent() {

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#1B3A6B] text-white py-14 px-4">
          <div className="container max-w-5xl">
            <nav aria-label="Breadcrumb" className="text-sm text-blue-200 mb-4">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-white">Home</Link>
                </li>
                <li aria-hidden="true"><span>/</span></li>
                <li>
                  <Link href="/original-medicare" className="hover:text-white">Original Medicare</Link>
                </li>
                <li aria-hidden="true"><span>/</span></li>
                <li aria-current="page">
                  <span className="text-white">Part B</span>
                </li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-500/30 rounded-xl p-3">
                <Stethoscope className="w-8 h-8 text-blue-200" aria-hidden="true" />
              </div>
              <span className="text-blue-200 text-sm font-medium uppercase tracking-wide">Medical Insurance</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Medicare Part B</h1>
            <p className="text-xl text-blue-100 max-w-2xl mb-6">
              Outpatient medical insurance covering doctor visits, preventive care, lab tests, and durable medical equipment. The standard 2027 <strong>premium</strong> is $209.40/month.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "medicare_part_b" })} className="invoca-phone inline-flex items-center gap-2 bg-[#E8871E] hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                <Phone className="w-4 h-4" aria-hidden="true" />
                Get Free Guidance
              </a>
              <Link href="/medicare-supplement-plans/compare" className="inline-flex items-center gap-2 border border-white/40 hover:bg-white/10 text-white font-medium px-6 py-3 rounded-lg transition-colors">
                Cover the 20% Gap <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="bg-blue-50 border-b border-blue-100 py-6 px-4">
          <div className="container max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "2027 Monthly Premium", value: "$209.40", sub: "standard amount" },
              { label: "2027 Deductible", value: "$292", sub: "annual" },
              { label: "Your Coinsurance", value: "20%", sub: "after deductible" },
              { label: "Late Penalty", value: "10%/year", sub: "per full year of delay" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-4 text-center shadow-sm">
                <div className="text-2xl font-bold text-[#1B3A6B]">{stat.value}</div>
                <div className="text-xs font-semibold text-gray-700 mt-1">{stat.label}</div>
                <div className="text-xs text-gray-500">{stat.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Main Content */}
        <div className="container max-w-5xl py-12 flex flex-row-reverse gap-10">
          {/* TOC */}
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-28 bg-gray-50 rounded-xl p-4 border border-gray-200">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">On This Page</p>
              <nav aria-label="Table of contents">
                <ul className="space-y-1 list-none">
                  {tableOfContents.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="text-sm text-gray-600 hover:text-[#1B3A6B] block py-1 transition-colors">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          <article className="flex-1 min-w-0 space-y-12">
            {/* Overview */}
            <section id="overview">
              <h2 className="text-2xl font-bold text-[#1B3A6B] mb-4">What is Medicare Part B?</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                <strong>Medicare Part B</strong> is the medical insurance component of <strong>Original Medicare</strong>. While Part A covers inpatient hospital care, Part B covers outpatient services — everything from routine doctor visits and lab tests to preventive screenings and durable medical equipment. Part B is optional, but most people enroll because the <strong>late enrollment penalty</strong> is permanent and the coverage is essential.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Unlike Part A, Part B always has a monthly <strong>premium</strong>. The standard premium in 2027 is $209.40/month, though higher-income beneficiaries pay more through <strong>IRMAA (Income-Related Monthly Adjustment Amount)</strong> surcharges.
              </p>
              <aside aria-label="Note: The 20% Gap" className="bg-blue-50 border border-blue-200 rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-blue-900 mb-1">The 20% Gap</p>
                    <p className="text-sm text-blue-800">After meeting the $292 <strong>deductible</strong>, Medicare pays 80% of approved costs. You pay the remaining 20% <strong>coinsurance</strong> with no annual cap. A <strong>Medigap</strong> supplement plan can cover this 20% coinsurance entirely.</p>
                  </div>
                </div>
              </aside>
            </section>

            <div className="my-10"><GuideCta variant="medicare" /></div>
            {/* Coverage */}
            <section id="coverage">
              <h2 className="text-2xl font-bold text-[#1B3A6B] mb-4">What Medicare Part B Covers</h2>
              <ul className="grid gap-3 list-none">
                {coverageItems.map((item, i) => (
                  <li key={i} className={`flex items-start gap-3 p-4 rounded-lg border ${item.covered ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}>
                    {item.covered ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" aria-hidden="true" />
                    )}
                    <span className={`text-sm ${item.covered ? "text-green-900" : "text-red-900"}`}>{item.item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Costs */}
            <section id="costs">
              <h2 className="text-2xl font-bold text-[#1B3A6B] mb-4">2027 Medicare Part B Costs</h2>
              <dl className="grid md:grid-cols-3 gap-4 mb-6">
                {[
                  { label: "Monthly Premium", value: "$209.40", note: "Standard amount; higher for high earners" },
                  { label: "Annual Deductible", value: "$292", note: "Applies to most services. Many preventive services are exempt." },
                  { label: "Coinsurance", value: "20%", note: "Your share after the deductible; no cap" },
                ].map((item, i) => (
                  <div key={i} className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-center">
                    <dd className="text-3xl font-bold text-[#1B3A6B] mb-1">{item.value}</dd>
                    <dt className="font-semibold text-gray-800 text-sm mb-1">{item.label}</dt>
                    <dd className="text-xs text-gray-500">{item.note}</dd>
                  </div>
                ))}
              </dl>
              <aside aria-label="Warning: No Out-of-Pocket Maximum" className="bg-amber-50 border border-amber-200 rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-amber-900 mb-1">No Out-of-Pocket Maximum</p>
                    <p className="text-sm text-amber-800">The 20% coinsurance has no annual cap. If you have a serious illness requiring frequent specialist visits or expensive procedures, your costs can be substantial. <strong>Medigap</strong> Plan G or Plan N can significantly limit your exposure.</p>
                  </div>
                </div>
              </aside>
            </section>

            {/* IRMAA */}
            <section id="irmaa">
              <h2 className="text-2xl font-bold text-[#1B3A6B] mb-4">IRMAA: Income-Related Premium Surcharges</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Social Security generally uses your 2025 modified adjusted gross income (MAGI) to determine your <strong>2027 income-related monthly adjustment amount (IRMAA)</strong>. The monthly premium already includes the surcharge. See the <a className="underline" href="https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles">CMS income tables</a> for special rules if you lived with your spouse and filed separately.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#1B3A6B] text-white">
                      <th className="text-left p-3 rounded-tl-lg">Individual Income (2025)</th>
                      <th className="text-left p-3">Married Filing Jointly</th>
                      <th className="text-left p-3">Monthly Premium</th>
                      <th className="text-left p-3 rounded-tr-lg">IRMAA Surcharge</th>
                    </tr>
                  </thead>
                  <tbody>
                    {irmaaBrackets.map((row, i) => (
                      <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        <td className="p-3 text-gray-800 border-b border-gray-100">{row.income}</td>
                        <td className="p-3 text-gray-700 border-b border-gray-100">{row.mfj}</td>
                        <td className="p-3 font-semibold text-[#1B3A6B] border-b border-gray-100">{row.premium}</td>
                        <td className="p-3 border-b border-gray-100">
                          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${row.surcharge === "$0" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
                            {row.surcharge}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-gray-500 mt-2">IRMAA also applies to <strong>Part D</strong> premiums. You can appeal an IRMAA determination if your income has decreased due to a life-changing event (retirement, divorce, death of spouse).</p>
            </section>

            {/* Eligibility */}
            <section id="eligibility">
              <h2 className="text-2xl font-bold text-[#1B3A6B] mb-4">Who Qualifies for Medicare Part B?</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                You're eligible for Part B if you're eligible for Part A. This includes U.S. citizens and permanent residents who are age 65 or older, or under 65 with a qualifying disability, ESRD, or ALS. Unlike Part A, Part B always has a <strong>premium</strong> — there's no premium-free version.
              </p>
              <aside aria-label="Note: Part B Is Optional" className="bg-blue-50 border border-blue-200 rounded-xl p-5">
                <p className="font-semibold text-blue-900 mb-2">Part B Is Optional — But Declining Has Consequences</p>
                <p className="text-sm text-blue-800">Before delaying Part B, check whether you qualify for a Special Enrollment Period. COBRA and retiree coverage generally do not extend the window for enrolling after active employment ends.</p>
              </aside>
            </section>

            {/* Enrollment */}
            <section id="enrollment">
              <h2 className="text-2xl font-bold text-[#1B3A6B] mb-4">When to Enroll in Part B</h2>
              <ol className="space-y-4 list-none">
                {[
                  { title: "Initial Enrollment Period (IEP)", desc: "A 7-month window: 3 months before your 65th birthday month, your birthday month, and 3 months after. Enroll early to avoid a gap in coverage." },
                  { title: "Special Enrollment Period (SEP)", desc: "If you have employer coverage through active employment, you can delay Part B and enroll during an 8-month SEP after that coverage ends or employment ends — whichever comes first." },
                  { title: "General Enrollment Period (GEP)", desc: "You can sign up from January 1 to March 31 each year. Coverage starts the month after you sign up. A late enrollment penalty may apply." },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 p-5 bg-gray-50 rounded-xl border border-gray-200">
                    <div className="bg-[#1B3A6B] text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold shrink-0">{i + 1}</div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1"><strong>{item.title}</strong></p>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-5">
                <Link href="/original-medicare/medicare-parts/medicare-part-b-enrollment/" className="text-teal-700 underline hover:text-teal-900">
                  How to enroll in Medicare Part B: applications, documents, and enrollment periods
                </Link>
              </p>
            </section>

            {/* Penalty */}
            <section id="penalty">
              <h2 className="text-2xl font-bold text-[#1B3A6B] mb-4">Late Enrollment Penalty</h2>
              <aside aria-label="Warning: Late Enrollment Penalty" className="bg-red-50 border border-red-200 rounded-xl p-6 mb-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-red-600 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-red-900 text-lg mb-2">10% for each full year of delay</p>
                    <p className="text-sm text-red-800 mb-3">
                      Without an exception, each full 12 months of delay generally adds 10% of the standard premium. The dollar amount can change each year.
                    </p>
                    <p className="text-sm text-red-800">
                      A two-year delay adds 20%. In 2027, $209.40 × 1.20 gives $251.28, which Medicare rounds to <strong>$251.30 per month</strong>. See <a className="underline" href="https://www.medicare.gov/basics/costs/medicare-costs/avoid-penalties">Medicare’s penalty examples</a>.
                    </p>
                  </div>
                </div>
              </aside>
              <p className="text-sm text-gray-600">
                If you had group health coverage through current employment, ask Social Security which months count. Our <Link className="underline" href="/tools/part-b-penalty-calculator/">Part B penalty calculator</Link> estimates costs for first-time enrollment without exceptions.
              </p>
            </section>

            {/* FAQs */}
            <section id="faqs">
              <h2 className="text-2xl font-bold text-[#1B3A6B] mb-6">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                    <button
                      className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-gray-50 transition-colors"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    >
                      <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                    {openFaq === i && (
                      <div className="px-5 pb-5 text-gray-700 text-sm leading-relaxed border-t border-gray-100 pt-4">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </article>
        </div>

        {/* CTA Banner */}
        <section className="bg-[#1B3A6B] text-white py-12 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-3">Questions about Your Part B Coverage?</h2>
            <p className="text-blue-100 mb-6">Our licensed Medicare agents can explain your benefits, help you understand IRMAA, and find the right <strong>Medigap</strong> plan to cover the 20% coinsurance — at no cost to you.</p>
            <a href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "medicare_part_b" })} className="invoca-phone inline-flex items-center gap-2 bg-[#E8871E] hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors">
              <Phone className="w-5 h-5" aria-hidden="true" />
              Call (888) 335-8996
            </a>
          </div>
        </section>
      </main>
  );
}
