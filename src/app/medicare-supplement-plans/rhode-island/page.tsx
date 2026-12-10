import StateHubBacklink from "@/components/StateHubBacklink";
import SiteLayout from "@/components/SiteLayout";
import PageContent from "./PageContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.medicarefaq.com/medicare-supplement-plans/rhode-island/" },
  title: "Best Medicare Supplement Plans in RhodeIsland 2026 | MedicareFAQ",
  description: "Compare the best Medicare Supplement plans in RhodeIsland for 2026. See top carriers, rates, and state-specific rules.",
};

export default function Page() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Medicare Supplement Plans in RhodeIsland 2026 | MedicareFAQ",
    description: "Compare the best Medicare Supplement plans in RhodeIsland for 2026. See top carriers, rates, and state-specific rules.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/rhode-island/",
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
      { "@type": "ListItem", position: 3, name: "Rhode Island" },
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
    <p className="container my-6">Considering a replacement policy? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/rhode-island/changing-medicare-coverage/">Rhode Island Medicare coverage switching guide</a> before changing coverage.</p>
    <p className="container my-6">Medigap does not include prescription drug coverage. Compare <a className="text-[#0066cc] underline" href="/medicare-part-d/rhode-island/">Rhode Island Part D plans and carriers</a> separately using your prescriptions and pharmacies.</p>
    <p className="container my-6">Need assistance with premiums or medical bills? Read <a className="text-[#0066cc] underline" href="/medicare-by-state/rhode-island/help-paying-medicare-costs/">help paying Medicare costs in Rhode Island</a> for state programs and application steps.</p>
    <p className="container my-6">Starting Medicare before 65? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/rhode-island/medicare-under-65/">Rhode Island Medicare under 65 guide</a> for disability enrollment and coverage comparisons.</p>
    <StateHubBacklink slug="rhode-island" name="Rhode Island" />
    </SiteLayout>
  );
}
