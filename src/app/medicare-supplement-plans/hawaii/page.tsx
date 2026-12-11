import StateHubBacklink from "@/components/StateHubBacklink";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import PageContent from "./PageContent";

export const metadata: Metadata = {
  title: "Best Medicare Supplement Plans in Hawaii 2026 | MedicareFAQ",
  description:
    "Compare the best Medicare Supplement plans in Hawaii for 2026. No birthday rule in Hawaii. Plan G starts at $134/mo (USAA) or $151/mo for the general public. 20+ carriers analyzed.",
  alternates: {
    canonical: "https://www.medicarefaq.com/medicare-supplement-plans/hawaii/",
  },
  openGraph: {
    title: "Best Medicare Supplement Plans in Hawaii 2026 | MedicareFAQ",
    description:
      "Compare the best Medicare Supplement plans in Hawaii for 2026. No birthday rule in Hawaii. Plan G starts at $134/mo (USAA) or $151/mo for the general public.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/hawaii/",
    type: "website",
  },
};

export default function HawaiiPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Medicare Supplement Plans in Hawaii 2026 | MedicareFAQ",
    description: "Compare the best Medicare Supplement plans in Hawaii for 2026. No birthday rule in Hawaii. Plan G starts at $134/mo (USAA) or $151/mo for the general public. 20+ carriers analyzed.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/hawaii/",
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
      { "@type": "ListItem", position: 3, name: "Hawaii" },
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
    <p className="container my-6">Considering a replacement policy? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/hawaii/changing-medicare-coverage/">Hawaii Medicare coverage switching guide</a> before changing coverage.</p>
    <p className="container my-6">Medigap does not include prescription drug coverage. Compare <a className="text-[#0066cc] underline" href="/medicare-part-d/hawaii/">Hawaii Part D plans and carriers</a> separately using your prescriptions and pharmacies.</p>
    <p className="container my-6">Need assistance with premiums or medical bills? Read <a className="text-[#0066cc] underline" href="/medicare-by-state/hawaii/help-paying-medicare-costs/">help paying Medicare costs in Hawaii</a> for state programs and application steps.</p>
    <p className="container my-6">Starting Medicare before 65? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/hawaii/medicare-under-65/">Hawaii Medicare under 65 guide</a> for disability enrollment and coverage comparisons.</p>
    <StateHubBacklink slug="hawaii" name="Hawaii" />
    </SiteLayout>
  );
}
