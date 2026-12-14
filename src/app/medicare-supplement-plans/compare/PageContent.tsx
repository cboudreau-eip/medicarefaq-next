"use client";
import GuideCta from "@/components/GuideCta";
import Link from "next/link";

/**
 * Medigap Compare Page
 * Route: /medicare-supplement-plans/compare
 * Side-by-side comparison of all 10 standardized Medigap plan letters
 */

import { useEffect } from "react";
import { Shield, ChevronDown, Phone, ArrowRight, CheckCircle2, XCircle, MinusCircle, Info } from "lucide-react";
import { trackPhoneClick, trackCtaClick } from "@/lib/analytics";
import ZipFormModal from "@/components/ZipFormModal";

const PLANS = ["A", "B", "C", "D", "F", "G", "K", "L", "M", "N"];
const HD_PLANS = ["HD-F", "HD-G"];

type CoverageValue = "✓" | "✗" | "50%" | "75%" | "†" | "-";

interface BenefitRow {
  benefit: string;
  note?: string;
  coverage: Record<string, CoverageValue>;
}

const BENEFIT_ROWS: BenefitRow[] = [
  {
    benefit: "Part A Coinsurance & Hospital Costs",
    coverage: { A: "✓", B: "✓", C: "✓", D: "✓", F: "✓", G: "✓", K: "✓", L: "✓", M: "✓", N: "✓", "HD-F": "✓", "HD-G": "✓" },
  },
  {
    benefit: "Part A Hospice Coinsurance",
    coverage: { A: "✓", B: "✓", C: "✓", D: "✓", F: "✓", G: "✓", K: "50%", L: "75%", M: "✓", N: "✓", "HD-F": "✓", "HD-G": "✓" },
  },
  {
    benefit: `Part A Deductible ($1,736)`,
    coverage: { A: "✗", B: "✓", C: "✓", D: "✓", F: "✓", G: "✓", K: "50%", L: "75%", M: "50%", N: "✓", "HD-F": "✓", "HD-G": "✓" },
  },
  {
    benefit: "Part B Coinsurance / Copay",
    coverage: { A: "✓", B: "✓", C: "✓", D: "✓", F: "✓", G: "✓", K: "50%", L: "75%", M: "✓", N: "†", "HD-F": "✓", "HD-G": "✓" },
    note: "† Plan N: up to $20 office visit copay, up to $50 ER copay",
  },
  {
    benefit: `Part B Deductible ($283)`,
    coverage: { A: "✗", B: "✗", C: "✓", D: "✗", F: "✓", G: "✗", K: "✗", L: "✗", M: "✗", N: "✗", "HD-F": "✓", "HD-G": "✗" },
  },
  {
    benefit: "Part B Excess Charges",
    coverage: { A: "✗", B: "✗", C: "✗", D: "✗", F: "✓", G: "✓", K: "✗", L: "✗", M: "✗", N: "✗", "HD-F": "✓", "HD-G": "✓" },
  },
  {
    benefit: "Blood (First 3 Pints)",
    coverage: { A: "✓", B: "✓", C: "✓", D: "✓", F: "✓", G: "✓", K: "50%", L: "75%", M: "✓", N: "✓", "HD-F": "✓", "HD-G": "✓" },
  },
  {
    benefit: "Skilled Nursing Facility",
    coverage: { A: "✗", B: "✗", C: "✓", D: "✓", F: "✓", G: "✓", K: "50%", L: "75%", M: "✓", N: "✓", "HD-F": "✓", "HD-G": "✓" },
  },
  {
    benefit: "Foreign Travel Emergency",
    coverage: { A: "✗", B: "✗", C: "✓", D: "✓", F: "✓", G: "✓", K: "✗", L: "✗", M: "✓", N: "✓", "HD-F": "✓", "HD-G": "✓" },
    note: "80% after $250 deductible, up to $50,000 lifetime",
  },
];

const PLAN_PREMIUM: Record<string, string> = {
  A: "$60–$180", B: "$70–$200", C: "$130–$350", D: "$90–$250",
  F: "$150–$400", G: "$100–$300", K: "$50–$150", L: "$80–$220",
  M: "$85–$230", N: "$75–$225", "HD-F": "$30–$80", "HD-G": "$30–$80",
};

const PLAN_AVAILABLE: Record<string, boolean> = {
  A: true, B: true, C: false, D: true, F: false, G: true,
  K: true, L: true, M: true, N: true, "HD-F": false, "HD-G": true,
};

