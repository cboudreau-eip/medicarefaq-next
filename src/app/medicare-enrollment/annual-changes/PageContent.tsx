"use client";

/**
 * Annual Changes Page
 * Design: Educational layout covering what changes each year in Medicare,
 * enrollment periods for making changes, and 2027 cost updates.
 * Color accent: amber/orange (#D97706) matching the Enrollment section identity.
 */

import { useState, useEffect, type ReactNode } from "react";
import ZipFormModal from "@/components/ZipFormModal";
import GuideCta from "@/components/GuideCta";
import Link from "next/link";
import { FAQSchema, BreadcrumbSchema, ArticleSchema } from "@/components/schema";
import { trackPhoneClick } from "@/lib/analytics";
import {
  ArrowRightLeft,
  ChevronDown,
  Phone,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  DollarSign,
  FileText,
  Shield,
  Clock,
  HelpCircle,
  TrendingUp,
} from "lucide-react";

const tableOfContents = [
  { id: "overview", label: "What Changes Each Year?" },
  { id: "2027-costs", label: "2027 Cost Updates" },
  { id: "aep", label: "Annual Enrollment Period" },
  { id: "ma-oep", label: "MA Open Enrollment Period" },
  { id: "anoc", label: "Annual Notice of Change" },
  { id: "what-you-can-change", label: "What You Can Change" },
  { id: "should-you-change", label: "Should You Make Changes?" },
  { id: "faqs", label: "Frequently Asked Questions" },
  { id: "next-steps", label: "Next Steps" },
];

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "Do I have to do anything during the Annual Enrollment Period?",
    a: "No. If you're happy with your current coverage, you don't need to take any action — your plan will automatically renew. However, it's always a good idea to review your Annual Notice of Change (ANOC) to see if your plan's costs, benefits, or formulary have changed for the upcoming year.",
  },
  {
    q: "Can I switch from Medicare Advantage to Original Medicare during AEP?",
    a: <>Yes. During the <strong>Annual Enrollment Period</strong> (October 15 – December 7), you can disenroll from your Medicare Advantage plan and return to Original Medicare. If you do, you can also enroll in a standalone Part D plan and a Medigap plan. However, Medigap plans may require <Link href="/faqs/medicare-supplement-open-enrollment" className="text-amber-700 underline font-semibold hover:text-amber-900">medical underwriting</Link> outside of your initial <Link href="/faqs/medicare-supplement-open-enrollment" className="text-amber-700 underline font-semibold hover:text-amber-900">Medigap Open Enrollment Period</Link>.</>,
  },
  {
    q: "What's the difference between AEP and the MA Open Enrollment Period?",
    a: <>The <strong>Annual Enrollment Period (AEP)</strong> runs October 15 – December 7 and is open to all Medicare beneficiaries. The <Link href="/medicare-part-c/medicare-advantage-enrollment-periods" className="text-amber-700 underline font-semibold hover:text-amber-900">Medicare Advantage Open Enrollment Period</Link> (MA OEP) runs January 1 – March 31 and is only for people already enrolled in a Medicare Advantage plan. During the MA OEP, you can switch MA plans or return to Original Medicare.</>,
  },
  {
    q: "When do changes made during AEP take effect?",
    a: "Any changes you make during the Annual Enrollment Period (October 15 – December 7) take effect on January 1 of the following year. For example, changes made during AEP 2026 take effect January 1, 2027.",
  },
  {
    q: "Can I change my Medigap plan during AEP?",
    a: <>No. The Annual Enrollment Period only applies to Medicare Advantage and Part D plans. <Link href="/medicare-supplement-plans" className="text-amber-700 underline font-semibold hover:text-amber-900">Medigap (Medicare Supplement) plans</Link> can be changed at any time during the year, but you may be subject to medical underwriting outside of your initial <Link href="/faqs/medicare-supplement-open-enrollment" className="text-amber-700 underline font-semibold hover:text-amber-900">Medigap Open Enrollment Period</Link>. Some states have additional protections.</>,
  },
  {
    q: "What is the Annual Notice of Change (ANOC)?",
    a: "The ANOC is a document your Medicare Advantage or Part D plan must send you by September 30 each year. It outlines any changes to your plan for the upcoming year, including changes to premiums, copays, covered drugs, provider networks, and benefits. Review it carefully to decide if you need to make changes during AEP.",
  },
];

