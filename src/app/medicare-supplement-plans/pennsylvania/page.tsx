import StateHubBacklink from "@/components/StateHubBacklink";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import PennsylvaniaPageContent from "./PageContent";

export const metadata: Metadata = {
  title: "Best Medicare Supplement Plans in Pennsylvania 2026 | MedicareFAQ",
  description:
    "Compare the best Medicare Supplement (Medigap) plans in Pennsylvania for 2026. See top carrier ratings, Plan G and Plan N premiums, Pennsylvania enrollment rules, and find the right coverage for your needs.",
  alternates: {
    canonical: "https://www.medicarefaq.com/medicare-supplement-plans/pennsylvania/",
  },
  openGraph: {
    title: "Best Medicare Supplement Plans in Pennsylvania 2026 | MedicareFAQ",
    description:
      "Compare the best Medicare Supplement (Medigap) plans in Pennsylvania for 2026. See top carrier ratings, Plan G and Plan N premiums, Pennsylvania enrollment rules, and find the right coverage for your needs.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/pennsylvania/",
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
    headline: "Best Medicare Supplement Plans in Pennsylvania 2026 | MedicareFAQ",
    description: "Compare the best Medicare Supplement (Medigap) plans in Pennsylvania for 2026. See top carrier ratings, Plan G and Plan N premiums, Pennsylvania enrollment rules, and find the right coverage for your needs.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/pennsylvania/",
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
      { "@type": "ListItem", position: 3, name: "Pennsylvania" },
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
      <PennsylvaniaPageContent />
    <div className="container py-4"><p>Need help with premiums or prescriptions? <a className="text-blue-700 underline" href="/medicare-by-state/pennsylvania/help-paying-medicare-costs/">Help Paying Medicare Costs in Pennsylvania</a>.</p></div>
    <p className="container my-6">Medigap does not include prescription drug coverage. Compare <a className="text-[#0066cc] underline" href="/medicare-part-d/pennsylvania/">Pennsylvania Part D plans and carriers</a> separately using your prescriptions and pharmacies.</p>
    <p className="container my-6">Starting Medicare before 65? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/pennsylvania/medicare-under-65/">Pennsylvania Medicare under 65 guide</a> for disability enrollment and coverage comparisons.</p>
    <p className="container my-6">Considering a replacement policy? Read our <a className="text-[#0066cc] underline" href="/medicare-by-state/pennsylvania/changing-medicare-coverage/">Pennsylvania Medicare coverage switching guide</a> before changing coverage.</p>
    <StateHubBacklink slug="pennsylvania" name="Pennsylvania" />
    </SiteLayout>
  );
}
