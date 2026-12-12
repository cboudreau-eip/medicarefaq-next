import StateHubBacklink from "@/components/StateHubBacklink";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import PageContent from "./PageContent";

export const metadata: Metadata = {
  title: "Best Medicare Supplement Plans in Tennessee 2026 | MedicareFAQ",
  description:
    "Compare the best Medicare Supplement plans in Tennessee for 2026. See Plan G rates from $87/mo in Nashville, top carrier rankings, and Tennessee Medigap rules. Independent, unbiased reviews.",
  alternates: {
    canonical: "https://www.medicarefaq.com/medicare-supplement-plans/tennessee/",
  },
  openGraph: {
    title: "Best Medicare Supplement Plans in Tennessee 2026 | MedicareFAQ",
    description:
      "Compare the best Medicare Supplement plans in Tennessee for 2026. Plan G from $87/mo in Nashville. Top carrier rankings and Tennessee Medigap rules explained.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/tennessee/",
    type: "article",
  },
};

export default function TennesseePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Medicare Supplement Plans in Tennessee 2026 | MedicareFAQ",
    description: "Compare the best Medicare Supplement plans in Tennessee for 2026. See Plan G rates from $87/mo in Nashville, top carrier rankings, and Tennessee Medigap rules. Independent, unbiased reviews.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/tennessee/",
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
      { "@type": "ListItem", position: 3, name: "Tennessee" },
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
    <p className="container my-6">Medigap does not include prescription drug coverage. Compare <a className="text-[#0066cc] underline" href="/medicare-part-d/tennessee/">Tennessee Part D plans and carriers</a> separately using your prescriptions and pharmacies.</p>
    <p className="container my-6">Need assistance with premiums or medical bills? Read <a className="text-[#0066cc] underline" href="/medicare-by-state/tennessee/help-paying-medicare-costs/">help paying Medicare costs in Tennessee</a> for state programs and application steps.</p>
    <p className="container my-6">Starting Medicare before 65? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/tennessee/medicare-under-65/">Tennessee Medicare under 65 guide</a> for disability enrollment and coverage comparisons.</p>
    <p className="container my-6">Considering a replacement policy? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/tennessee/changing-medicare-coverage/">Tennessee Medicare coverage switching guide</a> before changing coverage.</p>
    <StateHubBacklink slug="tennessee" name="Tennessee" />
    </SiteLayout>
  );
}