// Plain-text FAQ data for schema (no JSX — Google needs raw strings)
const faqsForSchema = [
  {
    q: "Do I have to do anything during the Annual Enrollment Period?",
    a: "No. If you're happy with your current coverage, you don't need to take any action — your plan will automatically renew. However, it's always a good idea to review your Annual Notice of Change (ANOC) to see if your plan's costs, benefits, or formulary have changed for the upcoming year.",
  },
  {
    q: "Can I switch from Medicare Advantage to Original Medicare during AEP?",
    a: "Yes. During the Annual Enrollment Period (October 15 – December 7), you can disenroll from your Medicare Advantage plan and return to Original Medicare. If you do, you can also enroll in a standalone Part D plan and a Medigap plan. However, Medigap plans may require medical underwriting outside of your initial Medigap Open Enrollment Period.",
  },
  {
    q: "What's the difference between AEP and the MA Open Enrollment Period?",
    a: "The Annual Enrollment Period (AEP) runs October 15 – December 7 and is open to all Medicare beneficiaries. The Medicare Advantage Open Enrollment Period (MA OEP) runs January 1 – March 31 and is only for people already enrolled in a Medicare Advantage plan. During the MA OEP, you can switch MA plans or return to Original Medicare.",
  },
  {
    q: "When do changes made during AEP take effect?",
    a: "Any changes you make during the Annual Enrollment Period (October 15 – December 7) take effect on January 1 of the following year. For example, changes made during AEP 2026 take effect January 1, 2027.",
  },
  {
    q: "Can I change my Medigap plan during AEP?",
    a: "No. The Annual Enrollment Period only applies to Medicare Advantage and Part D plans. Medigap (Medicare Supplement) plans can be changed at any time during the year, but you may be subject to medical underwriting outside of your initial Medigap Open Enrollment Period. Some states have additional protections.",
  },
  {
    q: "What is the Annual Notice of Change (ANOC)?",
    a: "The ANOC is a document your Medicare Advantage or Part D plan must send you by September 30 each year. It outlines any changes to your plan for the upcoming year, including changes to premiums, copays, covered drugs, provider networks, and benefits. Review it carefully to decide if you need to make changes during AEP.",
  },
];

