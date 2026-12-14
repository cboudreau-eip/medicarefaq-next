import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import OepCostsPreview from "@/components/oep/OepCostsPreview";
import { OepClosingCta } from "@/components/oep/OepPlanCtas";

export const metadata: Metadata = {
  title: "Medicare Costs by Plan Type: Compare Your Total Spending",
  description: "Compare premiums, medical cost sharing, prescription costs, and spending limits with a worked example and the OEP Plan Comparison Worksheet.",
  alternates: { canonical: "https://www.medicarefaq.com/medicare-plans/costs/" },
};

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": metadata.title,
    "description": metadata.description,
    "url": "https://www.medicarefaq.com/medicare-plans/costs/",
    "dateModified": "2026-12-14",
    "author": { "@type": "Organization", "name": "MedicareFAQ" },
    "publisher": {
      "@type": "Organization",
      "name": "MedicareFAQ",
      "url": "https://www.medicarefaq.com",
      "logo": { "@type": "ImageObject", "url": "https://www.medicarefaq.com/images/medicarefaq-logo.png" }
    },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.medicarefaq.com/" },
        { "@type": "ListItem", "position": 2, "name": "Medicare Plans", "item": "https://www.medicarefaq.com/medicare-plans/" },
        { "@type": "ListItem", "position": 3, "name": "Medicare Costs", "item": "https://www.medicarefaq.com/medicare-plans/costs/" }
      ]
    }
  };
  return (
    <SiteLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <OepCostsPreview />
      <OepClosingCta pageSection="costs" />
    </SiteLayout>
  );
}
