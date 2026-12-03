import { ILLINOIS_FAQS } from "@/lib/illinois-medigap-data";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import IllinoisPageContent from "./PageContent";

export const metadata: Metadata = {
  title: "Medicare Supplement Plans in Illinois: Coverage and Costs",
  description:
    "Compare Illinois Medigap benefits, carrier policy documents, costs and enrollment protections. Explore Plan G, Plan N and the Illinois birthday rule.",
  alternates: {
    canonical: "https://www.medicarefaq.com/medicare-supplement-plans/illinois/",
  },
  openGraph: {
    title: "Medicare Supplement Plans in Illinois: Coverage and Costs",
    description:
      "Compare Illinois Medigap benefits, carrier policy documents, costs and enrollment protections. Explore Plan G, Plan N and the Illinois birthday rule.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/illinois/",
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
    headline: "Medicare Supplement Plans in Illinois: Coverage and Costs",
    description: "Compare Illinois Medigap benefits, carrier policy documents, costs and enrollment protections. Explore Plan G, Plan N and the Illinois birthday rule.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/illinois/",
    dateModified: "2026-12-01",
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
      { "@type": "ListItem", position: 3, name: "Illinois" },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: ILLINOIS_FAQS.map(faq => ({ "@type": "Question", name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
  };
  return (
    <SiteLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
            <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <IllinoisPageContent />
    </SiteLayout>
  );
}
