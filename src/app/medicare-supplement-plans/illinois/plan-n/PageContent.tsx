"use client";
import { IllinoisCarrierComparison, IllinoisMedigapReferences } from "@/components/IllinoisMedigapReferences";
import ArticleGuideCta from "@/components/ArticleGuideCta";
/**
 * Illinois Plan N Rate Comparison Page
 * Route: /medicare-supplement-plans/illinois/plan-n/
 * Template for state-specific Plan N pages — data-driven, reusable pattern.
 */
import { useState } from "react";
import Link from "next/link";
import { Shield, ChevronDown, ChevronUp, Phone, ArrowRight, CheckCircle2, XCircle, DollarSign, Users, TrendingDown, Award, Info, MapPin, Calendar, HelpCircle } from "lucide-react";
import ZipFormModal from "@/components/ZipFormModal";
import { ILLINOIS_STATS } from "@/lib/illinois-medigap-data";
import { trackPhoneClick } from "@/lib/analytics";

/* ─── Constants ─── */
const STATE_NAME = "Illinois";
const PART_B_DEDUCTIBLE = "$283";
const PART_A_DEDUCTIBLE = "$1,736";

/* ─── Benefits Data ─── */
const PLAN_N_BENEFITS = [
  { benefit: "Part A hospital coinsurance and costs (up to 365 days after Medicare benefits are used)", covered: true },
  { benefit: "Part B coinsurance (except up to $20 for some office visits and up to $50 for ER visits without admission)", covered: true },
  { benefit: "Part A hospice care coinsurance or copayment", covered: true },
  { benefit: `Part A deductible (${PART_A_DEDUCTIBLE} in 2026)`, covered: true },
  { benefit: `Part B deductible (${PART_B_DEDUCTIBLE} in 2026)`, covered: false },
  { benefit: "Part B excess charges", covered: false },
  { benefit: "Blood (first 3 pints)", covered: true },
  { benefit: "Skilled nursing facility coinsurance", covered: true },
  { benefit: "Foreign travel emergency (80%, up to plan limits)", covered: true },
];

/* ─── Plan G vs Plan N Comparison ─── */
const PLAN_COMPARISON = [
  { feature: "Part B deductible", planG: "Not covered", planN: "Not covered" },
  { feature: "Part B coinsurance", planG: "100% covered", planN: "100% covered (with copays)" },
  { feature: "Office visit copay", planG: "None", planN: "Up to $20" },
  { feature: "ER copay (not admitted)", planG: "None", planN: "Up to $50" },
  { feature: "Part B excess charges", planG: "100% covered", planN: "Not covered" },
    ];

/* ─── FAQ Data ─── */
const FAQS = [
  {
    "q": "What is the cheapest Plan N in Illinois?",
    "a": "There is no statewide lowest price established by this guide. Request current quotes using the same age, ZIP code, tobacco status, policy version, discounts and effective date. Confirm eligibility before comparing prices."
  },
  {
    "q": "What costs remain with Plan N?",
    "a": "Plan N does not cover the Part B deductible or Part B excess charges. You may owe up to $20 for some office visits and up to $50 for emergency room visits without inpatient admission, plus premiums and noncovered services."
  },
  {
    "q": "Can I switch from Plan G to Plan N in Illinois?",
    "a": "A move to equal or lesser benefits may qualify during the Illinois birthday window if you meet the age, existing-policy and same-issuer/authorized-affiliate requirements. Ask the insurer to confirm the benefit comparison and effective date."
  },
  {
    "q": "Do all Plan N policies cover the same things?",
    "a": "The core benefits of standard Plan N are standardized. Compare the same policy version: Medicare Select restrictions, optional extras, prices and discounts can differ. High-deductible Plan G is a different version of Plan G."
  },
  {
    "q": "What is the Part B deductible for 2026 and 2027?",
    "a": "The national Part B deductible is $283 in 2026 and $292 in 2027. Neither Plan G nor Plan N pays it. Premiums and other expenses can still apply."
  },
  {
    "q": "Does Plan N include Part D prescription coverage?",
    "a": "No. A new Plan N policy does not include Part D. Compare a separate drug plan if needed. Medigap supplements Original Medicare and does not pay Medicare Advantage cost sharing."
  },
  {
    "q": "Can I use Plan N outside Illinois?",
    "a": "Standard Medigap generally follows Original Medicare provider access nationwide. Confirm that the provider accepts Medicare and will see you. Medicare Select policies can have network restrictions; Medicare coverage rules still apply."
  },
  {
    "q": "When can I buy Plan N in Illinois?",
    "a": "The federal six-month Medigap open enrollment period starts when you are both 65 or older and enrolled in Part B. Illinois also provides protections for qualifying disability-related enrollment before 65. Outside a protected window, underwriting may apply."
  },
  {
    "q": "Does Illinois have a birthday rule?",
    "a": "Illinois gives existing Medigap policyholders ages 65 through 75 a 45-day window beginning on their birthday to buy equal or lesser benefits from the same issuer or an affiliate authorized in Illinois, with protection against health-based denial or pricing discrimination. It does not permit an unrestricted carrier change or a benefit upgrade."
  }
];

