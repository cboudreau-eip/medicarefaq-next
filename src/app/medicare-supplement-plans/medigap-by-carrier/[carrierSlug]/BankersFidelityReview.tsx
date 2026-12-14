"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, CheckCircle2, ChevronDown, CircleAlert, Phone } from "lucide-react";
import ArticleGuideCta from "@/components/ArticleGuideCta";
import ZipFormModal from "@/components/ZipFormModal";
import { trackPhoneClick } from "@/lib/analytics";
import type { CarrierData } from "@/lib/medigap-carrier-data";

const directory = "/medicare-supplement-plans/medigap-by-carrier/";
const path = directory + "bankers-fidelity-medigap-plans/";
const link = "text-teal-800 underline underline-offset-4 font-semibold hover:text-teal-950";
const heading = "text-2xl sm:text-3xl font-bold text-[#1B2A4A] mb-4 leading-tight";
const serif = { fontFamily: "'Merriweather', Georgia, serif" };

const issuers = [
  ["B 21092", "Bankers Fidelity Life Insurance Company"],
  ["B 21492", "Bankers Fidelity Assurance Company"],
  ["22392", "Atlantic Capital Life Assurance Company"],
];

// NJ SHIP, September 2026, male preferred at age 65. Monthly premiums in cents.
const chart = "https://www.nj.gov/humanservices/doas/documents/Male-at-age-65-chart%20-%208.26.26-Final.pdf";
const examples = [
  { name: "Bankers Fidelity Assurance", G: 17282, N: 13158, href: path + "plan-g/" },
  { name: "United World Life (Mutual of Omaha)", G: 22802, N: 15923, href: directory + "mutual-of-omaha-medigap-plans/plan-g/" },
  { name: "Aetna Health Insurance", G: 29988, N: 20084, href: directory + "aetna-medicare-supplement-plans/plan-g/" },
];
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function PremiumComparison() {
  const [plan, setPlan] = useState<"G" | "N">("G");
  return (
    <section id="costs" className="scroll-mt-32">
      <h2 className={heading} style={serif}>How much does Bankers Fidelity cost?</h2>
      <p>In September 2026, New Jersey listed a monthly premium of $172.82 for standard Plan G and $131.58 for Plan N through Bankers Fidelity Assurance for a 65-year-old man at preferred rates. Your price can differ.</p>
      <div className="my-6 rounded-2xl border border-slate-200 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 p-5 bg-slate-50">
          <div>
            <h3 className="font-bold text-xl text-slate-900">Bankers Fidelity vs. Mutual of Omaha and Aetna</h3>
            <p className="text-base">New Jersey · September 2026 · Male, age 65 · Preferred rates</p>
          </div>
          <fieldset className="inline-flex rounded-lg border border-slate-300 bg-white p-1">
            <legend className="sr-only">Choose a plan for the premium comparison</legend>
            {(["G", "N"] as const).map(letter => (
              <label key={letter} className="cursor-pointer">
                <input type="radio" name="example-plan" value={letter} checked={plan === letter}
                  onChange={() => setPlan(letter)} className="peer sr-only" />
                <span className="block rounded-md px-5 py-2 font-semibold peer-checked:bg-teal-800 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-blue-600">
                  Plan {letter}
                </span>
              </label>
            ))}
          </fieldset>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <table className="w-full text-left text-sm sm:text-lg tabular-nums">
            <caption className="sr-only">Plan {plan} premiums for the same New Jersey profile</caption>
            <thead className="bg-[#1B2A4A] text-white">
              <tr>
                <th scope="col" className="px-3 py-3 sm:px-5">Plan {plan} insurer</th>
                <th scope="col" className="p-2 text-right">Monthly</th>
                <th scope="col" className="px-3 sm:px-5 text-right">12 months</th>
              </tr>
            </thead>
            <tbody>
              {examples.map((row, i) => (
                <tr key={row.name} className={i === 0 ? "bg-teal-50 text-teal-950 font-bold" : "border-t border-slate-200"}>
                  <th scope="row" className="py-4 px-3 sm:px-5 font-semibold">{row.name}</th>
                  <td className="text-right p-2">{money.format(row[plan] / 100)}</td>
                  <td className="text-right px-3 sm:px-5">{money.format(row[plan] * 12 / 100)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="border-t border-slate-200 p-5 text-base">
            {plan === "G" ? "These figures cover standard Plan G. High-deductible Plan G has a different cost structure." :
              "Plan N can require copays for some office and emergency visits. It also leaves Part B excess charges to you."}
          </p>
        </div>
      </div>
      <p className="text-base">Source: <a href={chart} className={link}>New Jersey SHIP premium chart (PDF)</a>. The 12-month figures assume an unchanged rate and exclude out-of-pocket costs. These historical examples are not personal quotes.</p>
      <p className="mt-4">Compare the same plan letter and deductible in your ZIP code. Ask for the price before and after discounts and when each discount ends. Check the issuing company on each quote, since it may differ from the one shown here.</p>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-base">
        {examples.map(row => <Link key={row.href} href={row.href} className={link}>{row.name} Plan G guide</Link>)}
      </div>
    </section>
  );
}

export default function BankersFidelityReview({ carrier }: { carrier: CarrierData }) {
  const { review } = carrier;
  if (!review) return null;
  return (
    <article className="bg-white text-slate-700">
      <header className="bg-[#162d4c] text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 lg:pb-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-blue-100 mb-8">
            <Link href="/" className="hover:underline">Home</Link><span aria-hidden="true">/</span>
            <Link href="/medicare-supplement-plans/" className="hover:underline">Medicare Supplement</Link><span aria-hidden="true">/</span>
            <Link href={directory} className="hover:underline">Carriers</Link><span aria-hidden="true">/</span>
            <span>Bankers Fidelity</span>
          </nav>
          <div className="grid lg:grid-cols-[1.45fr_1fr] items-center gap-8 lg:gap-14">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-teal-200 mb-4">MedicareFAQ editorial review</p>
              <h1 className="text-3xl sm:text-5xl font-bold leading-tight sm:leading-tight" style={serif}>Bankers Fidelity Medicare Supplement Reviews</h1>
              <p className="mt-5 text-lg leading-relaxed text-blue-50">{carrier.overview}</p>
              <p className="mt-4 text-sm text-blue-100">Updated <time dateTime={review.date}>{new Date(review.date).toLocaleDateString("en-US", { timeZone: "UTC", dateStyle: "long" })}</time></p>
            </div>
            <aside className="rounded-2xl bg-white p-6 text-slate-800 border-t-4 border-teal-400">
              <h2 className="font-bold text-xl text-[#1B2A4A] mb-3">Bankers Fidelity at a glance</h2>
              <dl className="divide-y divide-slate-200">
                {[
                  ["Insurers", "Three possible issuers", "#issuers"],
                  ["AM Best", "A- placed under review in June 2026", "#rating"],
                  ["Complaints", "Check by legal name", "#complaints"],
                  ["Prices", "See Plan G and N examples", "#costs"],
                ].map(([label, value, href]) => (
                  <div key={label} className="py-3 flex justify-between items-baseline gap-4">
                    <dt className="font-semibold">{label}</dt>
                    <dd className="text-right"><a className={link} href={href}>{value}</a></dd>
                  </div>
                ))}
              </dl>
              <a href="#compare" className="mt-3 inline-flex items-center gap-2 font-semibold text-teal-800">Compare options in your area <ArrowDown size={18} aria-hidden="true" /></a>
            </aside>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-5 sm:px-8 py-12 space-y-12 text-lg leading-relaxed">
        <section>
          <h2 className={heading} style={serif}>Is Bankers Fidelity a good Medicare Supplement company?</h2>
          <p>{carrier.bestFor} {carrier.notIdealFor}</p>
          <p className="mt-4">{review.availability} <a href="https://bankersfidelity.com/medicare-supplement/" className={link}>Check products by state</a>.</p>
          <div className="grid sm:grid-cols-2 gap-5 mt-6">
            {[{ title: "Pros", list: carrier.strengths, Icon: CheckCircle2, color: "bg-teal-50 text-teal-900" },
              { title: "Cons", list: carrier.considerations, Icon: CircleAlert, color: "bg-amber-50 text-amber-950" }].map(({ title, list, Icon, color }) => (
              <div key={title} className={`rounded-xl p-6 ${color}`}>
                <h3 className="font-bold text-xl flex items-center gap-2"><Icon aria-hidden="true" size={22} />{title}</h3>
                <ul className="mt-3 space-y-3 list-disc pl-5 text-base leading-relaxed">
                  {list.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
        <section id="complaints" className="scroll-mt-32">
          <h2 className={heading} style={serif}>Bankers Fidelity customer reviews and complaints</h2>
          <p>One Medicare Supplement customer reported trouble reaching Bankers Fidelity by phone on the <a href="https://www.bbb.org/us/ga/atlanta/profile/insurance-services-office/atlantic-american-corporation-0443-1285" className={link}>parent company’s BBB profile</a>. The profile also covers other products. One account tells us little about how often this happens, so we have not assigned a customer star rating.</p>
          <p className="mt-4">For example, <a className={link} href="https://secure.in.gov/idoi/files/Health-Complaint-Index-2025.pdf">Indiana’s 2025 health complaint report (PDF)</a> lists one complaint for Bankers Fidelity Life. That count covers health insurance in one state. It cannot tell you how many Medigap customers nationwide had a problem.</p>
          <div id="issuers" className="scroll-mt-32 rounded-xl bg-slate-50 border border-slate-200 p-5 sm:p-7 my-6">
            <h3 className="text-xl text-slate-900 font-bold">Which insurer should you look up?</h3>
            <p className="mt-2 text-base">Match the form series on your paperwork to the legal name in the <a className={link} href="https://bankersfidelity.com/productnotes/">carrier’s product notes</a>.</p>
            <dl className="my-4 divide-y divide-slate-200 border-y border-slate-200 text-base">
              {issuers.map(([form, name]) => (
                <div className="grid sm:grid-cols-[8rem_1fr] py-3 gap-1" key={form}>
                  <dt className="font-bold text-teal-800">{form}</dt><dd>{name}</dd>
                </div>
              ))}
            </dl>
            <p className="text-base">Search for that insurer in the <a className={link} href="https://content.naic.org/cis_consumer_information.htm">NAIC Consumer Insurance Search</a>. Compare the same year and insurance category across companies. If a Medigap breakdown is missing, ask your state insurance department for help.</p>
          </div>
          <h3 id="rating" className="scroll-mt-32 font-bold text-xl text-slate-900 mb-2">What does the financial rating mean?</h3>
          <p>{review.ratingNote} <a className={link} href="https://news.ambest.com/newscontent.aspx?refnum=275148">Read AM Best’s June 17 notice</a>.</p>
        </section>
        <div id="compare" className="scroll-mt-32">
          <ArticleGuideCta path={path} />
        </div>
        <PremiumComparison />
        <section>
          <h2 className={heading} style={serif}>What to check before signing</h2>
          <p>{carrier.pricingNote} See <a className={link} href="https://www.medicare.gov/health-drug-plans/medigap/basics/costs">Medicare’s guide to premium costs</a> and <a className={link} href="https://www.medicare.gov/health-drug-plans/medigap/basics/compare-plan-benefits">compare benefits by plan letter</a>.</p>
          <p className="mt-4">If you already have a policy, call the service number on your insurance card for claims or billing questions. For help weighing a new offer, use our <Link className={link} href="/medicare-supplement-plans/compare/">Medigap comparison chart</Link> or <Link className={link} href="/faqs/top-10-medicare-supplement-insurance-companies/">compare more carriers</Link>.</p>
        </section>
        <section id="carrier-faqs">
          <h2 className={heading} style={serif}>Frequently asked questions</h2>
          {review.faqs.map(({ question, answer }) => (
            <details key={question} className="group border-b border-slate-200">
              <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer font-bold text-slate-900">
                {question}<ChevronDown className="shrink-0 text-teal-700 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="pb-5">{answer}</p>
            </details>
          ))}
        </section>
        <section className="rounded-2xl p-6 sm:p-9 bg-[#162d4c] text-white">
          <h2 className="text-2xl font-bold mb-3" style={serif}>Considering Bankers Fidelity?</h2>
          <p>Talk with a licensed MedicareFAQ insurance agent about available Medicare Supplement plans in your area. Carrier availability varies.</p>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <ZipFormModal coverageType="ms" triggerId="bankers-fidelity-review-footer" trackingId="bankers-fidelity-review-footer"
              pageSection="medigap_carrier_detail" triggerLabel="Compare My Options"
              title="Compare Medicare Supplement Plans" subtitle="Enter your ZIP code to explore coverage in your area."
              triggerClassName="rounded-lg bg-orange-400 hover:bg-orange-300 text-slate-950 font-bold px-5 py-3" />
            <a href="tel:+18883358996" data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: carrier.phone, page_section: "medigap_carrier_detail" })}
              className="invoca-phone inline-flex items-center gap-2 text-white underline underline-offset-4">
              <Phone size={19} aria-hidden="true" />Call {carrier.phone}
            </a>
          </div>
        </section>
      </div>
    </article>
  );
}
