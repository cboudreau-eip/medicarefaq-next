import FAQS from "@/data/illinois-plan-n-faqs.json";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import IllinoisPlanNContent from "./PageContent";

export const metadata: Metadata = {
  title: "Medicare Supplement Plan N in Illinois: Coverage and Costs",
  description:
    "Compare Plan N benefits, policy costs and Illinois Medigap enrollment protections. Learn what to check when requesting carrier quotes.",
  alternates: {
    canonical: "https://www.medicarefaq.com/medicare-supplement-plans/illinois/plan-n/",
  },
  openGraph: {
    title: "Medicare Supplement Plan N in Illinois: Coverage and Costs",
    description: "Compare Plan N benefits, policy costs and Illinois Medigap enrollment protections. Learn what to check when requesting carrier quotes.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/illinois/plan-n/",
    type: "article",
  },
};

export default function Page() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Medicare Supplement Plan N in Illinois: Coverage and Costs",
    description: "Compare Plan N benefits, policy costs and Illinois Medigap enrollment protections. Learn what to check when requesting carrier quotes.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/illinois/plan-n/",
    dateModified: "2026-12-01",
    author: { "@type": "Organization", name: "MedicareFAQ" },
    publisher: { "@type": "Organization", name: "MedicareFAQ", logo: { "@type": "ImageObject", url: "https://www.medicarefaq.com/images/medicarefaq-logo.png" } },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.medicarefaq.com/" },
      { "@type": "ListItem", position: 2, name: "Medicare Supplements", item: "https://www.medicarefaq.com/medicare-supplement-plans/" },
      { "@type": "ListItem", position: 3, name: "Illinois", item: "https://www.medicarefaq.com/medicare-supplement-plans/illinois/" },
      { "@type": "ListItem", position: 4, name: "Plan N" },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: FAQS.map(faq => ({ "@type": "Question", name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a } })),
  };
  return (
    <SiteLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <IllinoisPlanNContent />
    </SiteLayout>
  );
}
