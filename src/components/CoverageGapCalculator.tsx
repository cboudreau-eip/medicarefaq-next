"use client";
import { useState, useMemo } from "react";
import { Calculator, DollarSign, Shield, ShieldCheck, AlertTriangle } from "lucide-react";
import { estimateAnnualCosts, PART_A_DEDUCTIBLE, PLAN_G_EXAMPLE_MONTHLY, PLAN_N_EXAMPLE_MONTHLY, ESTIMATED_OFFICE_VISITS_PER_YEAR } from "@/app/medicare-101-course/coverage-gaps/costs";
/**
 * Interactive Cost Calculator for Lesson 4 (Coverage Gaps)
 *
 * User enters estimated annual medical costs → sees out-of-pocket comparison:
 * - Original Medicare alone
 * - Original Medicare + Plan G
 * - Original Medicare + Plan N
 */


export default function CoverageGapCalculator() {
  const [inputValue, setInputValue] = useState("");
  const [medicalCosts, setMedicalCosts] = useState<number | null>(null);
  const [includeHospital, setIncludeHospital] = useState(false);

  const handleCalculate = () => {
    const cleaned = inputValue.replace(/[,$\s]/g, "");
    const num = parseFloat(cleaned);
    if (!isNaN(num) && num > 0) {
      setMedicalCosts(num);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleCalculate();
  };

  const results = useMemo(() => {
    if (medicalCosts === null) return null;
    return estimateAnnualCosts(medicalCosts, includeHospital);
  }, [medicalCosts, includeHospital]);

  const formatCurrency = (n: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

  const presets = [
    { label: "Healthy year", value: 5000 },
    { label: "Moderate care", value: 25000 },
    { label: "Surgery", value: 75000 },
    { label: "Major illness", value: 200000 },
  ];

  return (
    <div className="my-10 bg-gradient-to-br from-slate-50 to-blue-50 border-2 border-blue-200 rounded-2xl p-6 md:p-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-blue-900 rounded-xl flex items-center justify-center">
          <Calculator className="w-5 h-5 text-white" />
        </div>
        <h3
          className="text-xl font-bold text-slate-900"
          style={{ fontFamily: "'Merriweather', serif" }}
        >
          Your Coverage Gap Calculator
        </h3>
      </div>
      <p className="text-slate-600 text-sm mb-6 ml-[52px]">
        Enter 2027 Medicare-approved outpatient charges subject to the Part B deductible and 20% coinsurance. Add a hospital stay separately below.
      </p>

      {/* Input */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Annual Part B charges
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g. 50,000"
              className="w-full pl-10 pr-4 py-3 border-2 border-slate-200 rounded-xl text-lg font-semibold text-slate-900 focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>
          <button
            onClick={handleCalculate}
            className="px-6 py-3 bg-blue-900 hover:bg-blue-800 text-white font-semibold rounded-xl transition-colors shrink-0"
          >
            Calculate
          </button>
        </div>

        {/* Quick presets */}
        <div className="flex flex-wrap gap-2 mt-3">
          <span className="text-xs text-slate-500 self-center">Quick pick:</span>
          {presets.map((preset) => (
            <button
              key={preset.label}
              onClick={() => {
                setInputValue(preset.value.toLocaleString());
                setMedicalCosts(preset.value);
              }}
              className="text-xs px-3 py-1.5 bg-white border border-slate-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-slate-600 hover:text-blue-700"
            >
              {preset.label} ({formatCurrency(preset.value)})
            </button>
          ))}
        </div>
        <label className="mt-4 flex items-start gap-2 text-sm text-slate-700">
          <input type="checkbox" className="mt-1" checked={includeHospital} onChange={event => setIncludeHospital(event.target.checked)} />
          Include one inpatient stay of up to 60 days in a new benefit period ($1,776 Part A deductible).
        </label>
      </div>

      {/* Results */}
      {results && (
        <div className="animate-in fade-in duration-300">
          <div className="text-sm text-slate-500 mb-3 font-medium">
            Estimated costs for {formatCurrency(results.medicalCosts)} in Part B charges{includeHospital ? " plus one hospital stay" : ""}
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-5">
            {/* Original Medicare */}
            <div className="bg-white border-2 border-red-200 rounded-xl p-5 relative">
              <div className="absolute -top-3 left-4 px-2 py-0.5 bg-red-100 text-red-700 text-xs font-bold rounded-full">
                HIGHEST RISK
              </div>
              <div className="flex items-center gap-2 mb-3 mt-1">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <span className="font-semibold text-slate-800 text-sm">Original Medicare Only</span>
              </div>
              <div className="text-3xl font-black text-red-700 mb-1">
                {formatCurrency(results.originalMedicare)}
              </div>
              <p className="text-xs text-slate-500">Your out-of-pocket cost</p>
              <div className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-1">
                <div>Part B deductible: {formatCurrency(results.deductible)}</div>
                <div>20% coinsurance: {formatCurrency(results.coinsurance20)}</div>
                {includeHospital && (
                  <div>Part A deductible: {formatCurrency(PART_A_DEDUCTIBLE)}</div>
                )}
              </div>
            </div>

            {/* Plan G */}
            <div className="bg-white border-2 border-green-200 rounded-xl p-5 relative">
              <div className="absolute -top-3 left-4 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                MOST PROTECTION
              </div>
              <div className="flex items-center gap-2 mb-3 mt-1">
                <ShieldCheck className="w-5 h-5 text-green-600" />
                <span className="font-semibold text-slate-800 text-sm">With Plan G</span>
              </div>
              <div className="text-3xl font-black text-green-700 mb-1">
                {formatCurrency(results.planG)}
              </div>
              <p className="text-xs text-slate-500">Total annual cost (premiums + OOP)</p>
              <div className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-1">
                <div>Part B deductible: {formatCurrency(results.deductible)}</div>
                <div>Monthly premium: ~${PLAN_G_EXAMPLE_MONTHLY}/mo</div>
                <div>Everything else: $0</div>
              </div>
            </div>

            {/* Plan N */}
            <div className="bg-white border-2 border-blue-200 rounded-xl p-5 relative">
              <div className="absolute -top-3 left-4 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                LOWER PREMIUM
              </div>
              <div className="flex items-center gap-2 mb-3 mt-1">
                <Shield className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-slate-800 text-sm">With Plan N</span>
              </div>
              <div className="text-3xl font-black text-blue-700 mb-1">
                {formatCurrency(results.planN)}
              </div>
              <p className="text-xs text-slate-500">Total annual cost (premiums + OOP)</p>
              <div className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-1">
                <div>Part B deductible: {formatCurrency(results.deductible)}</div>
                <div>Monthly premium: ~${PLAN_N_EXAMPLE_MONTHLY}/mo</div>
                <div>Office copays: ~{formatCurrency(results.planNCopays)}/yr</div>
              </div>
            </div>
          </div>

          {/* Savings callout */}
          {results.savings > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-green-600 shrink-0" />
              <div>
                <p className="font-bold text-green-900">
                  Estimated Plan G savings in this example: {formatCurrency(results.savings)}
                </p>
                <p className="text-sm text-green-700">
                  This estimate includes the sample Plan G premium. Compare it with your own quote.
                </p>
              </div>
            </div>
          )}

          {/* Disclaimer */}
          <p className="text-xs text-slate-400 mt-4 leading-relaxed">
            * This calculator uses illustrative Medigap premiums (Plan G: ~${PLAN_G_EXAMPLE_MONTHLY}/mo, Plan N: ~${PLAN_N_EXAMPLE_MONTHLY}/mo).
            Actual premiums vary. The comparison excludes Part B and drug premiums, excess charges and emergency visits.
            Plan N assumes one office visit per $500 of charges after the deductible, up to {ESTIMATED_OFFICE_VISITS_PER_YEAR} visits. Estimated copays cannot exceed the coinsurance.
          </p>
        </div>
      )}
    </div>
  );
}