function CoverageCell({ value }: { value: CoverageValue }) {
  if (value === "✓") return <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" aria-hidden="true" />;
  if (value === "✗") return <XCircle className="w-5 h-5 text-red-400 mx-auto" aria-hidden="true" />;
  return <span className="text-xs font-semibold text-amber-600 block text-center">{value}</span>;
}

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
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-slate-400 mb-6 flex-wrap list-none">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li aria-hidden="true"><ChevronDown className="w-3 h-3 rotate-[-90deg]" aria-hidden="true" /></li>
              <li>
                <Link href="/medicare-supplement-plans" className="hover:text-white transition-colors">Medicare Supplement</Link>
              </li>
              <li aria-hidden="true"><ChevronDown className="w-3 h-3 rotate-[-90deg]" aria-hidden="true" /></li>
              <li aria-current="page">
                <span className="text-teal-400">Compare Plans</span>
              </li>
            </ol>
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-blue-400" aria-hidden="true" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 max-w-3xl" style={{ fontFamily: "'Merriweather', serif" }}>
            Compare <strong>Medicare Supplement Plans</strong>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mb-8">
            All 10 standardized <strong>Medigap</strong> plan letters compared side by side. Benefits are identical regardless of insurer - only <strong>premiums</strong> differ.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "compare" })} className="invoca-phone inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
              <Phone className="w-4 h-4" aria-hidden="true" /> Get Free Quotes
            </a>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-2xl font-bold text-slate-900 mb-2" style={{ fontFamily: "'Merriweather', serif" }}>
            Standard Medigap Plan Comparison Chart
          </h2>
          <p className="text-slate-500 text-sm mb-8">
            Plans C, F, and HD-F are only available to those eligible for Medicare before January 1, 2020.
          </p>

          {/* Desktop table */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="text-left px-4 py-3 font-semibold min-w-[220px]">Benefit</th>
                  {PLANS.map((p) => (
                    <th key={p} className="px-3 py-3 text-center font-bold min-w-[60px]">
                      <Link href={`/medicare-supplement-plans/plan-${p.toLowerCase()}`} className="hover:text-teal-300 transition-colors">
                        {p}
                      </Link>
                    </th>
                  ))}
                </tr>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <td className="px-4 py-2 text-xs text-slate-500 font-medium">Monthly <strong>Premium</strong> (est.)</td>
                  {PLANS.map((p) => (
                    <td key={p} className="px-3 py-2 text-center text-xs text-slate-600 font-medium">{PLAN_PREMIUM[p]}</td>
                  ))}
                </tr>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <td className="px-4 py-2 text-xs text-slate-500 font-medium">New Enrollees</td>
                  {PLANS.map((p) => (
                    <td key={p} className="px-3 py-2 text-center">
                      {PLAN_AVAILABLE[p]
                        ? <span className="text-xs text-green-700 font-semibold">Yes</span>
                        : <span className="text-xs text-red-500 font-semibold">No*</span>
                      }
                    </td>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BENEFIT_ROWS.map((row, i) => (
                  <>
                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="px-4 py-3 font-medium text-slate-800">{row.benefit}</td>
                      {PLANS.map((p) => (
                        <td key={p} className="px-3 py-3">
                          <CoverageCell value={row.coverage[p]} />
                        </td>
                      ))}
                    </tr>
                    {row.note && (
                      <tr key={`${i}-note`} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                        <td colSpan={PLANS.length + 1} className="px-4 pb-3 text-xs text-slate-500 italic">
                          <Info className="w-3 h-3 inline mr-1" aria-hidden="true" />{row.note}
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-slate-500 mt-3">
            * Plans C, F, and HD-F are only available to people who were eligible for Medicare before January 1, 2020.
          </p>

          <div className="my-10"><GuideCta variant="medigap" /></div>
          {/* HD Plans */}
          <h2 className="text-2xl font-bold text-slate-900 mt-14 mb-2" style={{ fontFamily: "'Merriweather', serif" }}>
            High Deductible Plans
          </h2>
          <p className="text-slate-500 text-sm mb-6">
            High Deductible plans offer the same coverage as their standard counterparts after you meet the annual <strong>deductible</strong> ($2,950 in 2026).
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                slug: "high-deductible-plan-g",
                letter: "HD-G",
                available: true,
                premium: "$30–$80/mo",
                deductible: "$2,950 (2026)",
                desc: "Same comprehensive coverage as Plan G after the deductible. Available to all new enrollees. Best for healthy people who want very low premiums.",
              },
              {
                slug: "high-deductible-plan-f",
                letter: "HD-F",
                available: false,
                premium: "$30–$80/mo",
                deductible: "$2,950 (2026)",
                desc: "Same comprehensive coverage as Plan F (including Part B deductible) after the plan deductible. Only available to those eligible before January 1, 2020.",
              },
            ].map((p) => (
              <div key={p.slug} className="p-6 border border-slate-200 rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-bold text-slate-900">{p.letter}</span>
                  {!p.available && (
                    <span className="text-xs bg-amber-100 text-amber-800 font-semibold px-2 py-0.5 rounded-full">Pre-2020 Only</span>
                  )}
                </div>
                <p className="text-sm text-slate-600 mb-4">{p.desc}</p>
                <dl className="flex gap-6 text-sm mb-4">
                  <div>
                    <dt className="text-slate-500 text-xs">Monthly Premium</dt>
                    <dd className="font-bold text-slate-900">{p.premium}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 text-xs">Annual Deductible</dt>
                    <dd className="font-bold text-slate-900">{p.deductible}</dd>
                  </div>
                </dl>
                <Link href={`/medicare-supplement-plans/${p.slug}`} className="inline-flex items-center gap-1 text-teal-700 font-semibold text-sm hover:underline">
                  Learn More <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>

          {/* Plan cards */}
          <h2 className="text-2xl font-bold text-slate-900 mt-14 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
            Explore Each Plan
          </h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 list-none">
            {PLANS.map((p) => (
              <li key={p}>
                <Link href={`/medicare-supplement-plans/plan-${p.toLowerCase()}`}
                  className="p-5 border border-slate-200 rounded-xl hover:border-teal-400 hover:shadow-md transition-all group flex flex-col">
                  <div className="text-2xl font-black text-slate-900 mb-1 group-hover:text-teal-700">Plan {p}</div>
                  <div className="text-xs text-slate-500 mb-3">{PLAN_PREMIUM[p]}/mo</div>
                  {!PLAN_AVAILABLE[p] && (
                    <span className="text-xs bg-amber-100 text-amber-700 font-semibold px-2 py-0.5 rounded-full">Pre-2020 Only</span>
                  )}
                  <div className="flex items-center gap-1 text-teal-600 text-xs font-semibold mt-3">
                    View Details <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <p className="mt-8 text-slate-600 leading-relaxed">
            Once you have chosen a plan letter, compare individual carriers. Our <Link className="text-teal-800 underline font-semibold" href="/medicare-supplement-plans/medigap-by-carrier/bankers-fidelity-medigap-plans/">Bankers Fidelity Medicare Supplement review</Link> shows how to check complaints and compare prices for the same coverage. For an Aetna-specific example, see our <Link href="/medicare-supplement-plans/medigap-by-carrier/aetna-medicare-supplement-plans/plan-g/" className="text-teal-700 underline font-semibold">Aetna Medicare Supplement Plan G guide</Link> for benefits, costs, and enrollment considerations. Compare another option in our <Link href="/medicare-supplement-plans/medigap-by-carrier/mutual-of-omaha-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">Mutual of Omaha Plan G guide</Link>, including household discounts and enrollment considerations. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/united-healthcare-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">AARP/UnitedHealthcare Plan G guide</Link> covers membership, premiums, discounts, and wellness extras. See our <Link href="/medicare-supplement-plans/medigap-by-carrier/humana-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">Humana Plan G guide</Link> for coverage, enrollment discounts, and quote comparisons. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/cigna-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">HealthSpring (formerly Cigna) Plan G guide</Link> explains the rebrand, discount conditions, and high-deductible option. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/medico-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">Wellabe (Medico) Plan G guide</Link> explains underwriting companies, household discount differences, and what to verify in a quote. See our <Link href="/medicare-supplement-plans/medigap-by-carrier/bankers-fidelity-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">Bankers Fidelity Plan G guide</Link> for issuer details, coverage, availability, and quote comparisons. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/united-american-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">United American Plan G guide</Link> compares standard and high-deductible coverage and explains how this insurer differs from UnitedHealthcare. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/state-farm-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">State Farm Plan G guide</Link> explains benefits, agent quotes, availability, and enrollment. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/anthem-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">Anthem Plan G guide</Link> explains standard coverage, SELECT hospital rules, and state-specific extras. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/aflac-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">Aflac Plan G guide</Link> explains Tier One underwriting, Aetna administration, discount questions, and renewal costs. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/physicians-mutual-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">Physicians Mutual Plan G guide</Link> compares standard coverage with the Innovative deductible arrangement. Our <Link href="/medicare-supplement-plans/medigap-by-carrier/ace-chubb-medigap-plans/plan-g/" className="text-teal-700 underline font-semibold">ACE/Chubb Plan G guide</Link> explains coverage, quote comparisons, and the ACE/INA insurer distinction.
          </p>
          <aside aria-label="Get help choosing a plan" className="mt-14 p-8 bg-gradient-to-br from-blue-900 to-slate-900 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-3">Not Sure Which Plan is Right for You?</h3>
            <p className="text-slate-300 mb-6 max-w-2xl">
              Our licensed Medicare agents compare rates from multiple carriers at no cost to you. We'll help you find the right plan for your health needs and budget.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "compare" })} className="invoca-phone inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                <Phone className="w-4 h-4" aria-hidden="true" /> Call (888) 335-8996
              </a>
              <ZipFormModal
                coverageType="ms"
                triggerLabel="Compare Rates Online"
                triggerClassName="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-colors border border-white/20"
                pageSection="compare"
                triggerId="compare-rates-online-compare"
              />
            </div>
          </aside>
        </div>
      </section>

      </article>
  );
}
