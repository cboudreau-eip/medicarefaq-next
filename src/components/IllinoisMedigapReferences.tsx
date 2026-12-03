import Link from "next/link";

export function IllinoisCarrierComparison() {
  return <div className="space-y-4 text-slate-700">
    <p>Compare the same plan letter and policy version using the same applicant, ZIP code, discounts and effective date. These published Illinois documents illustrate product differences; they do not establish the cheapest carrier or a personalized premium.</p>
    <div className="overflow-x-auto rounded-xl border border-slate-200" tabIndex={0} role="region" aria-label="Illinois Medigap carrier document comparison">
      <table className="w-full min-w-[580px] text-sm"><thead className="bg-slate-800 text-white"><tr><th scope="col" className="p-4 text-left">Carrier example</th><th scope="col" className="p-4 text-left">Published information</th><th scope="col" className="p-4 text-left">What to verify</th></tr></thead><tbody>
        <tr><th scope="row" className="p-4 text-left">Blue Cross and Blue Shield of Illinois</th><td className="p-4">Its product page describes standard, Plus, high-deductible and Medicare Select options.</td><td className="p-4">Check eligibility, exact policy version, current premium and any Select hospital restrictions.</td></tr>
        <tr className="bg-slate-50"><th scope="row" className="p-4 text-left">WPS Health Insurance</th><td className="p-4">Its Illinois outline lists Plans A, C, F, G and N with rates effective January 1, 2026.</td><td className="p-4">Request a quote for your actual effective date; the dated schedule is not a 2027 quote. Plans C and F have additional eligibility restrictions.</td></tr>
      </tbody></table>
    </div>
    <p className="text-sm">Sources: <a className="text-blue-700 underline" href="https://www.bcbsil.com/medicare/shop-plans/medicare-supplement/guaranteed-issue-plans">BCBSIL product information</a> and <a className="text-blue-700 underline" href="https://secure.wpsic.com/sales-materials/files/31042_2026-mms-ooc-il.pdf">WPS Illinois outline</a>. Checked December 1, 2026. Examples are not a complete carrier directory or an endorsement.</p>
  </div>;
}

export function IllinoisMedigapReferences({ current }: { current: "supplement" | "g" | "n" }) {
  const links = [
    ["changing", "/medicare-by-state/illinois/changing-medicare-coverage/", "Changing Medicare coverage in Illinois"],
    ["under-65", "/medicare-by-state/illinois/medicare-under-65/", "Illinois Medicare under 65"],
    ["part-d", "/medicare-part-d/illinois/", "Illinois Part D comparison"],
    ["hub", "/medicare-by-state/illinois/", "Illinois Medicare hub"],
    ["supplement", "/medicare-supplement-plans/illinois/", "Illinois Medicare Supplement guide"],
    ["g", "/medicare-supplement-plans/illinois/plan-g/", "Illinois Plan G"],
    ["n", "/medicare-supplement-plans/illinois/plan-n/", "Illinois Plan N"],
    ["birthday", "/blog/illinois-birthday-rule/", "Illinois birthday-rule switching guide"],
    ["advantage", "/medicare-part-c/medicare-advantage-plans/illinois/", "Illinois Medicare Advantage comparison"],
  ];
  return <section className="py-12 bg-slate-50 border-t border-slate-200"><div className="max-w-5xl mx-auto px-4 space-y-5 text-slate-700">
    <h2 className="text-2xl font-bold text-slate-900" style={{fontFamily:"Merriweather, serif"}}>Illinois resources and related guides</h2>
    <p>Federal Medicare benefits and general enrollment rules apply nationally. Illinois adds Medigap protections; carrier prices depend on the policy and applicant. Medicare Advantage availability and networks require a separate county and plan check.</p>
    <div className="flex flex-wrap gap-3">{links.filter(([key]) => key !== current).map(([key, href, label]) => <Link key={key} href={href} className="text-blue-700 underline bg-white border border-slate-200 rounded-lg px-4 py-2">{label}</Link>)}</div>
    <h3 className="text-lg font-bold text-slate-900">Sources and local help</h3>
    <p>Sources checked December 1, 2026. National deductibles shown here are $283 for Part B and $1,736 per Part A benefit period in 2026; for 2027 they are $292 and $1,776. These amounts are not Illinois insurance premiums.</p>
    <ul className="list-disc pl-5 space-y-2">
      <li><a className="text-blue-700 underline" href="https://www.medicare.gov/basics/costs/medicare-costs">Medicare costs by year</a> and <a className="text-blue-700 underline" href="https://www.medicare.gov/health-drug-plans/medigap/basics/compare-plan-benefits">standardized Medigap benefit chart</a>.</li>
      <li><a className="text-blue-700 underline" href="https://www.medicare.gov/health-drug-plans/medigap/basics/costs">Comparing Medigap premiums</a> and <a className="text-blue-700 underline" href="https://www.medicare.gov/health-drug-plans/medigap/ready-to-buy">federal enrollment protections</a>.</li>
      <li><a className="text-blue-700 underline" href="https://www.ilga.gov/Documents/legislation/ilcs/documents/021500050K363.htm">Illinois Insurance Code, section 363</a>: subsection 8 covers the birthday window; subsection 6 addresses disability-related access before age 65.</li>
      <li><a className="text-blue-700 underline" href="https://ilaging.illinois.gov/ship.html">Illinois Senior Health Insurance Program (SHIP)</a>: free counseling at <a className="text-blue-700 underline" href="tel:18002528966">1-800-252-8966</a> (711 TRS). Public counseling is separate from requesting an insurance quote.</li>
    </ul>
  </div></section>;
}
