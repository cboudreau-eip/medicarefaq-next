import StateHubBacklink from "@/components/StateHubBacklink";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import OhioPageContent from "./PageContent";

export const metadata: Metadata = {
  title: "Best Medicare Supplement Plans in Ohio 2026 | MedicareFAQ",
  description:
    "Compare the best Medicare Supplement (Medigap) plans in Ohio for 2026. See top carrier ratings, Plan G premiums from $106/mo, Ohio enrollment rules, and find the right coverage for your needs.",
  alternates: {
    canonical: "https://www.medicarefaq.com/medicare-supplement-plans/ohio/",
  },
  openGraph: {
    title: "Best Medicare Supplement Plans in Ohio 2026 | MedicareFAQ",
    description:
      "Compare the best Medicare Supplement (Medigap) plans in Ohio for 2026. See top carrier ratings, Plan G premiums from $106/mo, Ohio enrollment rules, and find the right coverage for your needs.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/ohio/",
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
    headline: "Best Medicare Supplement Plans in Ohio 2026 | MedicareFAQ",
    description: "Compare the best Medicare Supplement (Medigap) plans in Ohio for 2026. See top carrier ratings, Plan G premiums from $106/mo, Ohio enrollment rules, and find the right coverage for your needs.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/ohio/",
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
      { "@type": "ListItem", position: 3, name: "Ohio" },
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
      <OhioPageContent />
    <p className="container my-6">Medigap does not include prescription drug coverage. Compare <a className="text-[#0066cc] underline" href="/medicare-part-d/ohio/">Ohio Part D plans and carriers</a> separately using your prescriptions and pharmacies.</p>
    <p className="container my-6">Need assistance with premiums or medical bills? Read <a className="text-[#0066cc] underline" href="/medicare-by-state/ohio/help-paying-medicare-costs/">help paying Medicare costs in Ohio</a> for state programs and application steps.</p>
    <p className="container my-6">Starting Medicare before 65? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/ohio/medicare-under-65/">Ohio Medicare under 65 guide</a> for disability enrollment and coverage comparisons.</p>
    <p className="container my-6">Considering a replacement policy? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/ohio/changing-medicare-coverage/">Ohio Medicare coverage switching guide</a> before changing coverage.</p>
    <p className="container my-6">Considering another coverage option? <a className="text-[#0066cc] underline" href="/medicare-part-c/medicare-advantage-plans/ohio/">Compare Ohio Medicare Advantage plans by county</a>.</p>
    <StateHubBacklink slug="ohio" name="Ohio" />
    </SiteLayout>
  );
}
