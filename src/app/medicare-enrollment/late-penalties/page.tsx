import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import LatePenalties from "./PageContent";

export const metadata: Metadata = {
  title: "Medicare Late Enrollment Penalties: What They are & How to Avoid Them",
  description: "See 2027 Medicare late enrollment penalties for Parts A, B and D, how long they last and when job-based coverage may let you delay enrollment.",
  alternates: { canonical: "https://www.medicarefaq.com/medicare-enrollment/late-penalties/" },
  openGraph: {
    title: "Medicare Late Enrollment Penalties: What They are & How to Avoid Them",
    description: "See 2027 Medicare late enrollment penalties for Parts A, B and D, how long they last and when job-based coverage may let you delay enrollment.",
    url: "https://www.medicarefaq.com/medicare-enrollment/late-penalties/",
    type: "article",
    images: [{ url: "https://www.medicarefaq.com/images/medicarefaq-cover.jpg" }],
  },
};

export default function Page() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Medicare Late Enrollment Penalties: What They are & How to Avoid Them",
    description: "See 2027 Medicare late enrollment penalties for Parts A, B and D, how long they last and when job-based coverage may let you delay enrollment.",
    url: "https://www.medicarefaq.com/medicare-enrollment/late-penalties/",
    dateModified: "2026-12-17",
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
      { "@type": "ListItem", position: 2, name: "Medicare Enrollment", item: "https://www.medicarefaq.com/medicare-enrollment/" },
      { "@type": "ListItem", position: 3, name: "Late Enrollment Penalties" },
    ],
  };
  return (
    <SiteLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <LatePenalties />
    </SiteLayout>
  );
}
