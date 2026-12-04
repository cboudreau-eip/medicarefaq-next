import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import GuideCta from "@/components/GuideCta";
import { renderInline } from "@/components/ArticleInline";
import type { BlogSectionContent } from "@/lib/article-types";
import styles from "@/app/medicare-by-state/illinois/page.module.css";

type HubData = {
  name: string; slug: string; title: string; description: string; dek: string;
  reviewed: string; ship: string; phone: string; shipUrl: string;
  phoneNote?: string;
  related?: { title: string; description: string; href: string }[];
  sections: unknown[]; tableOfContents: { id: string; title: string }[];
};
const site = "https://www.medicarefaq.com";
const canonicalFor = (data: HubData) => `${site}/medicare-by-state/${data.slug}/`;
export function stateHubMetadata(data: HubData): Metadata {
  const canonical = canonicalFor(data);
  return {
    title: data.title, description: data.description, alternates: { canonical },
    openGraph: { title: data.title, description: data.description, url: canonical, type: "website" },
  };
}
function Section({ section, index, slug }: { section: BlogSectionContent; index: number; slug: string }) {
  const inline = (text: string) => renderInline(text, `${slug}-hub-${index}`);
  if (section.type === "heading") return section.level === 3 ? <h3 id={section.id}>{section.text}</h3> : <h2 id={section.id}>{section.text}</h2>;
  if (section.type === "paragraph") return <p>{inline(section.content ?? "")}</p>;
  if (section.type === "list") return <ul>{section.items?.map((item, i) => <li key={i}>{inline(item)}</li>)}</ul>;
  if (section.type === "callout") return <div className={styles.cta}><GuideCta variant="medicare" pageSection={`${slug.replaceAll("-", "_")}_guide_upper`} description="Ready to explore coverage in your area? Enter your ZIP code to compare Medicare options, then check your doctors, prescriptions and total costs." /></div>;
  if (section.type === "table") return <div className={styles.tableWrap} role="region" aria-label={`Comparison table ${index}`} tabIndex={0}><table>
    <thead><tr>{section.headers?.map((cell, i) => <th scope="col" key={i}>{inline(cell)}</th>)}</tr></thead>
    <tbody>{section.rows?.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0 ? <th scope="row" key={j}>{inline(cell)}</th> : <td key={j}>{inline(cell)}</td>)}</tr>)}</tbody>
  </table></div>;
  return null;
}
const plainText = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
export default function StateMedicareHub({ data }: { data: HubData }) {
  const canonical = canonicalFor(data);
  const sections = data.sections as BlogSectionContent[];
  const start = sections.findIndex(s => s.id === "frequently-asked-questions");
  const end = sections.findIndex((s, i) => i > start && s.type === "heading" && s.level === 2);
  const faq = sections.slice(start + 1, end < 0 ? undefined : end);
  const questions = faq.flatMap((s, i) => s.type === "heading" && faq[i + 1]?.type === "paragraph" ? [{
    "@type": "Question", name: s.text, acceptedAnswer: { "@type": "Answer", text: plainText(faq[i + 1].content ?? "") },
  }] : []);
  const publisher = { "@id": `${site}/#organization` };
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", ...publisher, name: "MedicareFAQ", url: site, logo: { "@type": "ImageObject", url: `${site}/images/medicarefaq-logo.png` } },
    { "@type": "WebSite", "@id": `${site}/#website`, name: "MedicareFAQ", url: site, publisher },
    { "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical, name: data.title, description: data.description,
      dateModified: data.reviewed, lastReviewed: data.reviewed, inLanguage: "en-US", publisher,
      isPartOf: { "@id": `${site}/#website` }, about: [{ "@type": "Thing", name: "Medicare" }, { "@type": "State", name: data.name }],
      breadcrumb: { "@id": `${canonical}#breadcrumb` }, hasPart: { "@id": `${canonical}#frequently-asked-questions` } },
    { "@type": "BreadcrumbList", "@id": `${canonical}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site}/` },
      { "@type": "ListItem", position: 2, name: `${data.name} Medicare`, item: canonical },
    ] },
    { "@type": "FAQPage", "@id": `${canonical}#frequently-asked-questions`, isPartOf: { "@id": `${canonical}#webpage` }, mainEntity: questions },
  ] };
  const related = data.related ?? [
    { title: `${data.name} Medicare Supplement`, description: "Read more about Medigap coverage and policy choices.", href: `/medicare-supplement-plans/${data.slug}/` },
    { title: `${data.name} Plan G`, description: "Explore Plan G benefits and comparison questions.", href: `/medicare-supplement-plans/${data.slug}/plan-g/` },
    { title: `${data.name} Plan N`, description: "Understand Plan N cost sharing and policy choices.", href: `/medicare-supplement-plans/${data.slug}/plan-n/` },
    { title: "Medicare enrollment periods", description: "Review the timing for coverage decisions.", href: "/original-medicare/medicare-enrollment-periods/" },
  ];
  return <SiteLayout>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <div className={styles.page}>
      <header className={styles.hero}><div className="container">
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}><a href="/">Home</a><span>/</span><span>{data.name} Medicare</span></nav>
        <p className={styles.eyebrow}>MEDICARE IN {data.name.toUpperCase()}</p>
        <h1>{data.title}</h1><p className={styles.dek}>{data.dek}</p>
        <p className={styles.date}>Sources checked {new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${data.reviewed}T00:00:00Z`))} · Check the effective year when comparing plans</p>
        <nav className={styles.quickLinks} aria-label="Choose a coverage topic"><a href="#compare-medigap-plans-and-carriers">Medicare Supplement</a><a href="#compare-medicare-advantage-plans-and-carriers">Medicare Advantage</a><a href="#compare-part-d-using-your-prescriptions">Prescription coverage</a><a href="#help-paying-costs">Help paying costs</a></nav>
      </div></header>
      <div className={`container ${styles.layout}`}>
        <aside className={styles.contents}><nav aria-label="On this page"><h2>In this {data.name} guide</h2>{data.tableOfContents.map(item => <a key={item.id} href={`#${item.id}`}>{item.title}</a>)}</nav><div className={styles.localHelp}><strong>Free {data.name} counseling</strong><p><a href={data.shipUrl}>{data.ship}</a><br/><a href={`tel:${data.phone.replaceAll("-", "")}`}>{data.phone}</a>{data.phoneNote && <><br/>{data.phoneNote}</>}</p></div></aside>
        <article className={styles.article}>
          {sections.map((section, index) => <Section key={index} section={section} index={index} slug={data.slug} />)}
          <section className={styles.related}><h2>Explore more {data.name} guides</h2><div className={styles.cards}>{related.map(item => <a href={item.href} key={item.href}><h3>{item.title}</h3><p>{item.description}</p><span>Read the guide</span></a>)}</div></section>
          <div className={styles.cta}><GuideCta variant="medicare" triggerId={`${data.slug}-guide-closing-cta`} pageSection={`${data.slug.replaceAll("-", "_")}_guide_lower`} description={`Ready to compare Medicare options in ${data.name}? Enter your ZIP code to explore coverage, then verify the details before enrolling.`} /></div>
        </article>
      </div>
    </div>
  </SiteLayout>;
}
