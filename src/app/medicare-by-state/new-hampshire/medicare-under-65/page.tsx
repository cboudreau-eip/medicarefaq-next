import type { Metadata } from "next";
import { Fragment } from "react";
import SiteLayout from "@/components/SiteLayout";
import ArticleGuideCta from "@/components/ArticleGuideCta";
import { renderInline } from "@/components/ArticleInline";
import type { BlogSectionContent } from "@/lib/article-types";
import data from "@/data/state-supports/new-hampshire-under-65.json";
import styles from "@/app/medicare-by-state/illinois/page.module.css";

const path = "/medicare-by-state/new-hampshire/medicare-under-65/";
const canonical = `https://www.medicarefaq.com${path}`;
export const metadata: Metadata = {
  title: data.seoTitle,
  description: data.description,
  alternates: { canonical },
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: { title: data.title, description: data.description, url: canonical, type: "article" },
};

function Section({ section, index }: { section: BlogSectionContent; index: number }) {
  const inline = (text: string) => renderInline(text, `new-hampshire-under-65-${index}`);
  if (section.type === "heading") return section.level === 3
    ? <h3 id={section.id}>{section.text}</h3> : <h2 id={section.id}>{section.text}</h2>;
  if (section.type === "paragraph") return <p>{inline(section.content ?? "")}</p>;
  if (section.type === "list") {
    const items = section.items?.map((item, i) => <li key={i}>{inline(item)}</li>);
    return section.ordered ? <ol className="list-decimal pl-6 my-5">{items}</ol> : <ul>{items}</ul>;
  }
  if (section.type === "table") return <div className={styles.tableWrap} role="region" aria-label={`New Hampshire coverage comparison table ${index}`} tabIndex={0}>
    <table><thead><tr>{section.headers?.map((header, i) => <th scope="col" key={i}>{inline(header)}</th>)}</tr></thead>
      <tbody>{section.rows?.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0
        ? <th scope="row" key={j}>{inline(cell)}</th> : <td key={j}>{inline(cell)}</td>)}</tr>)}</tbody>
    </table>
  </div>;
  return null;
}

export default function StateSupportPage() {
  const sections = data.sections as BlogSectionContent[];
  const headings = sections.filter(section => section.type === "heading" && section.level === 2);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": canonical + "#webpage", url: canonical, name: data.title,
        description: data.description, datePublished: data.date, dateModified: data.modified,
        isPartOf: { "@id": "https://www.medicarefaq.com/#website" },
        publisher: { "@type": "Organization", name: "MedicareFAQ", url: "https://www.medicarefaq.com/" },
        breadcrumb: { "@id": canonical + "#breadcrumb" }, inLanguage: "en-US" },
      { "@type": "BreadcrumbList", "@id": canonical + "#breadcrumb", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.medicarefaq.com/" },
        { "@type": "ListItem", position: 2, name: "New Hampshire Medicare", item: "https://www.medicarefaq.com/medicare-by-state/new-hampshire/" },
        { "@type": "ListItem", position: 3, name: "Medicare under 65", item: canonical },
      ] },
      { "@type": "FAQPage", "@id": canonical + "#faqs", mainEntity: data.faqs.map(faq => ({
        "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a },
      })) },
    ],
  };
  return <SiteLayout>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <div className={styles.page}>
      <header className={styles.hero}><div className="container">
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}><a href="/">Home</a><span>/</span><a href="/medicare-by-state/new-hampshire/">New Hampshire Medicare</a><span>/</span><span>Medicare under 65</span></nav>
        <p className={styles.eyebrow}>NEW HAMPSHIRE MEDICARE · MEDICARE UNDER 65</p>
        <h1>{data.title}</h1>
        <p className={styles.dek}>{data.description}</p>
        <p className={styles.date}>Sources checked {data.checked} · Current guidance and dated eligibility standards</p>
        <nav className={styles.quickLinks} aria-label="Choose a topic"><a href="#new-hampshire-medigap-rights">New Hampshire links protected enrollment to Part B, regardless of age</a><a href="#plan-comparisons">Compare coverage and carriers using the same facts</a><a href="#esrd">ESRD, treatment access and existing insurance</a><a href="#apply">Prepare before your enrollment window closes</a></nav>
      </div></header>
      <div className={`container ${styles.layout}`}>
        <aside className={styles.contents}><nav aria-label="On this page"><h2>In this New Hampshire guide</h2>
          {headings.map(section => <a key={section.id} href={`#${section.id}`}>{section.text}</a>)}<a href="#faqs">Frequently asked questions</a>
        </nav><div className={styles.localHelp}><strong>Free New Hampshire counseling</strong><p><a href="https://www.shiphelp.org/ships/new-hampshire/">New Hampshire SHIP / Aging and Disability Resource Centers</a><br/><a href="tel:18666349412">1-866-634-9412</a></p></div></aside>
        <article className={styles.article}>
          <section aria-labelledby="at-a-glance"><h2 id="at-a-glance" className="!mt-0">At a glance</h2><ul>{data.keyTakeaways.map(item => <li key={item}>{item}</li>)}</ul></section>
          {sections.map((section, index) => <Fragment key={index}>
            {section.id === "new-hampshire-medigap-rights" && <div className={styles.cta}><ArticleGuideCta path={path} /></div>}
            <Section section={section} index={index} />
          </Fragment>)}
          <section aria-labelledby="faqs"><h2 id="faqs">Frequently asked questions</h2>{data.faqs.map(faq => <div key={faq.q}><h3>{faq.q}</h3><p>{faq.a}</p></div>)}</section>
          <p><a href="/medicare-by-state/new-hampshire/">Return to the New Hampshire Medicare hub</a> for coverage choices, state protections and local resources.</p>
        </article>
      </div>
    </div>
  </SiteLayout>;
}
