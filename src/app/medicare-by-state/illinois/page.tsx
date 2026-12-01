import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import GuideCta from "@/components/GuideCta";
import { renderInline } from "@/components/ArticleInline";
import type { BlogSectionContent } from "@/lib/article-types";
import data from "@/data/illinois-state-hub.json";
import styles from "./page.module.css";

const canonical = "https://www.medicarefaq.com/medicare-by-state/illinois/";
export const metadata: Metadata = {
  title: data.title,
  description: data.description,
  alternates: { canonical },
  openGraph: { title: data.title, description: data.description, url: canonical, type: "website" },
};
const related = [
  { title: "Illinois Medicare Supplement", description: "Explore Medigap coverage and Illinois protections.", href: "/medicare-supplement-plans/illinois/" },
  { title: "Illinois Medicare Advantage", description: "Learn how to compare plans in your county.", href: "/medicare-part-c/medicare-advantage-plans/illinois/" },
  { title: "Illinois Plan G", description: "Understand Plan G benefits and policy choices.", href: "/medicare-supplement-plans/illinois/plan-g/" },
  { title: "Illinois Plan N", description: "Explore Plan N benefits and cost sharing.", href: "/medicare-supplement-plans/illinois/plan-n/" },
];
function Section({ section, index }: { section: BlogSectionContent; index: number }) {
  const inline = (text: string) => renderInline(text, `illinois-hub-${index}`);
  if (section.type === "heading") return section.level === 3 ? <h3 id={section.id}>{section.text}</h3> : <h2 id={section.id}>{section.text}</h2>;
  if (section.type === "paragraph") return <p>{inline(section.content ?? "")}</p>;
  if (section.type === "list") return <ul>{section.items?.map((item, i) => <li key={i}>{inline(item)}</li>)}</ul>;
  if (section.type === "callout") return <div className={styles.cta}><GuideCta variant="medicare" description="Ready to explore coverage in your area? Enter your ZIP code to compare Medicare options, then check the details that matter to you." /></div>;
  if (section.type === "table") return <div className={styles.tableWrap} role="region" aria-label={`Comparison table ${index}`} tabIndex={0}><table>
    <thead><tr>{section.headers?.map((header, i) => <th scope="col" key={i}>{inline(header)}</th>)}</tr></thead>
    <tbody>{section.rows?.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0 ? <th scope="row" key={j}>{inline(cell)}</th> : <td key={j}>{inline(cell)}</td>)}</tr>)}</tbody>
  </table></div>;
  return null;
}
export default function IllinoisStateHub() {
  const sections = data.sections as BlogSectionContent[];
  const schema = { "@context": "https://schema.org", "@type": "WebPage", name: data.title, description: data.description, url: canonical,
    publisher: { "@type": "Organization", name: "MedicareFAQ", url: "https://www.medicarefaq.com" },
    breadcrumb: { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.medicarefaq.com/" },
      { "@type": "ListItem", position: 2, name: "Illinois Medicare", item: canonical },
    ] },
  };
  return <SiteLayout>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <div className={styles.page}>
      <header className={styles.hero}>
      <div className="container">
      <nav aria-label="Breadcrumb" className={styles.breadcrumb}><a href="/">Home</a><span>/</span><span>Illinois Medicare</span></nav>

        <p className={styles.eyebrow}>MEDICARE IN ILLINOIS</p>
        <h1>{data.title}</h1>
        <p className={styles.dek}>Understand your coverage choices, the Illinois rules that may affect you, and where to find help.</p>
        <p className={styles.date}>Sources checked December 1, 2026 · 2027 plan examples</p>
        <nav className={styles.quickLinks} aria-label="Choose a coverage topic"><a href="#compare-medigap-plans-and-carriers">Medicare Supplement</a><a href="#compare-medicare-advantage-plans-and-carriers">Medicare Advantage</a><a href="#compare-part-d-using-your-prescriptions">Prescription coverage</a><a href="#help-paying-medicare-costs-in-illinois">Help paying costs</a></nav>
      </div>
      </header>
      <div className={`container ${styles.layout}`}>
        <aside className={styles.contents}><nav aria-label="On this page"><h2>In this Illinois guide</h2>{data.tableOfContents.map(item => <a key={item.id} href={`#${item.id}`}>{item.title}</a>)}</nav><div className={styles.localHelp}><strong>Free Illinois counseling</strong><p>Illinois SHIP<br/><a href="tel:18002528966">1-800-252-8966</a><br/>711 TRS</p></div></aside>
        <article className={styles.article}>
          {sections.map((section, index) => <Section key={index} section={section} index={index} />)}
          <section className={styles.related}><h2>Explore more Illinois guides</h2><div className={styles.cards}>{related.map(item => <a href={item.href} key={item.href}><h3>{item.title}</h3><p>{item.description}</p><span>Read the guide</span></a>)}</div></section>
        </article>
      </div>
    </div>
  </SiteLayout>;
}
