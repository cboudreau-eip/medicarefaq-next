import { faqs } from "./cost-faqs";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import PageContent from "./PageContent";

export const metadata: Metadata = {
  title: "How Much Does Medicare Cost in 2027? Premiums, Deductibles & Total Costs",
  description: "Medicare costs in 2027: Part B premium is $209.40/month, Part A hospital deductible is $1,776, and the limit for covered Part D drugs is $2,400.",
  openGraph: {
    title: "How Much Does Medicare Cost in 2027? Premiums, Deductibles & Total Costs",
    description: "Medicare costs in 2027: Part B premium is $209.40/month, Part A hospital deductible is $1,776, and the limit for covered Part D drugs is $2,400.",
    url: "https://www.medicarefaq.com/new-to-medicare/costs/",
    type: "website",
  },
  alternates: {
    canonical: "https://www.medicarefaq.com/new-to-medicare/costs/",
  },
};

export default function Page() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How Much Does Medicare Cost in 2027? Premiums, Deductibles & Total Costs",
    description: "Medicare costs in 2027: Part B premium is $209.40/month, Part A hospital deductible is $1,776, and the limit for covered Part D drugs is $2,400.",
    url: "https://www.medicarefaq.com/new-to-medicare/costs/",
    dateModified: "2026-12-16",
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
      { "@type": "ListItem", position: 2, name: "New to Medicare", item: "https://www.medicarefaq.com/new-to-medicare/" },
      { "@type": "ListItem", position: 3, name: "Medicare Costs" },
    ],
  };


  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
    })),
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PageContent />
    </SiteLayout>
  );
}
