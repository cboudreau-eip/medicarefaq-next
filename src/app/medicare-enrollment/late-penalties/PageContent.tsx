"use client";

/**
 * Late Penalties Page
 * Design: Educational layout covering Part A, Part B, and Part D late enrollment
 * penalties, how they're calculated, and how to avoid them.
 * Color accent: amber/orange (#D97706) matching the Enrollment section identity.
 */

import { useState, useEffect, type ReactNode } from "react";
import Link from "next/link";
import GuideCta from "@/components/GuideCta";
import { trackPhoneClick } from "@/lib/analytics";

import {
  AlertCircle,
  ChevronDown,
  Phone,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Shield,
  DollarSign,
  Calendar,
  Clock,
  HelpCircle,
  Briefcase,
} from "lucide-react";

const tableOfContents = [
  { id: "overview", label: "Understanding Late Penalties" },
  { id: "part-b-penalty", label: "Part B Late Penalty" },
  { id: "part-d-penalty", label: "Part D Late Penalty" },
  { id: "part-a-penalty", label: "Part A Late Penalty" },
  { id: "irmaa", label: "IRMAA Surcharges" },
  { id: "how-to-avoid", label: "How to Avoid Penalties" },
  { id: "faqs", label: "Frequently Asked Questions" },
  { id: "next-steps", label: "Next Steps" },
];

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "How long does the Part B late enrollment penalty last?",
    a: "Usually for as long as you have Part B. Each full 12-month period of delay that counts adds 10% of the standard premium. You may avoid the penalty if you qualify for a Special Enrollment Period.",
  },
  {
    q: "Can the Part D penalty be removed?",
    a: "You generally pay it while you have Part D, but you do not pay it while receiving Extra Help. If your plan missed proof of creditable drug coverage, follow the reconsideration instructions on your notice.",
  },
  {
    q: "Does employer coverage protect me from penalties?",
    a: "For Part B, check whether your group plan is based on current employment and which insurer pays first. For Part D, ask for written confirmation that the prescription coverage is creditable. These are separate tests.",
  },
  {
    q: "What if I had COBRA coverage — does that count?",
    a: "COBRA does not extend the Part B enrollment window after work ends. Its drug benefits may qualify as creditable coverage for Part D. Ask the plan for a written notice.",
  },
  {
    q: "I missed my IEP and don't have creditable coverage. What now?",
    a: <>Check for a Special Enrollment Period first. Otherwise, use the <Link href="/faqs/medicare-general-enrollment-period" className="text-red-700 underline font-semibold hover:text-red-900">General Enrollment Period</Link> (January 1 – March 31) to sign up for Part B. Coverage starts the next month. You may owe a <Link href="/faqs/medicare-part-b-late-enrollment-penalty" className="text-red-700 underline font-semibold hover:text-red-900">Part B late enrollment penalty</Link> based on how long you delayed. Contact us to understand your options and minimize the impact.</>,
  },
  {
    q: "Can I appeal a late enrollment penalty?",
    a: "In some cases, yes. If you believe you were incorrectly assessed a penalty — for example, if you had creditable coverage that wasn't properly documented — you can request a reconsideration from Medicare. You'll need to provide proof of your prior coverage.",
  },
];

