"use client";
import GuideCta from "@/components/GuideCta";
import CourseLayout from "@/components/CourseLayout";
import EddieProTip from "@/components/EddieProTip";
import CoverageGapCalculator from "@/components/CoverageGapCalculator";
import { PART_A_DEDUCTIBLE, PART_B_DEDUCTIBLE, DAILY_HOSPITAL, DAILY_RESERVE } from "./costs";
import { AlertTriangle, DollarSign, XCircle, TrendingUp } from "lucide-react";

export default function PageContent() {
  return (
    <CourseLayout currentLesson={4}>
      <p className="text-lg text-slate-600 mb-10 leading-relaxed">
        This lesson shows you exactly what Original Medicare leaves uncovered — in real dollar amounts.
        Understanding these gaps is what motivates most people to get supplemental coverage.
      </p>

      {/* The 20% Problem */}
      <div className="mb-10">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-9 h-9 bg-red-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
            <TrendingUp className="w-5 h-5 text-red-700" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Merriweather', serif" }}>
            The 20% Problem: No Out-of-Pocket Maximum
          </h2>
        </div>
        <div className="ml-12">
          <p className="text-slate-700 leading-relaxed mb-4">
            For most outpatient services in 2027, after the ${PART_B_DEDUCTIBLE} annual Part B deductible, Medicare pays 80% of
            the approved amount and you pay 20%.{" "}
            <strong>Original Medicare has no annual out-of-pocket maximum.</strong>
          </p>
          <div className="bg-red-50 border border-red-200 rounded-xl p-5 mb-4">
            <p className="text-red-900 font-semibold mb-3">Examples of approved Part B charges after the deductible</p>
            <ul className="space-y-2 text-sm text-red-800">
              <li>$500 in charges → Your share is <strong>$100</strong></li>
              <li>$1,000 in charges → Your share is <strong>$200</strong></li>
              <li>$5,000 in charges → Your share is <strong>$1,000</strong></li>
              <li>$15,000 in charges → Your share is <strong>$3,000</strong></li>
            </ul>
          </div>
          <p className="text-slate-700 text-sm">
            Part A inpatient hospital charges follow a different schedule. A Medigap policy can
            help pay your share of eligible costs under both parts.
          </p>
        </div>
      </div>

      <div className="mb-10"><GuideCta variant="medicare" /></div>

      {/* Part A Gaps */}
      <div className="mb-10">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-9 h-9 bg-amber-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
            <DollarSign className="w-5 h-5 text-amber-700" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Merriweather', serif" }}>
            2027 Part A hospital costs
          </h2>
        </div>
        <div className="ml-12">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm mb-4">
              <thead>
                <tr className="bg-slate-100">
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">Hospital Stay</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">Your Cost</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4 text-slate-700">Days 1-60</td>
                  <td className="py-3 px-4 text-slate-700">${PART_A_DEDUCTIBLE.toLocaleString("en-US")} (one-time per benefit period)</td>
                </tr>
                <tr className="border-b border-slate-100 bg-amber-50">
                  <td className="py-3 px-4 text-slate-700">Days 61-90</td>
                  <td className="py-3 px-4 text-amber-800 font-semibold">${DAILY_HOSPITAL}/day</td>
                </tr>
                <tr className="border-b border-slate-100 bg-red-50">
                  <td className="py-3 px-4 text-slate-700">After day 90 (up to 60 lifetime reserve days)</td>
                  <td className="py-3 px-4 text-red-800 font-semibold">${DAILY_RESERVE}/day</td>
                </tr>
                <tr className="bg-red-100">
                  <td className="py-3 px-4 text-slate-700">After all covered days are exhausted</td>
                  <td className="py-3 px-4 text-red-900 font-bold">100% — you pay everything</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 text-sm">
            For qualifying skilled nursing facility stays, coinsurance is $0 for days 1–20 and $222 daily for covered days 21–100 per benefit period. You pay all costs after day 100.
          </p>
        </div>
      </div>

      {/* Services Not Covered */}
      <div className="mb-10">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
            <XCircle className="w-5 h-5 text-slate-700" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Merriweather', serif" }}>
            Services Medicare Does NOT Cover At All
          </h2>
        </div>
        <div className="ml-12">
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              "Most dental care (cleanings, fillings, dentures)",
              "Routine vision (eye exams for glasses, frames, lenses)",
              "Hearing aids and hearing exams for fitting",
              "Long-term care (nursing home custodial care)",
              "Cosmetic surgery",
              "Care outside the United States",
              "Acupuncture (except chronic low back pain)",
              "Routine foot care",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2 text-sm text-slate-700">
                <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" aria-hidden="true" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cost Comparison Table */}
      <div className="mb-10">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-9 h-9 bg-teal-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
            <AlertTriangle className="w-5 h-5 text-teal-700" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Merriweather', serif" }}>
            The Financial Risk: With vs. Without Medigap
          </h2>
        </div>
        <div className="ml-12 overflow-x-auto">
          <p className="mb-4 text-sm text-slate-600">These 2027 examples assume covered care in one benefit period and standard Plan G. Outpatient amounts are approved charges after the Part B deductible. Hospital rows exclude physician charges. Premiums are separate.</p>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-blue-900 text-white">
                <th className="text-left py-3 px-4 font-semibold rounded-tl-xl">Scenario</th>
                <th className="text-left py-3 px-4 font-semibold">Without Medigap</th>
                <th className="text-left py-3 px-4 font-semibold rounded-tr-xl">With Plan G</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["5-day inpatient stay", "$" + PART_A_DEDUCTIBLE.toLocaleString("en-US") + " deductible", "$0"],
                ["Outpatient surgery ($15,000)", "$3,000 (20% coinsurance)", "$0"],
                ["Outpatient tests ($1,000)", "$200 (20% coinsurance)", "$0"],
                ["90-day inpatient stay", "$1,776 + $13,320 for days 61–90 = $15,096", "$0"],
                ["Annual Part B deductible", "Up to $292", "Up to $292"],
              ].map((row, i) => (
                <tr key={row[0]} className={i % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                  <td className="py-3 px-4 font-medium text-slate-800">{row[0]}</td>
                  <td className="py-3 px-4 text-red-700 font-semibold">{row[1]}</td>
                  <td className="py-3 px-4 text-green-700 font-semibold">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Calculator */}
      <CoverageGapCalculator />

      {/* Eddie Pro Tip */}
      <EddieProTip
        tip={
          <>
            Multiply your monthly Medigap quote by 12. Compare that annual premium with the cost sharing the policy would pay in a year with a hospital stay and in a year with only a few outpatient visits.
          </>
        }
      />

      {/* FAQ */}
    </CourseLayout>
  );
}
