import StateHubBacklink from "@/components/StateHubBacklink";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import PageContent from "./PageContent";

export const metadata: Metadata = {
  title: "Best Medicare Supplement Plans in Alaska 2026 | MedicareFAQ",
  description:
    "Compare the best Medicare Supplement plans in Alaska for 2026. No Medicare Advantage available in Alaska. Plan G starts at $137/mo in Anchorage. Compare top-rated carriers and get free quotes.",
  alternates: {
    canonical: "https://www.medicarefaq.com/medicare-supplement-plans/alaska/",
  },
  openGraph: {
    title: "Best Medicare Supplement Plans in Alaska 2026 | MedicareFAQ",
    description:
      "Compare the best Medicare Supplement plans in Alaska for 2026. No Medicare Advantage available in Alaska. Plan G starts at $137/mo in Anchorage.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/alaska/",
    type: "article",
  },
};

export default function AlaskaPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Medicare Supplement Plans in Alaska 2026 | MedicareFAQ",
    description: "Compare the best Medicare Supplement plans in Alaska for 2026. No Medicare Advantage available in Alaska. Plan G starts at $137/mo in Anchorage. Compare top-rated carriers and get free quotes.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/alaska/",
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
      { "@type": "ListItem", position: 3, name: "Alaska" },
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
    <p className="container my-6">Starting Medicare before 65? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/alaska/medicare-under-65/">Alaska Medicare under 65 guide</a> for disability enrollment and coverage comparisons.</p>
    <p className="container my-6">Need assistance with premiums or medical bills? Read <a className="text-[#0066cc] underline" href="/medicare-by-state/alaska/help-paying-medicare-costs/">help paying Medicare costs in Alaska</a> for state programs and application steps.</p>
    <p className="container my-6">Considering a replacement policy? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/alaska/changing-medicare-coverage/">Alaska Medicare coverage switching guide</a> before changing coverage.</p>
    <StateHubBacklink slug="alaska" name="Alaska" />
    </SiteLayout>
  );
}
