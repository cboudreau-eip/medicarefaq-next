import StateHubBacklink from "@/components/StateHubBacklink";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import SouthCarolinaPageContent from "./PageContent";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.medicarefaq.com/medicare-supplement-plans/south-carolina/" },
  title: "Best Medicare Supplement Plans in South Carolina 2026 | MedicareFAQ",
  description: "Compare the best Medicare Supplement plans in South Carolina. See 2026 rates, carrier rankings, and state-specific rules from MedicareFAQ.",
};

export default function SouthCarolinaPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Medicare Supplement Plans in South Carolina 2026 | MedicareFAQ",
    description: "Compare the best Medicare Supplement plans in South Carolina. See 2026 rates, carrier rankings, and state-specific rules from MedicareFAQ.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/south-carolina/",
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
      { "@type": "ListItem", position: 3, name: "South Carolina" },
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
      <SouthCarolinaPageContent />
    <p className="container my-6">Need assistance with premiums or medical bills? Read <a className="text-[#0066cc] underline" href="/medicare-by-state/south-carolina/help-paying-medicare-costs/">help paying Medicare costs in South Carolina</a> for state programs and application steps.</p>
    <p className="container my-6">Medigap does not include prescription drug coverage. Compare <a className="text-[#0066cc] underline" href="/medicare-part-d/south-carolina/">South Carolina Part D plans and carriers</a> separately using your prescriptions and pharmacies.</p>
    <p className="container my-6">Starting Medicare before 65? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/south-carolina/medicare-under-65/">South Carolina Medicare under 65 guide</a> for disability enrollment and coverage comparisons.</p>
    <p className="container my-6">Considering a replacement policy? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/south-carolina/changing-medicare-coverage/">South Carolina Medicare coverage switching guide</a> before changing coverage.</p>
    <StateHubBacklink slug="south-carolina" name="South Carolina" />
    </SiteLayout>
  );
}