export default function AnnualChanges() {
  const [activeSection, setActiveSection] = useState("overview");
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
      {/* Structured Data (JSON-LD) */}
      <FAQSchema faqs={faqsForSchema} />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.medicarefaq.com/" },
          { name: "Enrollment", url: "https://www.medicarefaq.com/medicare-enrollment/turning-65/" },
          { name: "Annual Changes" },
        ]}
      />
      <ArticleSchema
        title="Medicare Annual Enrollment Period | AEP Dates & Changes"
        description="The Medicare Annual Enrollment Period runs October 15 – December 7 each year. Learn what changes you can make, 2027 cost updates, and how to review your coverage."
        url="https://www.medicarefaq.com/medicare-enrollment/annual-enrollment-period/"
        datePublished="2024-09-15T00:00:00+00:00"
        dateModified="2026-12-16T00:00:00+00:00"
        authorName="David Haass"
        authorUrl="https://www.medicarefaq.com/about"
        imageUrl="https://www.medicarefaq.com/images/medicarefaq-cover.jpg"
      />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-amber-700 via-orange-800 to-amber-900 pt-8 pb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-300 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-red-300 rounded-full blur-3xl" />
        </div>
        <div className="container relative z-10">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-amber-200/70 mb-6 list-none">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <ChevronDown className="w-3 h-3 rotate-[-90deg]" aria-hidden="true" />
              </li>
              <li>
                <span className="text-amber-200/70">Enrollment</span>
              </li>
              <li>
                <ChevronDown className="w-3 h-3 rotate-[-90deg]" aria-hidden="true" />
              </li>
              <li aria-current="page">
                <span className="text-amber-100">Annual Changes</span>
              </li>
            </ol>
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
              <ArrowRightLeft className="w-6 h-6 text-amber-200" aria-hidden="true" />
            </div>
            <span className="text-sm font-semibold text-amber-200 uppercase tracking-wider">Yearly Updates</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 max-w-3xl" style={{ fontFamily: "'Merriweather', serif" }}>
            Medicare Annual Changes: What Updates Each Year
          </h1>
          <p className="text-lg text-amber-100/90 max-w-2xl mb-8">
            Medicare costs, plan benefits, and coverage rules change every year. Learn what's new for 2027 and how to review and adjust your coverage during the annual enrollment windows.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#2027-costs" className="inline-flex items-center gap-2 bg-white text-amber-800 font-semibold px-6 py-3 rounded-lg hover:bg-amber-50 transition-colors">
              See 2027 Changes <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "annual_changes" })} className="invoca-phone inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-colors border border-white/20">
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
                  What Changes Each Year in Medicare?
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Medicare isn't static. Every year, the Centers for Medicare &amp; Medicaid Services (CMS) adjusts costs, updates coverage rules, and allows insurance companies to modify their plan offerings. These changes can affect your <strong>premiums</strong>, <strong>deductibles</strong>, <strong>copays</strong>, <Link href="/original-medicare/medicare-parts/medicare-part-d/medicare-part-d-formulary/" className="text-amber-700 underline font-semibold hover:text-amber-900">drug formularies</Link>, and provider networks.
                </p>
                <p className="text-slate-600 leading-relaxed mb-8">
                  That's why it's important to review your coverage annually — even if you're satisfied with your current plan. A plan that worked well this year may have significant changes next year.
                </p>

                <ul className="grid sm:grid-cols-2 gap-4 list-none">
                  {[
                    { icon: DollarSign, title: "Premiums & Deductibles", desc: "Part A, Part B, Part D, and plan-specific costs are updated annually by CMS" },
                    { icon: FileText, title: "Drug Formularies", desc: "Part D and MA-PD plans can change which drugs are covered and at what tier" },
                    { icon: Shield, title: "Plan Benefits", desc: "Medicare Advantage plans may add, remove, or modify supplemental benefits" },
                    { icon: TrendingUp, title: "Provider Networks", desc: "MA plan networks can change — your doctor may no longer be in-network" },
                  ].map((item, i) => (
                    <li key={i} className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                      <item.icon className="w-5 h-5 text-amber-600 mb-2" aria-hidden="true" />
                      <h3 className="font-semibold text-slate-900 text-sm mb-1">{item.title}</h3>
                      <p className="text-xs text-slate-600">{item.desc}</p>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 2027 Costs */}
              <div className="mb-16"><GuideCta variant="medicare" /></div>
              <span id="2026-costs" aria-hidden="true" />
              <section id="2027-costs" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  2027 Medicare Cost Updates
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Compare the <a className="underline" href="https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles">CMS Part A and B figures</a> and <a className="underline" href="https://www.cms.gov/files/document/2027-announcement.pdf#page=95">Part D limits</a> below. Most people pay no Part A premium.
                </p>

                <div className="overflow-x-auto mb-8">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-slate-800 text-white">
                        <th className="text-left p-4 font-semibold text-sm rounded-tl-lg">Cost Item</th>
                        <th className="text-left p-4 font-semibold text-sm">2026</th>
                        <th className="text-left p-4 font-semibold text-sm">2027</th>
                        <th className="text-left p-4 font-semibold text-sm rounded-tr-lg">Change</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        {"item":"Part B standard monthly premium","y2026":"$202.90","y2027":"$209.40","change":"+$6.50","color":"text-amber-700"},
                        {"item":"Part B annual deductible","y2026":"$283","y2027":"$292","change":"+$9","color":"text-amber-700"},
                        {"item":"Part A hospital deductible per benefit period","y2026":"$1,736","y2027":"$1,776","change":"+$40","color":"text-amber-700"},
                        {"item":"Hospital days 61 to 90","y2026":"$434/day","y2027":"$444/day","change":"+$10/day","color":"text-amber-700"},
                        {"item":"Lifetime reserve days","y2026":"$868/day","y2027":"$888/day","change":"+$20/day","color":"text-amber-700"},
                        {"item":"Skilled nursing days 21 to 100","y2026":"$217/day","y2027":"$222/day","change":"+$5/day","color":"text-amber-700"},
                        {"item":"Maximum Part D deductible","y2026":"$615","y2027":"$700","change":"+$85","color":"text-amber-700"},
                        {"item":"Covered Part D drug spending limit","y2026":"$2,100","y2027":"$2,400","change":"+$300","color":"text-amber-700"},
                        {"item":"Reduced Part A monthly premium","y2026":"$311","y2027":"$328","change":"+$17","color":"text-amber-700"},
                        {"item":"Full Part A monthly premium","y2026":"$565","y2027":"$597","change":"+$32","color":"text-amber-700"},





                      ].map((row, i) => (
                        <tr key={i} className={`border-b border-slate-100 ${i % 2 === 1 ? "bg-slate-50/50" : ""}`}>
                          <td className="p-4 text-sm font-semibold text-slate-700">{row.item}</td>
                          <td className="p-4 text-sm text-slate-600">{row.y2026}</td>
                          <td className="p-4 text-sm font-semibold text-slate-900">{row.y2027}</td>
                          <td className={`p-4 text-sm font-semibold ${row.color}`}>{row.change}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <aside aria-label="2027 Part D Out-of-Pocket Cap" className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-blue-900 mb-1">What counts toward the 2027 Part D limit?</p>
                      <p className="text-sm text-blue-800">
                        In 2027, after qualifying out-of-pocket spending on <Link href="/original-medicare/medicare-parts/medicare-part-d/" className="underline">covered Part D prescriptions</Link> reaches $2,400, you pay $0 for covered drugs for the rest of the year. Premiums and noncovered drugs are excluded.
                      </p>
                    </div>
                  </div>
                </aside>
              </section>

              {/* AEP */}
              <section id="aep" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  Annual Enrollment Period (AEP)
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  The <strong>Annual Enrollment Period (AEP)</strong> is the main window each year when all Medicare beneficiaries can make changes to their coverage. It runs from <strong>October 15 through December 7</strong>, with changes taking effect January 1.
                </p>

                <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-xl p-6 mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar className="w-6 h-6 text-amber-600" aria-hidden="true" />
                    <h3 className="font-bold text-amber-900 text-lg">October 15 – December 7</h3>
                  </div>
                  <ul className="grid sm:grid-cols-2 gap-3 list-none">
                    {[
                      "Switch from Original Medicare to Medicare Advantage",
                      "Switch from Medicare Advantage to Original Medicare",
                      "Switch between Medicare Advantage plans",
                      "Join, switch, or drop a Part D drug plan",
                      "Changes take effect January 1",
                      "No health questions or medical underwriting",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" aria-hidden="true" />
                        <span className="text-sm text-amber-800">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* MA OEP */}
              <section id="ma-oep" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  Medicare Advantage Open Enrollment Period (MA OEP)
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  The <strong>MA OEP</strong> runs from <strong>January 1 through March 31</strong> each year. This is a secondary enrollment window available <strong>only to people already enrolled in a <Link href="/medicare-part-c/medicare-advantage-plans" className="text-amber-700 underline font-semibold hover:text-amber-900">Medicare Advantage plan</Link></strong>.
                </p>

                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 mb-6">
                  <h3 className="font-semibold text-slate-900 mb-4">During the MA OEP, You Can:</h3>
                  <ul className="space-y-3 list-none">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">Switch to a different Medicare Advantage plan</p>
                        <p className="text-xs text-slate-500">Including plans with or without drug coverage</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">Drop your MA plan and return to Original Medicare</p>
                        <p className="text-xs text-slate-500">You can also enroll in a standalone Part D plan</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <aside aria-label="Important limitation about MA OEP eligibility" className="bg-amber-50 border-l-4 border-amber-400 p-5 rounded-r-xl">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-amber-900 mb-1">Important Limitation</p>
                      <p className="text-sm text-amber-800">
                        The MA OEP is only for people already on <strong>Medicare Advantage</strong>. If you're on Original Medicare, you <strong>cannot</strong> use this period to enroll in a Medicare Advantage plan. You would need to wait until the next AEP (October 15 – December 7).
                      </p>
                    </div>
                  </div>
                </aside>
              </section>

              {/* ANOC */}
              <section id="anoc" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  Your Annual Notice of Change (ANOC)
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  If you're enrolled in a Medicare Advantage or Part D plan, your insurance company is required to send you an <strong>Annual Notice of Change (ANOC)</strong> by <strong>September 30</strong> each year. This document outlines all changes to your plan for the upcoming year.
                </p>

                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 mb-6">
                  <h3 className="font-semibold text-slate-900 mb-4">What to Look for in Your ANOC:</h3>
                  <ul className="grid sm:grid-cols-2 gap-3 list-none">
                    {[
                      { label: "Premium Changes", desc: "Monthly cost increases or decreases" },
                      { label: "Deductible Changes", desc: "New annual deductible amounts" },
                      { label: "Copay/coinsurance Changes", desc: "Updated cost-sharing for services" },
                      { label: "Formulary Changes", desc: "Drugs added, removed, or moved to different tiers" },
                      { label: "Network Changes", desc: "Providers or facilities added or removed" },
                      { label: "Benefit Changes", desc: "New or discontinued supplemental benefits" },
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 p-3 bg-white rounded-lg border border-slate-100">
                        <FileText className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                          <p className="text-xs text-slate-500">{item.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* What You Can Change */}
              <section id="what-you-can-change" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  What You Can (and Can't) Change
                </h2>

                <div className="overflow-x-auto mb-8">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-slate-800 text-white">
                        <th className="text-left p-4 font-semibold text-sm rounded-tl-lg">Action</th>
                        <th className="text-center p-4 font-semibold text-sm">AEP (Oct–Dec)</th>
                        <th className="text-center p-4 font-semibold text-sm">MA OEP (Jan–Mar)</th>
                        <th className="text-center p-4 font-semibold text-sm rounded-tr-lg">Any Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { action: "Switch MA plans", aep: true, maoep: true, anytime: false },
                        { action: "Join Medicare Advantage", aep: true, maoep: false, anytime: false },
                        { action: "Drop MA → Original Medicare", aep: true, maoep: true, anytime: false },
                        { action: "Switch Part D plans", aep: true, maoep: false, anytime: false },
                        { action: "Join a Part D plan", aep: true, maoep: false, anytime: false },
                        { action: "Switch Medigap plans", aep: false, maoep: false, anytime: true },
                        { action: "Change Original Medicare", aep: false, maoep: false, anytime: false },
                      ].map((row, i) => (
                        <tr key={i} className={`border-b border-slate-100 ${i % 2 === 1 ? "bg-slate-50/50" : ""}`}>
                          <td className="p-4 text-sm font-semibold text-slate-700">{row.action}</td>
                          <td className="p-4 text-center">
                            {row.aep ? (
                              <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" aria-hidden="true" />
                            ) : (
                              <span className="text-slate-300">—</span>
                            )}
                          </td>
                          <td className="p-4 text-center">
                            {row.maoep ? (
                              <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" aria-hidden="true" />
                            ) : (
                              <span className="text-slate-300">—</span>
                            )}
                          </td>
                          <td className="p-4 text-center">
                            {row.anytime ? (
                              <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" aria-hidden="true" />
                            ) : (
                              <span className="text-slate-300">—</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Should You Change */}
              <section id="should-you-change" className="mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Merriweather', serif" }}>
                  Should You Make Changes This Year?
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Even if you're generally satisfied with your coverage, there are situations where reviewing and potentially switching plans makes sense:
                </p>

                <ul className="space-y-3 list-none">
                  {[
                    { trigger: "Your premiums or copays are increasing significantly", action: "Compare similar plans with lower costs in your area" },
                    { trigger: "Your medications have been moved to a higher tier or removed", action: "Check other Part D or MA-PD plans that cover your drugs at a lower cost" },
                    { trigger: "Your doctor is leaving your plan's network", action: "Find a plan that includes your preferred providers" },
                    { trigger: "You've had a change in health status", action: "Review whether your current plan still provides the coverage you need" },
                    { trigger: "New plan options are available in your area", action: "Compare new plans — they may offer better benefits or lower costs" },
                    { trigger: "You're paying for benefits you don't use", action: "Consider switching to a plan that better matches your actual needs" },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center shrink-0">
                        <AlertTriangle className="w-4 h-4 text-amber-700" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{item.trigger}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{item.action}</p>
                      </div>
                    </li>
                  ))}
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
                <div className="bg-gradient-to-br from-amber-600 to-orange-700 rounded-2xl p-8 md:p-10 text-white">
                  <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ fontFamily: "'Merriweather', serif" }}>
                    Need Help Reviewing Your Options?
                  </h2>
                  <p className="text-amber-100 mb-6 max-w-xl">
                    Our licensed agents can help you compare coverage available in your area for 2027 and check which enrollment periods may apply.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a href="tel:+18883358996"  data-invoca-phone-number="18883358996"
                      onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "annual_changes" })} className="invoca-phone inline-flex items-center gap-2 bg-white text-amber-700 font-semibold px-6 py-3 rounded-lg hover:bg-amber-50 transition-colors">
                      <Phone className="w-4 h-4" aria-hidden="true" /> Call (888) 335-8996
                    </a>
                    <ZipFormModal
                      coverageType="ms"
                      triggerLabel="Compare Plans"
                      triggerClassName="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-colors border border-white/30"
                      pageSection="annual_changes"
                      triggerId="compare-plans-annual-changes" ctaName="compare_plans_footer" />
                  </div>
                </div>
              </section>

              {/* Related Pages */}
              <ul className="grid sm:grid-cols-3 gap-4 list-none">
                <li>
                  <Link href="/medicare-enrollment/turning-65" className="group p-5 bg-slate-50 rounded-xl border border-slate-100 hover:border-amber-200 hover:bg-amber-50/50 transition-colors block">
                    <Calendar className="w-5 h-5 text-amber-600 mb-2" aria-hidden="true" />
                    <h3 className="font-semibold text-slate-900 group-hover:text-amber-700 text-sm mb-1">Turning 65 Enrollment</h3>
                    <p className="text-xs text-slate-500">First-time enrollment guide</p>
                  </Link>
                </li>
                <li>
                  <Link href="/medicare-enrollment/late-penalties" className="group p-5 bg-slate-50 rounded-xl border border-slate-100 hover:border-amber-200 hover:bg-amber-50/50 transition-colors block">
                    <AlertTriangle className="w-5 h-5 text-amber-600 mb-2" aria-hidden="true" />
                    <h3 className="font-semibold text-slate-900 group-hover:text-amber-700 text-sm mb-1">Late Penalties</h3>
                    <p className="text-xs text-slate-500">Avoid costly penalties</p>
                  </Link>
                </li>
                <li>
                  <Link href="/medicare-plans/costs/" className="group p-5 bg-slate-50 rounded-xl border border-slate-100 hover:border-amber-200 hover:bg-amber-50/50 transition-colors block">
                    <DollarSign className="w-5 h-5 text-amber-600 mb-2" aria-hidden="true" />
                    <h3 className="font-semibold text-slate-900 group-hover:text-amber-700 text-sm mb-1">Medicare Costs</h3>
                    <p className="text-xs text-slate-500">Full cost breakdown</p>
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
                            ? "bg-amber-50 text-amber-700 font-medium"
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
                    onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "annual_changes_sidebar" })}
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
