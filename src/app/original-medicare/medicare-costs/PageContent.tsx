"use client";
import GuideCta from "@/components/GuideCta";
/**
 * Medicare Costs Page
 * URL: /original-medicare/medicare-costs
 * Covers: 2027 Part A/B/C/D premiums, deductibles, coinsurance, IRMAA
 */
import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Phone, DollarSign, AlertTriangle } from "lucide-react";
import { FAQSchema, BreadcrumbSchema, ArticleSchema } from "@/components/schema";
import { trackCtaClick } from "@/lib/analytics";
import ZipFormModal from "@/components/ZipFormModal";

const faqs = [
  {
    q: "How much does Medicare cost per month in 2027?",
    a: "Standard Part B costs $209.40 a month in 2027. Most people pay no Part A premium. Add any Medicare Advantage, Medigap or drug plan premiums that apply to your coverage.",
  },
  {
    q: "What is the Medicare Part B deductible for 2027?",
    a: "The Medicare Part B deductible for 2027 is $292/year. After meeting this deductible, Medicare typically pays 80% of covered services and you pay the remaining 20% coinsurance — with no out-of-pocket maximum under Original Medicare.",
  },
  {
    q: "What is the Medicare Part A deductible for 2027?",
    a: "The Part A hospital deductible is $1,776 per benefit period. You may owe it more than once a year if you start another benefit period.",
  },
  {
    q: "Do higher-income people pay more for Medicare?",
    a: "In 2027, income-related monthly adjustments generally begin above $112,000 in modified adjusted gross income for individuals or $224,000 for joint filers. Social Security usually uses your 2025 tax return.",
  },
  {
    q: "Is there an out-of-pocket maximum with Original Medicare?",
    a: "No. Original Medicare (Parts A and B) has no annual out-of-pocket maximum. Your costs could be unlimited in a serious illness. This is one of the primary reasons many beneficiaries add a Medicare Supplement (Medigap) plan, which can cap or eliminate most out-of-pocket costs.",
  },
];

