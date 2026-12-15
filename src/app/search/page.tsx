import type { Metadata } from "next";
import { Suspense } from "react";
import SiteLayout from "@/components/SiteLayout";
import { searchIndex } from "@/lib/search-index";
import SearchResults from "./PageContent";

// Render search content in the initial response so CTA tags are present
// when the shared tracker records the page visit.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Search Medicare Topics",
  description: "Search MedicareFAQ for answers to your Medicare questions. Find articles, guides, and FAQs on Medicare plans, enrollment, costs, and more.",
  alternates: { canonical: "https://www.medicarefaq.com/search/" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Search Medicare Topics",
    description: "Search MedicareFAQ for answers to your Medicare questions. Find articles, guides, and FAQs on Medicare plans, enrollment, costs, and more.",
    url: "https://www.medicarefaq.com/search/",
    type: "website",
    images: [{ url: "https://www.medicarefaq.com/images/medicarefaq-cover.jpg" }],
  },
};

export default function Page() {
  return (
    <SiteLayout>
      <Suspense fallback={<div className="container py-20 text-center text-gray-500">Loading search...</div>}>
        <SearchResults index={searchIndex} />
      </Suspense>
    </SiteLayout>
  );
}