export default function IllinoisPlanNContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="bg-white">
      {/* ─── SECTION 1: Hero ─── */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-20">
          {/* Breadcrumbs */}
          <nav className="flex flex-wrap items-center gap-2 text-sm text-blue-200 mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="text-blue-400">&gt;</span>
            <Link href="/medicare-supplement-plans" className="hover:text-white transition-colors">Medicare Supplement</Link>
            <span className="text-blue-400">&gt;</span>
            <Link href="/medicare-supplement-plans/illinois" className="hover:text-white transition-colors">{STATE_NAME}</Link>
            <span className="text-blue-400">&gt;</span>
            <span className="text-teal-400">Plan N</span>
          </nav>

          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-teal-400" aria-hidden="true" />
            <span className="bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Medicare Supplement
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
            Compare Medicare Supplement{" "}
            <span className="text-teal-400">Plan N</span> Coverage and Costs in{" "}
            <span className="text-teal-400">{STATE_NAME}</span>{" "}
            <span className="text-blue-300">(2026)</span>
          </h1>

          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-3xl">Plan N helps pay Original Medicare cost sharing but leaves the Part B deductible, specified office and emergency-room copays, and Part B excess charges for you to pay. Compare those costs alongside your premium.</p>

          <p className="text-sm text-blue-100 mb-6">Sources checked December 1, 2026. 2026 benefits with 2027 deductible context below. <Link href="/medicare-by-state/illinois/" className="underline text-white">Explore the Illinois Medicare hub</Link>.</p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <ZipFormModal
              coverageType="ms"
              pageSection="illinois_plan_n_hero"
              triggerId="il-plan-n-hero-compare"
              buttonLabel={`Compare ${STATE_NAME} Plan N Rates`}
              title={`Compare Plan N Rates in ${STATE_NAME}`}
              subtitle="Enter your ZIP code to see personalized Plan N rates from insurers in your area."
              trigger={
                <span className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-white font-bold px-8 py-4 rounded-xl text-lg transition-colors cursor-pointer shadow-lg shadow-teal-500/25">
                  Compare {STATE_NAME} Plan N Rates <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </span>
              }
            />
            <a
              href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "illinois_plan_n_hero" })}
              className="invoca-phone inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur text-white font-semibold px-6 py-4 rounded-xl text-lg transition-colors border border-white/20"
            >
              <Phone className="w-5 h-5" aria-hidden="true" /> Talk to an Agent
            </a>
          </div>
        </div>
      </section>

      {/* ─── SECTION 2: What Plan N Covers ─── */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">What Does Plan N Cover?</h2>
          <p className="text-slate-600 mb-8 max-w-3xl">The chart describes Plan N benefits, subject to Medicare coverage rules and policy limits. Part B coinsurance coverage has office-visit and emergency-room copay exceptions.</p>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-[1fr_auto] divide-y divide-slate-100">
              <div className="col-span-2 grid grid-cols-[1fr_auto] bg-slate-800 text-white px-6 py-3 font-semibold text-sm">
                <span>Benefit</span>
                <span>Plan N</span>
              </div>
              {PLAN_N_BENEFITS.map((item, i) => (
                <div key={i} className="col-span-2 grid grid-cols-[1fr_auto] px-6 py-3.5 items-center hover:bg-slate-50 transition-colors">
                  <span className="text-sm text-slate-700">{item.benefit}</span>
                  <span className="flex items-center justify-center">
                    {item.covered ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" aria-label="Covered" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-400" aria-label="Not covered" />
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <ArticleGuideCta path="/medicare-supplement-plans/illinois/plan-n/" />

          {/* Callout */}
          <div className="mt-6 bg-teal-50 border border-teal-200 rounded-xl p-5 flex gap-3">
            <Info className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-teal-900">Plan N can leave additional costs when you receive care: up to $20 for some office visits, up to $50 for ER visits without inpatient admission, and Part B excess charges. Neither Plan N nor Plan G covers the Part B deductible.</p>
          </div>
        </div>
      </section>

      <section className="py-16"><div className="max-w-5xl mx-auto px-4"><h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">Compare Plan N carriers and policy versions</h2><IllinoisCarrierComparison /></div></section>

      {/* ─── MID-ARTICLE CTA ─── */}
      <section className="py-8">
        <div className="max-w-5xl mx-auto px-4">
          <ZipFormModal
           coverageType="ms"
              pageSection="illinois_plan_n_mid"
           triggerId="il-plan-n-mid-compare"
           buttonLabel="Compare Plan N Rates"
           title={`Compare Plan N Rates in ${STATE_NAME}`}
           subtitle="Enter your ZIP code to see personalized Plan N rates from insurers in your area."
            trigger={
              <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 md:p-10 text-center cursor-pointer hover:shadow-xl transition-shadow group border-l-4 border-teal-500">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                  See Plan N Rates in Your ZIP Code
                </h3>
                <p className="text-slate-300 mb-6 max-w-xl mx-auto">
                  Rates vary significantly by location. Enter your zip code to see what carriers charge for Plan N in your area of {STATE_NAME}.
                </p>
                <span className="inline-flex items-center gap-2 bg-teal-500 group-hover:bg-teal-400 text-white font-bold px-8 py-3.5 rounded-xl text-lg transition-colors shadow-lg shadow-teal-500/25">
                  Compare Plan N Rates <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </span>
              </div>
            }
          />
        </div>
      </section>

      {/* ─── SECTION 4: How to Choose the Cheapest Plan N ─── */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">How to Find the Cheapest Plan N in {STATE_NAME}</h2>

          <div className="space-y-6 text-slate-700 leading-relaxed">
            <p>Standardized benefits do not make every policy identical in price or administration. Compare the exact policy version, rating method, discounts, service and renewal pricing. Ask whether a Medicare Select policy has provider restrictions. Obtain written quotes for the same applicant and effective date.</p>

            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-teal-600" aria-hidden="true" />
                Pricing Methods in {STATE_NAME}
              </h3>
              <p className="mb-4">Ask how each insurer prices the exact policy: attained-age premiums can rise as you age, while issue-age or community-rated policies use different methods. Inflation and other factors can still increase premiums. Compare renewal pricing as well as the initial quote.</p>
              <ul className="space-y-2 ml-1">
                <li className="flex gap-2"><span className="text-teal-600 font-bold">-</span> Ask which applicant details affect your quote</li>
                <li className="flex gap-2"><span className="text-teal-600 font-bold">-</span> Ask how age, inflation and discount changes affect renewals</li>
                <li className="flex gap-2"><span className="text-teal-600 font-bold">-</span> The carrier with the lowest rate at 65 may not be the lowest at 75</li>
                <li className="flex gap-2"><span className="text-teal-600 font-bold">-</span> Review rate history alongside the starting premium; neither predicts future increases</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                <TrendingDown className="w-5 h-5 text-teal-600" aria-hidden="true" />
                Discounts That Lower Your Premium
              </h3>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <Award className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong>Household discount:</strong> Ask about eligibility, the discount amount and how long it lasts. Household rules differ by insurer.
                  </div>
                </div>
                <div className="flex gap-3">
                  <DollarSign className="w-5 h-5 text-green-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong>Payment mode discount:</strong> Ask whether payment frequency or electronic payment changes the premium. Compare the annual total.
                  </div>
                </div>
                <div className="flex gap-3">
                  <Users className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong>Loyalty discount:</strong> Check whether any enrollment or other discount changes as you age or renew.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 5: Plan G vs Plan N ─── */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Plan G vs. Plan N in {STATE_NAME}: Which Saves You More?</h2>
          <p className="text-slate-600 mb-8">Plan G and Plan N share many standardized benefits. Plan N may have a lower quoted premium, but it has specified copayments and does not cover Part B excess charges. Compare quotes and expected care rather than assuming one plan is always cheaper.</p>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-800 text-white">
                  <th className="text-left px-5 py-3.5 font-semibold">Feature</th>
                  <th className="text-left px-5 py-3.5 font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-teal-400" aria-hidden="true" /> Plan G
                    </span>
                  </th>
                  <th className="text-left px-5 py-3.5 font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-blue-400" aria-hidden="true" /> Plan N
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PLAN_COMPARISON.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-3.5 font-medium text-slate-700">{row.feature}</td>
                    <td className="px-5 py-3.5 text-slate-900">{row.planG}</td>
                    <td className="px-5 py-3.5 text-slate-900">{row.planN}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-5 flex gap-3">
            <HelpCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm text-blue-900">
              <strong>Compare the tradeoff:</strong> Calculate the annual premium difference using actual quotes, then consider Plan N copays and possible excess charges. A lower premium alone does not establish lower total spending. Read both Illinois plan guides before deciding.
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 6: Illinois-Specific Rules ─── */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">{STATE_NAME} Medigap Rules You Need to Know</h2>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="w-5 h-5 text-blue-600" aria-hidden="true" />
                <h3 className="font-bold text-slate-900">Open Enrollment Period</h3>
              </div>
              <p className="text-sm text-slate-700">Your federal Medigap open enrollment period lasts six months, starting the first month you are both 65 or older and enrolled in Part B. Insurers cannot deny a policy they sell or charge more because of health during that period. It is not an annual fall enrollment window.</p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-5 h-5 text-green-600" aria-hidden="true" />
                <h3 className="font-bold text-slate-900">Birthday Rule (45 Days, Ages 65-75)</h3>
              </div>
              <p className="text-sm text-slate-700">Illinois gives existing Medigap policyholders ages 65 through 75 a 45-day window beginning on their birthday to buy equal or lesser benefits from the same issuer or an affiliate authorized in Illinois, with protection against health-based denial or pricing discrimination. It does not permit an unrestricted carrier change or a benefit upgrade.</p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-5 h-5 text-green-600" aria-hidden="true" />
                <h3 className="font-bold text-slate-900">Guaranteed Issue Rights</h3>
              </div>
              <p className="text-sm text-slate-700">Federal guaranteed-issue rights apply to specified situations and policy choices, with deadlines and documentation requirements. A loss of coverage does not automatically guarantee access to every Medigap policy. Check the event and policy eligibility before ending existing coverage.</p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-2 mb-3">
                <Info className="w-5 h-5 text-teal-600" aria-hidden="true" />
                <h3 className="font-bold text-slate-900">Policy Review and Illinois SHIP</h3>
              </div>
              <p className="text-sm text-slate-700">Ask the insurer about the 30-day policy review period and coordinate cancellation carefully. Do not assume a replacement automatically cancels your existing policy. Illinois Senior Health Insurance Program (SHIP) provides free counseling at 1-800-252-8966 (711 TRS).</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 7: How to Enroll ─── */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">How to Enroll in Plan N in {STATE_NAME}</h2>

          <div className="space-y-6">
            {[
              {
                step: 1,
                title: "Confirm you have Medicare Part A and Part B",
                desc: "You must be enrolled in both Medicare Part A and Part B before you can purchase a Medigap plan. If you are turning 65, make sure your Part B enrollment is active.",
              },
              {
                step: 2,
                title: "Compare rates from multiple carriers",
                desc: "Request quotes for the same policy version and effective date. Compare discounts, renewal pricing and service, then confirm that you qualify for the policy.",
              },
              {
                step: 3,
                title: "Apply during your open enrollment period",
                desc: "Confirm whether federal open enrollment, guaranteed issue or an Illinois protection applies. Otherwise, underwriting may apply.",
              },
              {
                step: 4,
                title: `Review your policy during the ${ILLINOIS_STATS.freeLookPeriod} free look period`,
                desc: "Confirm approval, effective dates and cancellation instructions in writing. Review your new policy before ending your old coverage; overlapping premiums may apply.",
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-5">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-lg">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-slate-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Inline CTA */}
          <div className="mt-10">
            <ZipFormModal
             coverageType="ms"
              pageSection="illinois_plan_n_enroll"
             triggerId="il-plan-n-enroll-compare"
             buttonLabel="Compare Plan N Rates"
             title={`Compare Plan N Rates in ${STATE_NAME}`}
             subtitle="Enter your ZIP code to see personalized Plan N rates from insurers in your area."
              trigger={
                <span className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-bold px-6 py-3.5 rounded-xl transition-colors cursor-pointer">
                  Compare Plan N Rates in {STATE_NAME} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              }
            />
          </div>
        </div>
      </section>

      {/* ─── SECTION 8: FAQs ─── */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">
            Frequently Asked Questions: Plan N in {STATE_NAME}
          </h2>

          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-slate-50 transition-colors"
                  aria-expanded={openFaq === i}
                >
                  <span className="font-semibold text-slate-900 pr-4">{faq.q}</span>
                  {openFaq === i ? (
                    <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-sm text-slate-700 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 9: Bottom CTA ─── */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <ZipFormModal
           coverageType="ms"
              pageSection="illinois_plan_n_bottom"
           triggerId="il-plan-n-bottom-compare"
           buttonLabel="Compare Plan N Rates"
           title={`Compare Plan N Rates in ${STATE_NAME}`}
           subtitle="Enter your ZIP code to see personalized Plan N rates from insurers in your area."
            trigger={
              <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 rounded-2xl p-10 md:p-14 text-center cursor-pointer hover:shadow-2xl transition-shadow group border-l-4 border-teal-500">
                <Shield className="w-12 h-12 text-teal-400 mx-auto mb-4" aria-hidden="true" />
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                  Compare Plan N Coverage and Rates in Your Area
                </h3>
                <p className="text-blue-200 mb-8 max-w-xl mx-auto">Request current quotes and compare the same benefits, policy version and effective date. Review total costs before applying.</p>
                <span className="inline-flex items-center gap-2 bg-teal-500 group-hover:bg-teal-400 text-white font-bold px-10 py-4 rounded-xl text-lg transition-colors shadow-lg shadow-teal-500/25">
                  Compare Plan N Rates <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </span>
                <p className="text-blue-300 text-sm mt-4">
                  Or call{" "}
                  <a
                    href="tel:+18883358996"  data-invoca-phone-number="18883358996"
                    onClick={(e) => { e.stopPropagation(); trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "illinois_plan_n_bottom" }); }}
                    className="invoca-phone text-teal-400 hover:text-teal-300 font-semibold underline"
                  >
                    (888) 335-8996
                  </a>{" "}
                  to speak with a licensed agent
                </p>
              </div>
            }
          />
        </div>
      </section>

      <IllinoisMedigapReferences current="n" />
      {/* ─── SECTION 10: Related Pages ─── */}
      <section className="py-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Related Pages</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/medicare-supplement-plans/illinois" className="inline-flex items-center gap-1.5 text-sm text-blue-700 hover:text-blue-900 bg-white px-4 py-2 rounded-lg border border-slate-200 hover:border-blue-300 transition-colors">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" /> All {STATE_NAME} Medigap Plans
            </Link>
            <Link href="/medicare-supplement-plans/plan-n" className="inline-flex items-center gap-1.5 text-sm text-blue-700 hover:text-blue-900 bg-white px-4 py-2 rounded-lg border border-slate-200 hover:border-blue-300 transition-colors">
              <Shield className="w-3.5 h-3.5" aria-hidden="true" /> Plan N National Overview
            </Link>
            <Link href="/medicare-supplement-plans/medigap-eligibility" className="inline-flex items-center gap-1.5 text-sm text-blue-700 hover:text-blue-900 bg-white px-4 py-2 rounded-lg border border-slate-200 hover:border-blue-300 transition-colors">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" /> Medigap Eligibility Guide
            </Link>
            <Link href="/medicare-supplement-plans/illinois/plan-g/" className="inline-flex items-center gap-1.5 text-sm text-blue-700 hover:text-blue-900 bg-white px-4 py-2 rounded-lg border border-slate-200 hover:border-blue-300 transition-colors">
              <Shield className="w-3.5 h-3.5" aria-hidden="true" /> Illinois Plan G Overview
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
