import StateHubBacklink from "@/components/StateHubBacklink";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import PageContent from "./PageContent";

export const metadata: Metadata = {
  title: "Best Medicare Supplement Plans in Washington State 2026 | MedicareFAQ",
  description:
    "Compare the best Medicare Supplement plans in Washington state for 2026. Washington has a unique year-round switching rule - switch Medigap plans any month with no health screening. Compare rates from top-rated carriers in your area. Get free quotes and expert guidance.",
  alternates: {
    canonical: "https://www.medicarefaq.com/medicare-supplement-plans/washington/",
  },
  openGraph: {
    title: "Best Medicare Supplement Plans in Washington State 2026",
    description:
      "Washington's year-round Medigap switching rule lets you compare and switch plans any month. Compare top WA carriers and find Plan G from $115/mo.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/washington/",
    type: "article",
  },
};

export default function WashingtonMedicareSupplementPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Medicare Supplement Plans in Washington State 2026 | MedicareFAQ",
    description: "Compare the best Medicare Supplement plans in Washington state for 2026. Washington has a unique year-round switching rule - switch Medigap plans any month with no health screening. Compare rates from top-rated carriers in your area. Get free quotes and expert guidance.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/washington/",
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
      { "@type": "ListItem", position: 3, name: "Washington" },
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
    <p className="container my-6">Considering a replacement policy? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/washington/changing-medicare-coverage/">Washington Medicare coverage switching guide</a> before changing coverage.</p>
    <p className="container my-6">Medigap does not include prescription drug coverage. Compare <a className="text-[#0066cc] underline" href="/medicare-part-d/washington/">Washington Part D plans and carriers</a> separately using your prescriptions and pharmacies.</p>
    <p className="container my-6">Need assistance with premiums or medical bills? Read <a className="text-[#0066cc] underline" href="/medicare-by-state/washington/help-paying-medicare-costs/">help paying Medicare costs in Washington</a> for state programs and application steps.</p>
    <p className="container my-6">Starting Medicare before 65? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/washington/medicare-under-65/">Washington Medicare under 65 guide</a> for disability enrollment and coverage comparisons.</p>
    <StateHubBacklink slug="washington" name="Washington" />
    </SiteLayout>
  );
}
