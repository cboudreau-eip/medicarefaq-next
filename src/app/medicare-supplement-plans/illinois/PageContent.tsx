"use client";

/**
 * Illinois Medicare Supplement Comparison Page
 * Route: /medicare-supplement-plans/illinois/
 * Educational policy comparison aligned with the Illinois state hub.
 */

import { IllinoisCarrierComparison, IllinoisMedigapReferences } from "@/components/IllinoisMedigapReferences";
import Link from "next/link";
import { ChevronDown, Phone, ArrowRight, Shield, Building2, CheckCircle2, XCircle, Info, MapPin, Clock, AlertTriangle } from "lucide-react";
import ArticleGuideCta from "@/components/ArticleGuideCta";
import ZipFormModal from "@/components/ZipFormModal";
import {
  ILLINOIS_CARRIERS,
  ILLINOIS_STATS,
  ILLINOIS_FAQS,
  type IllinoisCarrier,
} from "@/lib/illinois-medigap-data";
import { trackPhoneClick } from "@/lib/analytics";

function CarrierCard({carrier}: {carrier: IllinoisCarrier; rank: number}) { return <div className="border border-slate-200 rounded-xl p-5"><div className="flex flex-col md:flex-row gap-5"><div className="flex-1"><h3 className="text-lg font-bold text-slate-900">{carrier.displayName}</h3><p className="text-sm text-slate-600 mt-2">Ask whether this insurer offers the policy you want for your address and effective date, and request its legal issuer name, written premium, discounts and renewal pricing. This quote request is not a confirmation of availability or a carrier ranking.</p></div><div className="flex flex-col gap-2 md:w-48 shrink-0">
            <ZipFormModal
              pageSection="illinois_carrier_card"
              triggerId={`illinois-carrier-${carrier.id}`}
              coverageType="ms"
              title={`Compare ${carrier.name} Rates in Illinois`}
              subtitle={`Enter your ZIP code to see personalized ${carrier.name} Medigap rates in your area of Illinois.`}
              buttonLabel="Get a Quote"
              trigger={
                <button className="w-full inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-4 py-2.5 rounded-lg transition-colors text-sm">
                  Get a Quote <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              }
            />
            <a
              href="tel:+18883358996"
              
              data-invoca-phone-number="18883358996"
              onClick={() =>
                trackPhoneClick({
                  phone_number: "(888) 335-8996",
                  page_section: "illinois_carrier_card",
                })
              }
              className="invoca-phone w-full inline-flex items-center justify-center gap-2 border border-slate-300 hover:border-blue-400 text-slate-700 font-medium px-4 py-2.5 rounded-lg transition-colors text-sm"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" /> (888) 335-8996
            </a>
          </div>
</div></div>; }

/* ─── FAQ Accordion ─── */
function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group border border-slate-200 rounded-lg overflow-hidden">
      <summary className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-50 transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <span className="font-semibold text-slate-900 text-sm pr-4">{question}</span>
        <ChevronDown className="w-5 h-5 text-slate-400 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="px-4 pb-4">
        <p className="text-sm text-slate-600 leading-relaxed">{answer}</p>
      </div>
    </details>
  );
}