export default function MedicareCosts() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <article className="min-h-screen bg-white">
      <FAQSchema faqs={faqs}  />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.medicarefaq.com/" },
          { name: "Original Medicare", url: "https://www.medicarefaq.com/original-medicare/" },
          { name: "Medicare Costs", url: "https://www.medicarefaq.com/original-medicare/medicare-costs/" },
        ]}
      />
      <ArticleSchema
        title="How Much Does Medicare Cost in 2027? | Medicare Premiums & Deductibles"
        description="See the 2027 Medicare costs for Parts A, B, C, and D — including premiums, deductibles, coinsurance, and out-of-pocket limits."
        url="https://www.medicarefaq.com/original-medicare/medicare-costs/"
        datePublished="2024-01-15T00:00:00+00:00"
        dateModified="2026-12-16T00:00:00+00:00"
        authorName="David Haass"
        authorUrl="https://www.medicarefaq.com/about/"
        imageUrl="https://www.medicarefaq.com/images/medicarefaq-cover.jpg"
      />

      {/* Hero */}
      <section className="bg-[#1B2A4A] text-white py-12 px-4">
        <div className="container max-w-5xl">
          <nav className="text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/original-medicare" className="hover:text-white">Original Medicare</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Medicare Costs</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">How Much Does Medicare Cost in 2027?</h1>
          <p className="text-lg text-blue-100 max-w-3xl">
            Budget for premiums, deductibles and cost sharing. Compare the <a className="underline" href="https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles">CMS Part A and B figures</a> and <a className="underline" href="https://www.cms.gov/files/document/2027-announcement.pdf#page=95">Part D limits</a> for 2027.
          </p>
        </div>
      </section>

      <div className="container max-w-5xl py-10">

        {/* 2027 Cost Summary Table */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#1B2A4A] mb-6">2027 Medicare Premium Chart</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[#1B2A4A] text-white">
                  <th className="text-left p-3">Medicare Part</th>
                  <th className="text-left p-3">Monthly Premium</th>
                  <th className="text-left p-3">Deductible</th>
                  <th className="text-left p-3">Coinsurance / Copay</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="p-3 font-semibold"><Link href="/original-medicare/medicare-parts/medicare-part-a" className="text-[#0D9488] hover:underline">Part A (Hospital)</Link></td>
                  <td className="p-3">$0 (most people)</td>
                  <td className="p-3">$1,776/benefit period</td>
                  <td className="p-3">Days 61 to 90 cost $444/day. Each of your 60 lifetime reserve days costs $888 when used after day 90.</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="p-3 font-semibold"><Link href="/original-medicare/medicare-parts/medicare-part-b" className="text-[#0D9488] hover:underline">Part B (Medical)</Link></td>
                  <td className="p-3">$209.40/month</td>
                  <td className="p-3">$292/year</td>
                  <td className="p-3">20% of Medicare-approved amount</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="p-3 font-semibold"><Link href="/medicare-part-c/medicare-advantage-plans" className="text-[#0D9488] hover:underline">Part C (Medicare Advantage)</Link></td>
                  <td className="p-3">Varies by plan, plus Part B</td>
                  <td className="p-3">Varies by plan</td>
                  <td className="p-3">Varies; annual OOP max required</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 font-semibold"><Link href="/original-medicare/medicare-parts/medicare-part-d/" className="text-[#0D9488] hover:underline">Part D (Drugs)</Link></td>
                  <td className="p-3"><a href="https://www.cms.gov/newsroom/press-releases/medicare-advantage-medicare-prescription-drug-programs-expected-remain-stable-2027" className="underline">$36 projected monthly average</a> for stand-alone plans</td>
                  <td className="p-3">Up to $700/year</td>
                  <td className="p-3">$2,400 limit for covered Part D drugs, excluding premiums and noncovered drugs</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <div className="mb-10"><GuideCta variant="medicare" /></div>
        {/* Part A Costs */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-[#1B2A4A] mb-4">
            <Link href="/original-medicare/medicare-parts/medicare-part-a" className="hover:underline">Medicare Part A Cost</Link>
          </h2>
          <p className="text-gray-700 mb-4">
            Most people qualify for premium-free Part A through their own or a spouse’s work record. If you buy Part A, the 2027 monthly premium is generally $328 for 30 to 39 qualifying quarters or $597 for fewer than 30.
          </p>
          <p className="text-gray-700">
            The <strong>$1,776 inpatient deductible</strong> applies per benefit period. A period begins with inpatient admission and ends after 60 consecutive days without inpatient hospital care or skilled care in a skilled nursing facility. For a covered skilled nursing stay, days 21 to 100 cost $222 per day in 2027.
          </p>
        </section>

        {/* Part B Costs */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-[#1B2A4A] mb-4">
            <Link href="/original-medicare/medicare-parts/medicare-part-b" className="hover:underline">Medicare Part B Cost</Link>
          </h2>
          <p className="text-gray-700 mb-4">
            The standard 2027 Part B premium is <strong>$209.40/month</strong>. After meeting the <strong>$292 annual deductible</strong>, Medicare generally pays 80% of the Medicare-approved amount for covered Part B services and you pay 20% — with no out-of-pocket cap. This 20% coinsurance is unlimited, which is why many beneficiaries add a <Link href="/medicare-supplement-plans" className="text-[#0D9488] hover:underline">Medigap supplement plan</Link>.
          </p>
        </section>

        {/* IRMAA */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-[#1B2A4A] mb-4">Medicare Costs and IRMAA (Higher-Income Surcharges)</h2>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" aria-hidden="true" />
              <p className="text-sm text-amber-800">
                In 2027, Part B and Part D income-related surcharges generally start above <strong>$112,000</strong> in modified adjusted gross income for individuals or <strong>$224,000</strong> for joint filers. Social Security usually uses your 2025 return. Special rules apply to married people filing separately.
              </p>
            </div>
          </div>
        </section>

        {/* Medigap CTA */}
        <section className="mb-10">
          <div className="bg-[#1B2A4A] text-white rounded-2xl p-8">
            <h2 className="text-xl font-bold mb-3">Lower Your Medicare Out-of-Pocket Costs</h2>
            <p className="text-blue-100 mb-4">
              A <Link href="/medicare-supplement-plans" className="text-teal-300 hover:text-white underline">Medicare Supplement (Medigap) plan</Link> can cover most or all of Medicare's cost-sharing, giving you predictable costs for a monthly premium. <Link href="/medicare-supplement-plans/plan-g" className="text-teal-300 hover:text-white underline">Plan G</Link> is the most popular choice in 2027.
            </p>
            <ZipFormModal
              coverageType="ms"
              triggerLabel="Compare Medigap Rates"
              triggerClassName="inline-block bg-[#0D9488] hover:bg-teal-600 text-white font-semibold px-6 py-3 rounded-full transition-colors text-sm"
              pageSection="medicare_costs"
              triggerId="compare-medigap-rates-costs"
            />
          </div>
        </section>

        {/* FAQs */}
        <section id="faqs">
          <h2 className="text-2xl font-bold text-[#1B2A4A] mb-6">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  className="w-full text-left p-5 flex justify-between items-center hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-[#1B2A4A] pr-4">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-gray-700 text-sm leading-relaxed border-t border-gray-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        <section className="mt-10">
          <h2 className="text-xl font-bold text-[#1B2A4A] mb-4">Related Medicare Topics</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <a href="/original-medicare/medicare-eligibility/" className="group p-5 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 transition-colors">
              <h3 className="font-semibold text-slate-900 group-hover:text-blue-700 text-sm mb-1">Medicare Eligibility</h3>
              <p className="text-xs text-slate-500">Who qualifies for Medicare</p>
            </a>
            <a href="/original-medicare/medicare-coverage/" className="group p-5 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 transition-colors">
              <h3 className="font-semibold text-slate-900 group-hover:text-blue-700 text-sm mb-1">Medicare Coverage</h3>
              <p className="text-xs text-slate-500">What Original Medicare covers</p>
            </a>
          </div>
        </section>
        </section>
      </div>
    </article>
  );
}
