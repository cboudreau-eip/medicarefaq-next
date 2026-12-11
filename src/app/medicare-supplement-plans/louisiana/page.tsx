import StateHubBacklink from "@/components/StateHubBacklink";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import PageContent from "./PageContent";

export const metadata: Metadata = {
  title: "Best Medicare Supplement Plans in Louisiana 2026 | MedicareFAQ",
  description:
    "Compare the best Medicare Supplement plans in Louisiana for 2026. Louisiana has a birthday rule letting you switch plans annually. Compare Plan G rates from $111/mo in New Orleans from top-rated carriers. Get free quotes and expert guidance.",
  alternates: {
    canonical: "https://www.medicarefaq.com/medicare-supplement-plans/louisiana/",
  },
  openGraph: {
    title: "Best Medicare Supplement Plans in Louisiana 2026",
    description:
      "Louisiana's birthday rule lets you switch Medigap plans every year. Compare Plan G rates from $111/mo in New Orleans from top-rated carriers.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/louisiana/",
    type: "article",
  },
};

export default function LouisianaPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Medicare Supplement Plans in Louisiana 2026 | MedicareFAQ",
    description: "Compare the best Medicare Supplement plans in Louisiana for 2026. Louisiana has a birthday rule letting you switch plans annually. Compare Plan G rates from $111/mo in New Orleans from top-rated carriers. Get free quotes and expert guidance.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/louisiana/",
    dateModified: "2026-01-01",
    author: { "@type": "Organization", name: "MedicareFAQ" },
    publisher: {
      "@type": "Organization",
      name: "MedicareFAQ",
      logo: { "@type": "ImageObject", url: "https://www.medicarefaq.com/images/medicarefaq-logo.png" },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.medicarefaq.com/" },
      { "@type": "ListItem", position: 2, name: "Medicare Supplements", item: "https://www.medicarefaq.com/medicare-supplement-plans/" },
      { "@type": "ListItem", position: 3, name: "Louisiana" },
    ],
  };

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageContent />
    <p className="container my-6">Medigap does not include prescription drug coverage. Compare <a className="text-[#0066cc] underline" href="/medicare-part-d/louisiana/">Louisiana Part D plans and carriers</a> separately using your prescriptions and pharmacies.</p>
    <p className="container my-6">Need assistance with premiums or medical bills? Read <a className="text-[#0066cc] underline" href="/medicare-by-state/louisiana/help-paying-medicare-costs/">help paying Medicare costs in Louisiana</a> for state programs and application steps.</p>
    <p className="container my-6">Starting Medicare before 65? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/louisiana/medicare-under-65/">Louisiana Medicare under 65 guide</a> for disability enrollment and coverage comparisons.</p>
    <p className="container my-6">Considering a replacement policy? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/louisiana/changing-medicare-coverage/">Louisiana Medicare coverage switching guide</a> before changing coverage.</p>
    <StateHubBacklink slug="louisiana" name="Louisiana" />
    </SiteLayout>
  );
}
