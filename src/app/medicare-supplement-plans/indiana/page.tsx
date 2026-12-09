import StateHubBacklink from "@/components/StateHubBacklink";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import PageContent from "./PageContent";

export const metadata: Metadata = {
  title: "Best Medicare Supplement Plans in Indiana 2026 | MedicareFAQ",
  description:
    "Compare the best Medicare Supplement plans in Indiana for 2026. See Plan G rates from $93/mo in Indianapolis, top carrier rankings, and Indiana Medigap rules. Independent, unbiased reviews.",
  alternates: {
    canonical: "https://www.medicarefaq.com/medicare-supplement-plans/indiana/",
  },
  openGraph: {
    title: "Best Medicare Supplement Plans in Indiana 2026 | MedicareFAQ",
    description:
      "Compare the best Medicare Supplement plans in Indiana for 2026. See Plan G rates from $93/mo in Indianapolis, top carrier rankings, and Indiana Medigap rules.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/indiana/",
    type: "article",
  },
};

export default function IndianaPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Medicare Supplement Plans in Indiana 2026 | MedicareFAQ",
    description: "Compare the best Medicare Supplement plans in Indiana for 2026. See Plan G rates from $93/mo in Indianapolis, top carrier rankings, and Indiana Medigap rules. Independent, unbiased reviews.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/indiana/",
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
      { "@type": "ListItem", position: 3, name: "Indiana" },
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
    <p className="container my-6">Considering a replacement policy? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/indiana/changing-medicare-coverage/">Indiana Medicare coverage switching guide</a> before changing coverage.</p>
    <p className="container my-6">Medigap does not include prescription drug coverage. Compare <a className="text-[#0066cc] underline" href="/medicare-part-d/indiana/">Indiana Part D plans and carriers</a> separately using your prescriptions and pharmacies.</p>
    <p className="container my-6">Need assistance with premiums or medical bills? Read <a className="text-[#0066cc] underline" href="/medicare-by-state/indiana/help-paying-medicare-costs/">help paying Medicare costs in Indiana</a> for state programs and application steps.</p>
    <p className="container my-6">Starting Medicare before 65? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/indiana/medicare-under-65/">Indiana Medicare under 65 guide</a> for disability enrollment and coverage comparisons.</p>
    <StateHubBacklink slug="indiana" name="Indiana" />
    </SiteLayout>
  );
}
