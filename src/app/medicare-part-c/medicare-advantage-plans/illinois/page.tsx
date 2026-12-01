import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import ArticleGuideCta from "@/components/ArticleGuideCta";
import { renderInline } from "@/components/ArticleInline";
import type { BlogSectionContent } from "@/lib/article-types";
import article from "@/data/illinois-medicare-advantage.json";
import styles from "./page.module.css";

const path = "/medicare-part-c/medicare-advantage-plans/illinois/";
const canonical = `https://www.medicarefaq.com${path}`;
const preview = process.env.VERCEL_ENV !== "production";
export const metadata: Metadata = {
  title: article.seoTitle,
  description: article.seoDescription,
  alternates: { canonical },
  robots: preview ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: { title: article.title, description: article.excerpt, url: canonical, type: "article", images: [{ url: article.image, width: 1536, height: 1024, alt: article.imageAlt }] },
  twitter: { card: "summary_large_image", title: article.title, description: article.excerpt, images: [article.image] },
};

function Section({ section, index }: { section: BlogSectionContent; index: number }) {
  const inline = (text: string) => renderInline(text, `illinois-${index}`);
  if (section.type === "heading") return section.level === 3
    ? <h3 id={section.id}>{section.text}</h3> : <h2 id={section.id}>{section.text}</h2>;
  if (section.type === "paragraph") return <p>{inline(section.content ?? "")}</p>;
  if (section.type === "list") return <ol>{section.items?.map((item, i) => <li key={i}>{inline(item)}</li>)}</ol>;
  if (section.type === "table") return <div className={styles.tableWrap} role="region" aria-label={`Comparison table ${index}`} tabIndex={0}><table>
    <thead><tr>{section.headers?.map((header, i) => <th scope="col" key={i}>{inline(header)}</th>)}</tr></thead>
    <tbody>{section.rows?.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{inline(cell)}</td>)}</tr>)}</tbody>
  </table></div>;
  return null;
}

export default function IllinoisMedicareAdvantagePage() {
  const sections = article.sections as BlogSectionContent[];
  return <SiteLayout>
    <div className={styles.page}>
      {preview && <div className={styles.preview} role="status">Unpublished preview · Prepared for your review · Not available on the live site</div>}
      <nav aria-label="Breadcrumb" className={styles.breadcrumb}><a href="/">Home</a><span>/</span><a href="/medicare-part-c/medicare-advantage-plans/">Medicare Advantage</a><span>/</span><span>Illinois</span></nav>
      <header className={styles.hero}>
        <div className={styles.eyebrow}>ILLINOIS MEDICARE ADVANTAGE · 2027 GUIDE</div>
        <h1>{article.title}</h1>
        <p className={styles.dek}>{article.excerpt}</p>
        <p className={styles.date}>Plan information checked December 1, 2026{preview ? " · Editorial approval pending" : ""}</p>
        <figure><img src={article.image} alt={article.imageAlt} width="1536" height="1024" fetchPriority="high" /><figcaption>Conceptual illustration of urban, capital-city and rural Illinois healthcare settings; not a geographic map.</figcaption></figure>
      </header>
      <div className={styles.layout}>
        <aside className={styles.contents}><nav aria-label="On this page"><h2>On this page</h2>{article.tableOfContents.map(item => <a key={item.id} href={`#${item.id}`}>{item.title}</a>)}</nav></aside>
        <article className={styles.article}>
          <div className={styles.takeaways}><h2>At a glance</h2><ul>{article.keyTakeaways.map(item => <li key={item}>{item}</li>)}</ul></div>
          {sections.slice(1).map((section, index) => <Section key={index} section={section} index={index} />)}
          <ArticleGuideCta path={path} />
        </article>
      </div>
    </div>
  </SiteLayout>;
}