/* ─── Main Page Content ─── */
export default function IllinoisPageContent() {
  return (
    <article className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 pt-8 pb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-teal-400 rounded-full blur-3xl" />
        </div>
        <div className="container relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-6 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronDown className="w-3 h-3 rotate-[-90deg]" aria-hidden="true" />
            <Link
              href="/medicare-supplement-plans"
              className="hover:text-white transition-colors"
            >
              Medicare Supplement
            </Link>
            <ChevronDown className="w-3 h-3 rotate-[-90deg]" aria-hidden="true" />
            <span className="text-teal-400">Illinois</span>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center">
              <span className="text-2xl font-black text-white">IL</span>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full border bg-teal-100 text-teal-800 border-teal-200">
              Sources checked December 1, 2026
            </span>
            <span className="text-xs font-bold px-3 py-1 rounded-full border bg-blue-100 text-blue-800 border-blue-200">
              Illinois Medigap Guide
            </span>
          </div>

          <h1
            className="text-3xl md:text-5xl font-bold text-white mb-3 max-w-3xl"
            style={{ fontFamily: "'Merriweather', serif" }}
          >
            Medicare Supplement Plans in Illinois: Coverage and Costs
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mb-6">Compare Medigap benefits, policy costs and Illinois enrollment protections. Medigap supplements Original Medicare; it does not replace it or pay Medicare Advantage cost sharing.</p>

          <p className="text-slate-300 mb-6"><Link href="/medicare-by-state/illinois/" className="text-white underline">Start with the Illinois Medicare hub</Link> for all coverage choices, enrollment and local help.</p>
          <div className="flex flex-wrap gap-3">
            <ZipFormModal
              pageSection="illinois_hero"
              triggerId="illinois-hero-compare"
              coverageType="ms"
              title="Compare Illinois Medigap Rates"
              subtitle="Enter your ZIP code to see personalized rates from Medigap insurers in your area of Illinois."
              buttonLabel="Compare Plans"
              trigger={
                <button className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                  Compare Illinois Rates <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              }
            />
            <a
              href="tel:+18883358996"
              
              data-invoca-phone-number="18883358996"
              onClick={() =>
                trackPhoneClick({
                  phone_number: "(888) 335-8996",
                  page_section: "illinois_hero",
                })
              }
              className="invoca-phone inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-colors border border-white/20"
            >
              <Phone className="w-4 h-4" aria-hidden="true" /> Talk to an Agent
            </a>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-12 border-b border-slate-100">
        <div className="container max-w-4xl">
          <p className="text-slate-700 text-base leading-relaxed mb-4">Start by comparing plan letters, then request quotes for the same policy version. Your age, location, tobacco status, discounts, eligibility and effective date can affect the premium. There is no single statewide price established by this guide.</p>
          <p className="text-slate-700 text-base leading-relaxed">Plan G and Plan N are two options to compare. Neither covers the Part B deductible. Standard Plan G covers Part B excess charges; Plan N does not and can require certain office and emergency-room copays. The coverage chart below describes these differences.</p>
          <ArticleGuideCta path="/medicare-supplement-plans/illinois/" />
        </div>
      </section>

      {/* Carrier Cards Section */}
      <section className="py-12">
        <div className="container max-w-4xl">
          <h2
            className="text-2xl md:text-3xl font-bold text-slate-900 mb-2"
            style={{ fontFamily: "'Merriweather', serif" }}
          >
            Request Illinois Medicare Supplement quotes
          </h2>
          <p className="text-slate-600 mb-8">Ask insurers about availability and terms using the quote options below. This is not a complete insurer directory or a ranked shortlist. Review the sourced carrier-document comparison below, and ask an agent which insurers they represent.</p>

          <div className="space-y-4">
            {ILLINOIS_CARRIERS.map((carrier, i) => (
              <CarrierCard key={carrier.id} carrier={carrier} rank={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* Premium Comparison Table */}
      <section className="py-12 bg-slate-50">
        <div className="container max-w-4xl">
          <h2
            className="text-2xl md:text-3xl font-bold text-slate-900 mb-2"
            style={{ fontFamily: "'Merriweather', serif" }}
          >
            Medicare Supplement Prices in Illinois
          </h2>
          <p className="text-slate-600 mb-6">For a meaningful price comparison, obtain quotes for the same person, plan letter, policy version and effective date. Check how discounts and rating methods affect future premiums.</p>

          <IllinoisCarrierComparison />

          <div className="mt-6 text-center">
            <ZipFormModal
              pageSection="illinois_premium_table"
              triggerId="illinois-premium-table-cta"
              coverageType="ms"
              title="See Rates in Your Illinois ZIP Code"
              subtitle="Premiums vary by city in Illinois. Enter your ZIP code to see quotes from participating insurers in your area."
              buttonLabel="Compare Plans"
              trigger={
                <button className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                  <MapPin className="w-4 h-4" aria-hidden="true" /> See Rates in Your ZIP Code
                </button>
              }
            />
          </div>
        </div>
      </section>

      {/* Plan G vs Plan N Breakdown */}
      <section className="py-12">
        <div className="container max-w-4xl">
          <h2
            className="text-2xl md:text-3xl font-bold text-slate-900 mb-2"
            style={{ fontFamily: "'Merriweather', serif" }}
          >
            Plan G vs. Plan N in Illinois
          </h2>
          <p className="text-slate-600 mb-6">Compare selected standard Plan G and Plan N benefits below. This is not a complete policy description; high-deductible Plan G is a separate version. Read the individual Illinois guides for additional detail.</p>

          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-blue-900 text-white">
                    <th className="text-left px-5 py-3 font-semibold">
                      Coverage Feature
                    </th>
                    <th className="text-center px-5 py-3 font-semibold">
                      Plan G
                    </th>
                    <th className="text-center px-5 py-3 font-semibold">
                      Plan N
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      feature: "Part A hospital coinsurance",
                      g: { covered: true },
                      n: { covered: true },
                    },
                    {
                      feature: "Part B coinsurance (20%)",
                      g: { covered: true },
                      n: { covered: true, note: "*" },
                    },
                    {
                      feature: "Part A deductible ($1,736 in 2026; $1,776 in 2027)",
                      g: { covered: true },
                      n: { covered: true },
                    },
                    {
                      feature: "Part B deductible ($283 in 2026; $292 in 2027)",
                      g: { covered: false },
                      n: { covered: false },
                    },
                    {
                      feature: "Part B excess charges",
                      g: { covered: true },
                      n: { covered: false },
                    },
                    {
                      feature: "Skilled nursing coinsurance",
                      g: { covered: true },
                      n: { covered: true },
                    },
                    {
                      feature: "Foreign travel emergency (80%, subject to policy limits)",
                      g: { covered: true },
                      n: { covered: true },
                    },
                    {
                      feature: "Office visit copay",
                      g: { text: "$0" },
                      n: { text: "Up to $20" },
                    },
                    {
                      feature: "ER copay (no admission)",
                      g: { text: "$0" },
                      n: { text: "Up to $50" },
                    },
                    {
                      feature: "Monthly premium",
                      g: {
                        text: ILLINOIS_STATS.averagePlanGPremium,
                        bold: true,
                      },
                      n: {
                        text: ILLINOIS_STATS.averagePlanNPremium,
                        bold: true,
                      },
                    },
                  ].map((row, i) => (
                    <tr
                      key={i}
                      className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}
                    >
                      <td
                        className={`px-5 py-3 text-slate-700 ${
                          row.g.bold ? "font-semibold" : ""
                        }`}
                      >
                        {row.feature}
                      </td>
                      <td className="px-5 py-3 text-center">
                        {row.g.text ? (
                          <span
                            className={`font-${
                              row.g.bold ? "bold" : "semibold"
                            } text-slate-900`}
                          >
                            {row.g.text}
                          </span>
                        ) : row.g.covered ? (
                          <span className="text-emerald-600 font-semibold">
                            <CheckCircle2 className="w-4 h-4 inline" aria-hidden="true" /> Covered
                          </span>
                        ) : (
                          <span className="text-red-500 font-semibold">
                            <XCircle className="w-4 h-4 inline" aria-hidden="true" /> Not covered
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3 text-center">
                        {row.n.text ? (
                          <span
                            className={`font-${
                              row.n.bold ? "bold" : "semibold"
                            } ${
                              row.n.text.startsWith("Up to")
                                ? "text-amber-600"
                                : "text-slate-900"
                            }`}
                          >
                            {row.n.text}
                          </span>
                        ) : row.n.covered ? (
                          <span className="text-emerald-600 font-semibold">
                            <CheckCircle2 className="w-4 h-4 inline" aria-hidden="true" /> Covered
                            {row.n.note}
                          </span>
                        ) : (
                          <span className="text-red-500 font-semibold">
                            <XCircle className="w-4 h-4 inline" aria-hidden="true" /> Not covered
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-5 py-3 bg-slate-50 border-t border-slate-200">
              <p className="text-xs text-slate-500">
                *Plan N covers Part B coinsurance but may charge up to $20 for
                some office visits and up to $50 for ER visits that do not result
                in inpatient admission.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Illinois-Specific Notes */}
      <section className="py-12 bg-slate-50">
        <div className="container max-w-4xl">
          <h2
            className="text-2xl md:text-3xl font-bold text-slate-900 mb-6"
            style={{ fontFamily: "'Merriweather', serif" }}
          >
            Illinois Medigap Rules You Should Know
          </h2>

          <div className="space-y-4">
            <div className="p-5 bg-white border border-slate-200 rounded-xl flex items-start gap-3">
              <Clock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-slate-900 mb-1">
                  6-Month Open Enrollment Period
                </p>
                <p className="text-sm text-slate-600">
                  Your Medigap Open Enrollment Period is a one-time 6-month
                  window that starts the first month you are 65 or older and
                  enrolled in Medicare Part B. During this period, carriers
                  cannot deny you coverage or charge more due to pre-existing
                  health conditions. This is the best time to enroll in Medigap
                  in Illinois.
                </p>
              </div>
            </div>

            <div className="p-5 bg-white border border-amber-200 rounded-xl flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-slate-900 mb-1">
                  Illinois Birthday Rule: Ages 65–75
                </p>
                <p className="text-sm text-slate-600">Existing Medigap policyholders ages 65 through 75 have a 45-day window beginning on their birthday to buy equal or lesser benefits from the same issuer or an affiliate authorized in Illinois, with protection against health-based denial or pricing discrimination. The rule does not allow unrestricted carrier changes or benefit upgrades. <Link href="/blog/illinois-birthday-rule/" className="text-blue-700 underline">Read the Illinois switching guide</Link>.</p>
              </div>
            </div>

            <div className="p-5 bg-white border border-slate-200 rounded-xl flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-slate-900 mb-1">
                  Compare Rating Methods
                </p>
                <p className="text-sm text-slate-600">Ask how the insurer rates the exact policy. Attained-age premiums can rise as you age; issue-age and community-rated policies use different methods. Inflation and other factors can still raise premiums. Initial enrollment does not lock in a lifelong price.</p>
              </div>
            </div>

            <div className="p-5 bg-white border border-slate-200 rounded-xl flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-slate-900 mb-1">
                  Plan F Legacy Enrollees
                </p>
                <p className="text-sm text-slate-600">People first eligible for Medicare on or after January 1, 2020 cannot buy Plan F or Plan C. Existing Plan F policyholders may keep coverage. A switch to Plan G may qualify for Illinois birthday-rule protection if the age, issuer or affiliate, timing and benefit conditions are met; otherwise check any separate enrollment rights or underwriting requirements.</p>
              </div>
            </div>

            <div className="p-5 bg-white border border-slate-200 rounded-xl flex items-start gap-3">
              <Shield className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-slate-900 mb-1">
                  Illinois SHIP - Free Medicare Counseling
                </p>
                <p className="text-sm text-slate-600">
                  Illinois has a Senior Health Insurance Program (SHIP) that
                  provides free, unbiased Medicare counseling from trained
                  volunteers. SHIP counselors can help you compare Medigap plans,
                  understand your options, and navigate enrollment. The program is
                  available to all Illinois Medicare beneficiaries and their
                  families at no cost.
                </p>
              </div>
            </div>

            <div className="p-5 bg-white border border-slate-200 rounded-xl flex items-start gap-3">
              <Building2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-slate-900 mb-1">
                  Regulated by the Illinois Department of Insurance
                </p>
                <p className="text-sm text-slate-600">
                  All Medigap plans in Illinois are regulated by the Illinois
                  Department of Insurance (IDOI). The IDOI maintains consumer
                  resources for comparing plans and handles complaints against
                  carriers. Illinois also enforces a 30-day free-look period,
                  allowing you to return a new policy for a full refund if you are
                  not satisfied.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <IllinoisMedigapReferences current="supplement" />

      {/* ─── Explore Plans Section ─── */}
      <section className="py-12 bg-white border-t border-slate-100">
        <div className="container max-w-5xl">
          <h2
            className="text-2xl md:text-3xl font-bold text-slate-900 mb-2"
            style={{ fontFamily: "'Merriweather', serif" }}
          >
            Explore Illinois Medicare Supplement Plans
          </h2>
          <p className="text-slate-600 mb-8">
            Compare rates and coverage details for specific plan types available to Illinois Medicare beneficiaries.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <a
              href="/medicare-supplement-plans/illinois/plan-g/"
              className="group block bg-white border-2 border-teal-200 hover:border-teal-500 rounded-2xl p-6 transition-all hover:shadow-lg"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center">
                  <span className="text-teal-700 font-bold text-sm">G</span>
                </div>
                <div>
                  <div className="font-bold text-slate-900">Plan G Rates</div>
                  <div className="text-xs text-teal-600 font-medium">Standard Benefits</div>
                </div>
              </div>
              <p className="text-sm text-slate-600 mb-3">
                Understand standard Plan G benefits, remaining expenses and how to compare policy quotes.
              </p>
              <p className="text-sm text-teal-700 mt-2 font-medium">Check the birthday rule’s age, issuer or affiliate, timing and benefit restrictions before switching.</p>
              <div className="flex items-center gap-1 text-teal-600 font-semibold text-sm group-hover:gap-2 transition-all mt-3">
                Compare IL Plan G Rates
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </div>
            </a>
            <a
              href="/medicare-supplement-plans/illinois/plan-n/"
              className="group block bg-white border-2 border-blue-200 hover:border-blue-500 rounded-2xl p-6 transition-all hover:shadow-lg"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <span className="text-blue-700 font-bold text-sm">N</span>
                </div>
                <div>
                  <div className="font-bold text-slate-900">Plan N Rates</div>
                  <div className="text-xs text-blue-600 font-medium">Lower Premiums</div>
                </div>
              </div>
              <p className="text-sm text-slate-600 mb-3">
                Compare premiums against office and emergency-room copays, excess charges and your expected care.
              </p>
              <div className="flex items-center gap-1 text-blue-600 font-semibold text-sm group-hover:gap-2 transition-all mt-3">
                Compare Plan N Rates
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </div>
            </a>
            <Link href="/medicare-supplement-plans/high-deductible-plan-g/" className="block bg-slate-50 border-2 border-slate-200 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-slate-200 rounded-xl flex items-center justify-center">
                  <span className="text-slate-500 font-bold text-sm">HD</span>
                </div>
                <div>
                  <div className="font-bold text-slate-700">High-Deductible Plan G</div>
                  <div className="text-xs text-slate-500 font-medium">National Guide</div>
                </div>
              </div>
              <p className="text-sm text-slate-500 mb-3">
                A separate version with a higher deductible. Compare premium savings against the additional costs you could pay.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 bg-slate-50">
        <div className="container max-w-4xl">
          <h2
            className="text-2xl md:text-3xl font-bold text-slate-900 mb-6"
            style={{ fontFamily: "'Merriweather', serif" }}
          >
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {ILLINOIS_FAQS.map((faq, i) => (
              <FAQItem key={i} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12">
        <div className="container max-w-4xl">
          <div className="p-8 bg-gradient-to-br from-blue-900 to-slate-900 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-3">
              Compare Medigap Options in Your Illinois ZIP Code
            </h3>
            <p className="text-slate-300 mb-6 max-w-2xl">
              Enter your ZIP code to explore quotes from participating insurers.
              Confirm your enrollment protections, policy version and effective
              date before applying.
            </p>
            <div className="flex flex-wrap gap-3">
              <ZipFormModal
                pageSection="illinois_bottom_cta"
                triggerId="illinois-bottom-cta-compare"
                coverageType="ms"
                title="Compare Illinois Medigap Rates"
                subtitle="Enter your ZIP code to explore Medigap options from participating insurers in your area of Illinois."
                buttonLabel="Compare Plans"
                trigger={
                  <button className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                    Compare Illinois Rates <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                }
              />
              <a
                href="tel:+18883358996"
                
                data-invoca-phone-number="18883358996"
                onClick={() =>
                  trackPhoneClick({
                    phone_number: "(888) 335-8996",
                    page_section: "illinois_bottom_cta",
                  })
                }
                className="invoca-phone inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-colors border border-white/20"
              >
                <Phone className="w-4 h-4" aria-hidden="true" /> Call (888) 335-8996
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
