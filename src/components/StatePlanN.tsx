import SiteLayout from "@/components/SiteLayout";
import StateHubBacklink from "@/components/StateHubBacklink";
import ArticleGuideCta from "@/components/ArticleGuideCta";
import MedigapQuote from "@/components/PlanNQuote";

type Guide = {
  slug: string; name: string; abbr: string; area: string; date: string;
  title: string; description: string; source: string[]; sections: string[][];
  rates: string[][]; faqs: {q: string; a: string}[];
  heading?: string; caption?: string; references?: string[][]; related?: string[][];
};
const site = "https://www.medicarefaq.com";
const plans = "/medicare-supplement-plans/";
const link = "text-blue-800 font-semibold underline underline-offset-4";
const wrap = "max-w-5xl mx-auto px-5";
const h2 = "text-2xl md:text-3xl font-bold text-blue-950 mb-5";

export function planMetadata({title, description, slug}: Guide, letter: "N" | "G" = "N") {
  const canonical = site + plans + slug + "/plan-" + letter.toLowerCase() + "/";
  return {title, description, alternates: {canonical},
    openGraph: {title, description, url: canonical, type: "article" as const}};
}

export default function StateMedigap({data, letter="N"}: {data: Guide; letter?: "N" | "G"}) {
  const isG = letter === "G";
  const other = isG ? "N" : "G";
  const {slug, name, abbr, title, description, sections, rates, faqs} = data;
  const state = plans + slug + "/";
  const path = state + "plan-" + letter.toLowerCase() + "/";
  const quote = {slug, name, abbr, letter};
  const crumbs = [["Home","/"],["Medicare Supplements",plans],[name,state],["Plan " + letter,path]];
  const schema = [
    {"@type":"Article", headline:title, description, url:site+path, dateModified:isG ? "2026-12-16" : "2026-12-15",
      author:{"@type":"Organization",name:"MedicareFAQ",url:site}},
    {"@type":"BreadcrumbList",itemListElement:crumbs.map(([label,url],i)=>({
      "@type":"ListItem",position:i+1,name:label,item:site+url}))},
    {"@type":"FAQPage",mainEntity:faqs.map(({q,a})=>({
      "@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}
  ];
  const resources = [
    data.source,
    ...(data.related ?? []),
    ...(slug === "georgia" ? [["Georgia insurance filings","https://oci.georgia.gov/regulatory-filings/insurance-product-filings"]] : []),
    ["Medicare benefit chart","https://www.medicare.gov/health-drug-plans/medigap/basics/compare-plan-benefits"],
    ["When to buy Medigap","https://www.medicare.gov/health-drug-plans/medigap/ready-to-buy"],
    ["Medigap pricing methods","https://www.medicare.gov/health-drug-plans/medigap/basics/costs"],
    [name + " Medicare supplements",state],["Plan "+other+" in " + name,state+"plan-"+other.toLowerCase()+"/"],
    ["National Plan "+letter+" guide",plans+"plan-"+letter.toLowerCase()+"/"],["Medigap eligibility",plans+"medigap-eligibility/"],
    ["Changing coverage in " + name,"/medicare-by-state/"+slug+"/changing-medicare-coverage/"]
  ];
  return <SiteLayout>
    {schema.map(s=><script key={s["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{
      __html:JSON.stringify({"@context":"https://schema.org",...s}).replace(/</g,"\\u003c")
    }}/>)}
    <article className="text-slate-800">
      <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className={wrap+" py-14 md:py-20"}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-blue-100">
            {crumbs.slice(0,-1).map(([label,url])=><span key={url}><a className="hover:underline" href={url}>{label}</a> /</span>)} Plan {letter}
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mt-6">{title}</h1>
          <p className="mt-5 text-lg text-blue-50">{description}</p>
          <div className="text-blue-100 mt-3 text-sm">Updated December {isG ? 16 : 15}, 2026</div>
          <MedigapQuote {...quote} position="hero"/>
        </div>
      </div>
      {sections.map(([heading,...paragraphs],i)=><section key={heading} className={i%2?"bg-slate-50":""}>
        <div className={wrap+" py-10"}>
          <h2 className={h2}>{heading}</h2>
          {paragraphs.map(p=><p className="mt-4 text-lg leading-8" key={p}>{p}</p>)}
          {i===0 && <>
            <ArticleGuideCta path={path}/>
            <h2 className={h2+" mt-10"}>{data.heading ?? "Monthly Medigap premiums in " + data.area}</h2>
            <table className="w-full text-sm md:text-base text-left">
              <caption className="text-left pb-4">{data.caption ?? ("Selected rates as of "+data.date+" for one 65-year-old woman who does not use tobacco. Each insurer’s lowest reported rate class is shown without a household discount.")}</caption>
              <thead className="bg-blue-900 text-white"><tr>
                {[slug==="illinois"?"ZIP prefix":"Insurer","Plan "+letter,"Plan "+other].map(v=><th scope="col" className="p-2 md:p-4 whitespace-nowrap" key={v}>{v}</th>)}
              </tr></thead>
              <tbody>{rates.map(([carrier,n,g])=><tr key={carrier} className="border-b even:bg-slate-50">
                <th scope="row" className="p-2 md:p-4 font-medium">{carrier}</th>
                <td className="p-2 md:p-4 font-bold text-teal-800">{isG ? g : n}</td><td className="p-2 md:p-4">{isG ? n : g}</td>
              </tr>)}</tbody>
            </table>
            <p className="text-sm mt-4">Source: {data.references ? data.references.map(([label,url],i)=>
              <span key={url}>{i>0?" and ":""}<a className={link} href={url}>{label}</a></span>
            ) : <><a className={link} href={"https://medicareyourself.com/medicare-supplement/"+slug+"/plan-g-vs-plan-n"}>MedicareYourself’s {name} comparison</a> using CSG Actuarial data</>}. These 2026 examples do not guarantee a price or availability. Request a current quote for your ZIP code and start date, especially for 2027 coverage.</p>
          </>}
          {i===1 && <MedigapQuote {...quote} position="mid"/>}
          {i===sections.length-1 && <MedigapQuote {...quote} position="enroll"/>}
        </div>
      </section>)}
      <section className={wrap+" py-10"}>
        <h2 className={h2}>Questions about Plan {letter} in {name}</h2>
        {faqs.map(({q,a})=><details key={q} className="border-b py-5">
          <summary className="font-semibold text-lg cursor-pointer text-blue-900">{q}</summary>
          <p className="pt-3 leading-7">{a}</p>
        </details>)}
        <div id="sources" className="mt-10">
          <h2 className={h2}>Sources and related guides</h2>
          <ul className="grid gap-4 md:grid-cols-2">{resources.map(([label,url])=>
            <li key={url}><a className={link} href={url}>{label}</a></li>)}</ul>
        </div>
      </section>
      <div className="bg-blue-900 text-white"><div className={wrap+" py-12"}>
        <h2 className="font-bold text-3xl">Check rates for your {name} ZIP code</h2>
        <MedigapQuote {...quote} position="bottom"/>
      </div></div>
    </article>
    <StateHubBacklink slug={slug} name={name}/>
  </SiteLayout>;
}