export default function LatePenalties() {  const [activeSection, setActiveSection] = useState("overview");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
      <section className="relative bg-gradient-to-br from-red-800 via-red-900 to-slate-900 pt-8 pb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-red-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-amber-400 rounded-full blur-3xl" />
        </div>
        <div className="container relative z-10">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-red-200/70 mb-6 list-none">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <ChevronDown className="w-3 h-3 rotate-[-90deg]" aria-hidden="true" />
              </li>
              <li>
                <span className="text-red-200/70">Enrollment</span>
              </li>
              <li>
                <ChevronDown className="w-3 h-3 rotate-[-90deg]" aria-hidden="true" />
              </li>
              <li aria-current="page">
                <span className="text-red-100">Late Penalties</span>
              </li>
            </ol>
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-300" aria-hidden="true" />
            </div>
            <span className="text-sm font-semibold text-red-300 uppercase tracking-wider">Penalty Prevention</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 max-w-3xl" style={{ fontFamily: "'Merriweather', serif" }}>
            Medicare Late Enrollment Penalties
          </h1>
          <p className="text-lg text-red-100/90 max-w-2xl mb-8">
            Missing your enrollment window can result in long-lasting penalties added to your Medicare premiums. Learn how penalties are calculated and — most importantly — how to avoid them.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#how-to-avoid" className="inline-flex items-center gap-2 bg-white text-red-800 font-semibold px-6 py-3 rounded-lg hover:bg-red-50 transition-colors">
              How to Avoid Penalties <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "late_penalties" })} className="invoca-phone inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-colors border border-white/20">
              <Phone className="w-4 h-4" aria-hidden="true" /> Talk to an Agent
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container">
          <div className="flex gap-12 lg:gap-16 justify-center">

            {/* Main Content */}
            <div className="flex-1 min-w-0 max-w-3xl order-first mx-auto xl:mx-0">
              {/* Overview */}
              <section id="overview" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  Understanding Medicare Late Enrollment Penalties
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Medicare has specific enrollment windows, and missing them can have lasting financial consequences. If you don't sign up for Medicare when you're first eligible — and you don't have qualifying coverage that allows you to delay — you may face <strong>late enrollment penalties</strong> that are added to your monthly premiums.
                </p>
                <p className="text-slate-600 leading-relaxed mb-8">
                  There are three types of Medicare late enrollment penalties: <strong><Link href="/original-medicare/medicare-parts/medicare-part-a" className="text-red-700 underline hover:text-red-900">Part A</Link></strong> (rare), <strong><Link href="/original-medicare/medicare-parts/medicare-part-b" className="text-red-700 underline hover:text-red-900">Part B</Link></strong> (most common), and <strong><Link href="/original-medicare/medicare-parts/medicare-part-d/" className="text-red-700 underline hover:text-red-900">Part D</Link></strong> (prescription drugs). The Part A penalty is temporary. Part B and D penalties usually last as long as you have that coverage.
                </p>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-red-50 rounded-xl p-5 border border-red-100 text-center">
                    <DollarSign className="w-6 h-6 text-red-600 mx-auto mb-2" aria-hidden="true" />
                    <div className="text-2xl font-bold text-red-700 mb-1">10%</div>
                    <p className="text-xs text-red-600 font-semibold">Part B penalty per 12-month period</p>
                  </div>
                  <div className="bg-amber-50 rounded-xl p-5 border border-amber-100 text-center">
                    <DollarSign className="w-6 h-6 text-amber-600 mx-auto mb-2" aria-hidden="true" />
                    <div className="text-2xl font-bold text-amber-700 mb-1">1%</div>
                    <p className="text-xs text-amber-600 font-semibold">Part D penalty per full uncovered month</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 text-center">
                    <Clock className="w-6 h-6 text-slate-600 mx-auto mb-2" aria-hidden="true" />
                    <div className="text-2xl font-bold text-slate-700 mb-1">Temporary</div>
                    <p className="text-xs text-slate-600 font-semibold">Part A penalty duration</p>
                  </div>
                </div>
              </section>

              {/* Part B Penalty */}
              <div className="mb-16"><GuideCta variant="medicare" /></div>
              <section id="part-b-penalty" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  <strong>Part B</strong> Late Enrollment Penalty
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  The <strong>Part B late enrollment penalty</strong> may apply if you delay enrollment without an exception. For new enrollments, count the months after your Initial Enrollment Period through the month you sign up, excluding exempt periods.
                </p>

                <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-6">
                  <h3 className="font-bold text-red-900 mb-3 text-lg">How It's Calculated</h3>
                  <dl className="bg-white rounded-lg p-4 border border-red-100 mb-4">
                    <div className="mb-2">
                      <dt className="inline text-sm text-slate-700"><strong>Formula:</strong> </dt>
                      <dd className="inline text-sm text-slate-700">10% × (number of full 12-month periods you delayed) × standard Part B premium</dd>
                    </div>
                    <div>
                      <dt className="inline text-sm text-slate-700"><strong>2027 Standard Premium:</strong> </dt>
                      <dd className="inline text-sm text-slate-700">$209.40/month</dd>
                    </div>
                  </dl>

                  <h4 className="font-semibold text-red-900 mb-3">Example Scenarios:</h4>
                  <ul className="space-y-3 list-none">
                    <li className="bg-white rounded-lg p-4 border border-red-100">
                      <p className="text-sm font-semibold text-slate-900">Delayed 2 years (24 months)</p>
                      <p className="text-sm text-slate-600">20% penalty. <strong className="text-red-700">$251.30/month total</strong> ($41.90 extra after rounding)</p>
                    </li>
                    <li className="bg-white rounded-lg p-4 border border-red-100">
                      <p className="text-sm font-semibold text-slate-900">Delayed 5 years (60 months)</p>
                      <p className="text-sm text-slate-600">50% penalty. <strong className="text-red-700">$314.10/month total</strong> ($104.70 extra)</p>
                    </li>
                    <li className="bg-white rounded-lg p-4 border border-red-100">
                      <p className="text-sm font-semibold text-slate-900">Delayed 10 years (120 months)</p>
                      <p className="text-sm text-slate-600">100% penalty. <strong className="text-red-700">$418.80/month total</strong> ($209.40 extra)</p>
                    </li>
                  </ul>
                </div>

                <aside aria-label="Warning: How the Penalty Can Change" className="bg-amber-50 border-l-4 border-amber-400 p-5 rounded-r-xl mb-6">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-amber-900 mb-1">How the Penalty Can Change</p>
                      <p className="text-sm text-amber-800">
                        Medicare rounds the combined premium and penalty to the nearest dime. These examples exclude income surcharges. Your penalty can change each year with the standard premium.
                      </p>
                    </div>
                  </div>
                </aside>

                {/* Calculator CTA */}
                <div className="bg-[#1B2A4A] rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-white font-bold text-base mb-1">Estimate Your Part B Penalty</p>
                    <p className="text-blue-200 text-sm">Enter your dates and check the premium year used in the estimate.</p>
                  </div>
                  <Link
                    href="/tools/part-b-penalty-calculator"
                    className="shrink-0 bg-amber-500 hover:bg-amber-400 text-white font-bold py-2.5 px-5 rounded-lg transition-colors text-sm flex items-center gap-2 whitespace-nowrap"
                  >
                    Open Calculator
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </section>

              {/* Part D Penalty */}
              <section id="part-d-penalty" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  <strong>Part D</strong> Late Enrollment Penalty
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  The <Link href="/faqs/medicare-part-d-late-enrollment-penalty" className="text-amber-700 underline font-semibold hover:text-amber-900">Part D penalty</Link> may apply if you went <strong>63 or more consecutive days</strong> without Part D or other <strong>creditable</strong> prescription drug coverage after your <Link href="/faqs/medicare-initial-enrollment-period" className="text-amber-700 underline font-semibold hover:text-amber-900">Initial Enrollment Period</Link> ended.
                </p>

                <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-6 mb-6">
                  <h3 className="font-bold text-amber-900 mb-3 text-lg">How It's Calculated</h3>
                  <dl className="bg-white rounded-lg p-4 border border-amber-100 mb-4">
                    <div className="mb-2">
                      <dt className="inline text-sm text-slate-700"><strong>Formula:</strong> </dt>
                      <dd className="inline text-sm text-slate-700">1% × national base beneficiary premium × full uncovered months, rounded to the nearest dime</dd>
                    </div>
                    <div>
                      <dt className="inline text-sm text-slate-700"><strong>2027 National Base Premium:</strong> </dt>
                      <dd className="inline text-sm text-slate-700">$41.33/month</dd>
                    </div>
                  </dl>

                  <h4 className="font-semibold text-amber-900 mb-3">Example Scenarios:</h4>
                  <ul className="space-y-3 list-none">
                    <li className="bg-white rounded-lg p-4 border border-amber-100">
                      <p className="text-sm font-semibold text-slate-900">Delayed 12 months</p>
                      <p className="text-sm text-slate-600">12% of $41.33 rounds to <strong className="text-amber-700">$5.00/month extra</strong></p>
                    </li>
                    <li className="bg-white rounded-lg p-4 border border-amber-100">
                      <p className="text-sm font-semibold text-slate-900">Delayed 36 months (3 years)</p>
                      <p className="text-sm text-slate-600">36% of $41.33 rounds to <strong className="text-amber-700">$14.90/month extra</strong></p>
                    </li>
                  </ul>
                </div>

                <aside aria-label="Note: Penalty Is Recalculated Annually" className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-blue-900 mb-1">Penalty Is Recalculated Annually</p>
                      <p className="text-sm text-blue-800">
                        The Part D penalty is recalculated each year based on the current national base beneficiary premium. As the base premium changes, your penalty amount adjusts accordingly — but the percentage stays the same.
                      </p>
                    </div>
                  </div>
                </aside>
              </section>

              {/* Part A Penalty */}
              <section id="part-a-penalty" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  <strong>Part A</strong> Late Enrollment Penalty (Rare)
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Most people get Part A premium-free because they or their spouse paid Medicare taxes for 40+ quarters (10 years). The Part A penalty only applies to those who must <strong>pay a premium for Part A</strong> and delayed enrollment.
                </p>

                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 mb-6">
                  <h3 className="font-semibold text-slate-900 mb-3">Part A Penalty Details</h3>
                  <dl className="space-y-3">
                    <div className="flex items-start gap-3">
                      <DollarSign className="w-5 h-5 text-slate-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <dt className="text-sm font-semibold text-slate-900">Penalty Rate: 10% surcharge</dt>
                        <dd className="text-xs text-slate-500">Added to the Part A premium for twice the number of years you delayed enrollment</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-slate-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <dt className="text-sm font-semibold text-slate-900">Duration: Not permanent</dt>
                        <dd className="text-xs text-slate-500">For example, delaying two years without an exception can mean four years of higher premiums.</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <HelpCircle className="w-5 h-5 text-slate-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <dt className="text-sm font-semibold text-slate-900">2027 Part A premium if you must buy coverage</dt>
                        <dd className="text-xs text-slate-500">$328 per month at the reduced rate or $597 at the full rate, before any penalty.</dd>
                      </div>
                    </div>
                  </dl>
                </div>
              </section>

              {/* IRMAA */}
              <section id="irmaa" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  IRMAA: Income-Related Surcharges
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  The <strong>Income-Related Monthly Adjustment Amount (IRMAA)</strong> is based on income, independent of late enrollment. The table shows 2027 Part B premiums before penalties. Part D has a separate surcharge. Different thresholds apply if you filed separately and lived with your spouse during the year.
                </p>

                <div className="overflow-x-auto mb-6">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-slate-800 text-white">
                        <th className="text-left p-4 font-semibold text-sm rounded-tl-lg">Income (Individual)</th>
                        <th className="text-left p-4 font-semibold text-sm">Income (Joint)</th>
                        <th className="text-left p-4 font-semibold text-sm rounded-tr-lg">Part B Monthly Premium</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        {"single":"$112,000 or less","married":"$224,000 or less","premium":"$209.40"},
                        {"single":"Over $112,000 to $141,000","married":"Over $224,000 to $282,000","premium":"$293.10"},
                        {"single":"Over $141,000 to $177,000","married":"Over $282,000 to $354,000","premium":"$418.80"},
                        {"single":"Over $177,000 to $212,000","married":"Over $354,000 to $424,000","premium":"$544.40"},
                        {"single":"Over $212,000 but below $500,000","married":"Over $424,000 but below $750,000","premium":"$670.00"},
                        {"single":"$500,000 or more","married":"$750,000 or more","premium":"$711.80"},
                      ].map((row, i) => (
                        <tr key={i} className={`border-b border-slate-100 ${i % 2 === 1 ? "bg-slate-50/50" : ""}`}>
                          <td className="p-4 text-sm text-slate-700">{row.single}</td>
                          <td className="p-4 text-sm text-slate-700">{row.married}</td>
                          <td className="p-4 text-sm font-semibold text-slate-900">{row.premium}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <aside aria-label="Note: IRMAA Is Based on Your Tax Return From 2 Years Ago" className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-blue-900 mb-1">IRMAA Is Based on Your Tax Return From 2 Years Ago</p>
                      <p className="text-sm text-blue-800">
                        Social Security generally uses your 2025 modified adjusted gross income for 2027. If a qualifying life event such as retirement reduced your income, ask Social Security about Form SSA-44.
                      </p>
                    </div>
                  </div>
                </aside>
              </section>

              {/* How to Avoid */}
              <section id="how-to-avoid" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  How to Avoid Late Enrollment Penalties
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  The good news: penalties are entirely avoidable if you understand the rules and act within your enrollment windows.
                </p>

                <ul className="space-y-4 list-none">
                  <li className="bg-green-50 rounded-xl p-5 border border-green-200">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <h3 className="font-semibold text-green-900 mb-1">Enroll during Your <strong>Initial Enrollment Period</strong></h3>
                        <p className="text-sm text-green-800">Sign up for Parts A, B, and D during your 7-month IEP around your 65th birthday. See our <Link href="/medicare-enrollment/turning-65" className="text-green-900 underline font-semibold hover:text-green-700">Turning 65 guide</Link> for details. This is the simplest way to avoid all penalties.</p>
                      </div>
                    </div>
                  </li>

                  <li className="bg-green-50 rounded-xl p-5 border border-green-200">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <h3 className="font-semibold text-green-900 mb-1">Maintain <strong>Creditable Coverage</strong> if Delaying</h3>
                        <p className="text-sm text-green-800">If you're <Link href="/medicare-enrollment/working-past-65" className="text-green-900 underline font-semibold hover:text-green-700">working past 65</Link>, ask which coverage pays first and keep written proof of creditable drug coverage.</p>
                      </div>
                    </div>
                  </li>

                  <li className="bg-green-50 rounded-xl p-5 border border-green-200">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <h3 className="font-semibold text-green-900 mb-1">Use Your <strong>Special Enrollment Period</strong></h3>
                        <p className="text-sm text-green-800">If you qualify, the eight-month Part B <Link href="/blog/medicare-special-enrollment-periods" className="text-green-900 underline font-semibold hover:text-green-700">Special Enrollment Period</Link> generally starts the month after work or job-based coverage ends, whichever comes first. Part D has a separate deadline.</p>
                      </div>
                    </div>
                  </li>

                  <li className="bg-green-50 rounded-xl p-5 border border-green-200">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <h3 className="font-semibold text-green-900 mb-1">Don't Rely on COBRA</h3>
                        <p className="text-sm text-green-800">COBRA does not extend your Part B deadline. Ask separately whether its drug benefits are creditable for Part D.</p>
                      </div>
                    </div>
                  </li>

                  <li className="bg-green-50 rounded-xl p-5 border border-green-200">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <h3 className="font-semibold text-green-900 mb-1">Get Professional Help</h3>
                        <p className="text-sm text-green-800">A licensed Medicare agent can review your situation, confirm your enrollment deadlines, and ensure you don't miss any critical windows.</p>
                      </div>
                    </div>
                  </li>
                </ul>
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
                        <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Next Steps CTA */}
              <section id="next-steps" className="mb-8">
                <div className="bg-gradient-to-br from-red-700 to-red-900 rounded-2xl p-8 md:p-10 text-white">
                  <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ fontFamily: "'Merriweather', serif" }}>
                    Don't Risk Permanent Penalties
                  </h2>
                  <p className="text-red-100 mb-6 max-w-xl">
                    Our licensed Medicare agents can review your enrollment timeline, confirm whether you have creditable coverage, and help you enroll before any penalty windows close — all at no cost to you.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "late_penalties" })} className="invoca-phone inline-flex items-center gap-2 bg-white text-red-700 font-semibold px-6 py-3 rounded-lg hover:bg-red-50 transition-colors">
                      <Phone className="w-4 h-4" aria-hidden="true" /> Call (888) 335-8996
                    </a>
                    <Link href="/medicare-enrollment/turning-65" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-colors border border-white/30">
                      Enrollment Guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </section>

              {/* Related Pages */}
              <ul className="grid sm:grid-cols-3 gap-4 list-none">
                <li>
                  <Link href="/medicare-enrollment/turning-65" className="group p-5 bg-slate-50 rounded-xl border border-slate-100 hover:border-red-200 hover:bg-red-50/50 transition-colors block">
                    <Calendar className="w-5 h-5 text-red-600 mb-2" aria-hidden="true" />
                    <h3 className="font-semibold text-slate-900 group-hover:text-red-700 text-sm mb-1">Turning 65 Enrollment</h3>
                    <p className="text-xs text-slate-500">Your Initial Enrollment Period</p>
                  </Link>
                </li>
                <li>
                  <Link href="/medicare-enrollment/working-past-65" className="group p-5 bg-slate-50 rounded-xl border border-slate-100 hover:border-red-200 hover:bg-red-50/50 transition-colors block">
                    <Briefcase className="w-5 h-5 text-red-600 mb-2" aria-hidden="true" />
                    <h3 className="font-semibold text-slate-900 group-hover:text-red-700 text-sm mb-1">Working past 65</h3>
                    <p className="text-xs text-slate-500">Employer coverage coordination</p>
                  </Link>
                </li>
                <li>
                  <Link href="/medicare-enrollment/how-to-enroll" className="group p-5 bg-slate-50 rounded-xl border border-slate-100 hover:border-red-200 hover:bg-red-50/50 transition-colors block">
                    <Shield className="w-5 h-5 text-red-600 mb-2" aria-hidden="true" />
                    <h3 className="font-semibold text-slate-900 group-hover:text-red-700 text-sm mb-1">How to Enroll</h3>
                    <p className="text-xs text-slate-500">Step-by-step enrollment guide</p>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Right Sidebar */}
            <aside className="hidden xl:block w-64 shrink-0 order-last">
              <nav aria-label="Table of contents" className="sticky top-40">
                <h3 className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-4">
                  In This Guide
                </h3>
                <ul className="space-y-1 list-none">
                  {tableOfContents.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={`block text-sm py-2 px-3 rounded-lg transition-all ${
                          activeSection === item.id
                            ? "bg-red-50 text-red-700 font-medium"
                            : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 p-4 bg-[#1B2A4A] rounded-xl">
                  <p className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">
                    Have Questions?
                  </p>
                  <p className="text-sm text-white/80 mb-3">
                    Speak with a licensed Medicare agent — free, no obligation.
                  </p>
                  <a
                    href="tel:+18883358996"
                    
                    data-invoca-phone-number="18883358996"
                    onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "late_penalties_sidebar" })}
                    className="invoca-phone flex items-center gap-2 text-sm font-bold text-white bg-[#C41230] hover:bg-[#A50F28] transition-colors py-2.5 px-4 rounded-lg w-full justify-center"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    (888) 335-8996
                  </a>
                </div>
              </nav>
            </aside>
          </div>
        </div>
      </section>

    </article>
  );
}
