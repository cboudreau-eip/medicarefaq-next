import StateHubBacklink from "@/components/StateHubBacklink";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import PageContent from "./PageContent";

export const metadata: Metadata = {
  title: "Best Medicare Supplement Plans in Mississippi 2026 | MedicareFAQ",
  description:
    "Compare the best Medicare Supplement plans in Mississippi for 2026. Plan G rates from $123/mo, saving $101/mo vs. the state average. Free quotes from 38 carriers.",
  alternates: {
    canonical: "https://www.medicarefaq.com/medicare-supplement-plans/mississippi/",
  },
  openGraph: {
    title: "Best Medicare Supplement Plans in Mississippi 2026 | MedicareFAQ",
    description:
      "Mississippi has 38 carriers competing for Medigap business. LifeShield National Plan G from $123/mo. MedMutual Protect issue-age pricing. New Era Plan N from $83/mo.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/mississippi/",
    type: "website",
  },
};

export default function MississippiPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Medicare Supplement Plans in Mississippi 2026 | MedicareFAQ",
    description: "Compare the best Medicare Supplement plans in Mississippi for 2026. Plan G rates from $123/mo, saving $101/mo vs. the state average. Free quotes from 38 carriers.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/mississippi/",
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
      { "@type": "ListItem", position: 3, name: "Mississippi" },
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
    <p className="container my-6">Starting Medicare before 65? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/mississippi/medicare-under-65/">Mississippi Medicare under 65 guide</a> for disability enrollment and coverage comparisons.</p>
    <p className="container my-6">Medigap does not include prescription drug coverage. Compare <a className="text-[#0066cc] underline" href="/medicare-part-d/mississippi/">Mississippi Part D plans and carriers</a> separately using your prescriptions and pharmacies.</p>
    <p className="container my-6">Need assistance with premiums or medical bills? Read <a className="text-[#0066cc] underline" href="/medicare-by-state/mississippi/help-paying-medicare-costs/">help paying Medicare costs in Mississippi</a> for state programs and application steps.</p>
    <p className="container my-6">Considering a replacement policy? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/mississippi/changing-medicare-coverage/">Mississippi Medicare coverage switching guide</a> before changing coverage.</p>
    <StateHubBacklink slug="mississippi" name="Mississippi" />
    </SiteLayout>
  );
}
