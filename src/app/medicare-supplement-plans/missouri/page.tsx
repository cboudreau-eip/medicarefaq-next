import StateHubBacklink from "@/components/StateHubBacklink";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import PageContent from "./PageContent";

export const metadata: Metadata = {
  title: "Best Medicare Supplement Plans in Missouri 2026 | MedicareFAQ",
  description:
    "Compare the best Medicare Supplement plans in Missouri for 2026. Missouri's Anniversary Rule lets you switch carriers annually without underwriting. See top-rated carriers, Plan G rates from $108/mo, and expert guidance.",
  alternates: {
    canonical: "https://www.medicarefaq.com/medicare-supplement-plans/missouri/",
  },
  openGraph: {
    title: "Best Medicare Supplement Plans in Missouri 2026",
    description:
      "Missouri's Anniversary Rule lets you switch Medigap carriers every year without medical underwriting. Compare top carriers, Plan G rates from $108/mo, and find the best plan for your needs.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/missouri/",
    type: "article",
    images: [
      {
        url: "https://www.medicarefaq.com/images/medicarefaq-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Best Medicare Supplement Plans in Missouri 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Medicare Supplement Plans in Missouri 2026",
    description:
      "Missouri's Anniversary Rule lets you switch Medigap carriers every year without underwriting. Plan G from $108/mo. Compare top carriers now.",
  },
};

export default function MissouriMedicareSupplementPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Medicare Supplement Plans in Missouri 2026 | MedicareFAQ",
    description: "Compare the best Medicare Supplement plans in Missouri for 2026. Missouri's Anniversary Rule lets you switch carriers annually without underwriting. See top-rated carriers, Plan G rates from $108/mo, and expert guidance.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/missouri/",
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
      { "@type": "ListItem", position: 3, name: "Missouri" },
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
    <p className="container my-6">Considering a replacement policy? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/missouri/changing-medicare-coverage/">Missouri Medicare coverage switching guide</a> before changing coverage.</p>
    <p className="container my-6">Medigap does not include prescription drug coverage. Compare <a className="text-[#0066cc] underline" href="/medicare-part-d/missouri/">Missouri Part D plans and carriers</a> separately using your prescriptions and pharmacies.</p>
    <p className="container my-6">Need assistance with premiums or medical bills? Read <a className="text-[#0066cc] underline" href="/medicare-by-state/missouri/help-paying-medicare-costs/">help paying Medicare costs in Missouri</a> for state programs and application steps.</p>
    <p className="container my-6">Starting Medicare before 65? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/missouri/medicare-under-65/">Missouri Medicare under 65 guide</a> for disability enrollment and coverage comparisons.</p>
    <StateHubBacklink slug="missouri" name="Missouri" />
    </SiteLayout>
  );
}
