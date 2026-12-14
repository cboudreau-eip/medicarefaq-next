import StateHubBacklink from "@/components/StateHubBacklink";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import TexasPageContent from "./PageContent";

export const metadata: Metadata = {
  title: "Best Medicare Supplement Plans in Texas 2026 | MedicareFAQ",
  description:
    "Compare the best Medicare Supplement (Medigap) plans in Texas for 2026. See carrier ratings, Plan G and Plan N premiums from top carriers, and find the right coverage for Texas seniors.",
  alternates: {
    canonical: "https://www.medicarefaq.com/medicare-supplement-plans/texas/",
  },
  openGraph: {
    title: "Best Medicare Supplement Plans in Texas 2026 | MedicareFAQ",
    description:
      "Compare the best Medicare Supplement (Medigap) plans in Texas for 2026. See carrier ratings, Plan G and Plan N premiums from top carriers, and find the right coverage for Texas seniors.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/texas/",
    type: "article",
    images: [
      {
        url: "/images/medicarefaq-cover.jpg",
      },
    ],
  },
};

export default function Page() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Medicare Supplement Plans in Texas 2026 | MedicareFAQ",
    description: "Compare the best Medicare Supplement (Medigap) plans in Texas for 2026. See carrier ratings, Plan G and Plan N premiums from top carriers, and find the right coverage for Texas seniors.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/texas/",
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
      { "@type": "ListItem", position: 3, name: "Texas" },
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
      <TexasPageContent />
    <div className="container py-4"><p>Comparing coverage before age 65? <a className="text-blue-700 underline" href="/medicare-by-state/texas/medicare-under-65/">Medicare Under 65 in Texas: Eligibility and Coverage</a>.</p></div>
    <p className="container my-6">Medigap does not include prescription drug coverage. Compare <a className="text-[#0066cc] underline" href="/medicare-part-d/texas/">Texas Part D plans and carriers</a> separately using your prescriptions and pharmacies.</p>
    <p className="container my-6">Need assistance with premiums or medical bills? Read <a className="text-[#0066cc] underline" href="/medicare-by-state/texas/help-paying-medicare-costs/">help paying Medicare costs in Texas</a> for state programs and application steps.</p>
    <p className="container my-6">Considering a replacement policy? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/texas/changing-medicare-coverage/">Texas Medicare coverage switching guide</a> before changing coverage.</p>
    <p className="container my-6">Considering another coverage option? <a className="text-[#0066cc] underline" href="/medicare-part-c/medicare-advantage-plans/texas/">Compare Texas Medicare Advantage plans by county</a>.</p>
    <StateHubBacklink slug="texas" name="Texas" />
    </SiteLayout>
  );
}
