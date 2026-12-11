import StateHubBacklink from "@/components/StateHubBacklink";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import PageContent from "./PageContent";

export const metadata: Metadata = {
  title: "Best Medicare Supplement Plans in Delaware 2026 | MedicareFAQ",
  description:
    "Compare the best Medicare Supplement plans in Delaware for 2026. Delaware adopted the birthday rule on January 1, 2026. Plan G starts at $161/mo. 40+ carriers analyzed.",
  alternates: {
    canonical: "https://www.medicarefaq.com/medicare-supplement-plans/delaware/",
  },
  openGraph: {
    title: "Best Medicare Supplement Plans in Delaware 2026 | MedicareFAQ",
    description:
      "Compare the best Medicare Supplement plans in Delaware for 2026. Delaware adopted the birthday rule on January 1, 2026. Plan G starts at $161/mo.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/delaware/",
    type: "website",
  },
};

export default function DelawarePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Medicare Supplement Plans in Delaware 2026 | MedicareFAQ",
    description: "Compare the best Medicare Supplement plans in Delaware for 2026. Delaware adopted the birthday rule on January 1, 2026. Plan G starts at $161/mo. 40+ carriers analyzed.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/delaware/",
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
      { "@type": "ListItem", position: 3, name: "Delaware" },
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
    <p className="container my-6">Medigap does not include prescription drug coverage. Compare <a className="text-[#0066cc] underline" href="/medicare-part-d/delaware/">Delaware Part D plans and carriers</a> separately using your prescriptions and pharmacies.</p>
    <p className="container my-6">Need assistance with premiums or medical bills? Read <a className="text-[#0066cc] underline" href="/medicare-by-state/delaware/help-paying-medicare-costs/">help paying Medicare costs in Delaware</a> for state programs and application steps.</p>
    <p className="container my-6">Starting Medicare before 65? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/delaware/medicare-under-65/">Delaware Medicare under 65 guide</a> for disability enrollment and coverage comparisons.</p>
    <p className="container my-6">Considering a replacement policy? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/delaware/changing-medicare-coverage/">Delaware Medicare coverage switching guide</a> before changing coverage.</p>
    <StateHubBacklink slug="delaware" name="Delaware" />
    </SiteLayout>
  );
}
