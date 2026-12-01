import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import IllinoisPlanGContent from "./PageContent";

export const metadata: Metadata = {
  title: "Medicare Supplement Plan G in Illinois: Coverage and Costs",
  description:
    "Compare Plan G benefits, policy costs and Illinois Medigap enrollment protections. Learn what to check when requesting carrier quotes.",
  alternates: {
    canonical: "https://www.medicarefaq.com/medicare-supplement-plans/illinois/plan-g/",
  },
  openGraph: {
    title: "Medicare Supplement Plan G in Illinois: Coverage and Costs",
    description: "Compare Plan G benefits, policy costs and Illinois Medigap enrollment protections. Learn what to check when requesting carrier quotes.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/illinois/plan-g/",
    type: "article",
  },
};

export default function Page() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Medicare Supplement Plan G in Illinois: Coverage and Costs",
    description: "Compare Plan G benefits, policy costs and Illinois Medigap enrollment protections. Learn what to check when requesting carrier quotes.",
    url: "https://www.medicarefaq.com/medicare-supplement-plans/illinois/plan-g/",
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
      { "@type": "ListItem", position: 4, name: "Plan G" },
    ],
  };

  const faqSchema = {"@context":"https://schema.org","@type":"FAQPage",mainEntity:[{"@type":"Question","name":"What is the cheapest Plan G in Illinois?","acceptedAnswer":{"@type":"Answer","text":"There is no statewide lowest price established by this guide. Request current quotes using the same age, ZIP code, tobacco status, policy version, discounts and effective date. Confirm eligibility before comparing prices."}},{"@type":"Question","name":"What costs remain with Plan G?","acceptedAnswer":{"@type":"Answer","text":"Standard Plan G does not cover the Part B deductible, premiums or services outside its benefits. Foreign-travel emergency coverage has separate limits. High-deductible Plan G works differently."}},{"@type":"Question","name":"Can I switch from Plan N to Plan G in Illinois?","acceptedAnswer":{"@type":"Answer","text":"The Illinois birthday rule does not protect a move from Plan N to the richer benefits of Plan G. You can apply, but underwriting may apply unless a separate open-enrollment or guaranteed-issue protection covers your situation."}},{"@type":"Question","name":"Do all Plan G policies cover the same things?","acceptedAnswer":{"@type":"Answer","text":"The core benefits of standard Plan G are standardized. Compare the same policy version: Medicare Select restrictions, optional extras, prices and discounts can differ. High-deductible Plan G is a different version of Plan G."}},{"@type":"Question","name":"What is the Part B deductible for 2026 and 2027?","acceptedAnswer":{"@type":"Answer","text":"The national Part B deductible is $283 in 2026 and $292 in 2027. Neither Plan G nor Plan N pays it. Premiums and other expenses can still apply."}},{"@type":"Question","name":"Does Plan G include Part D prescription coverage?","acceptedAnswer":{"@type":"Answer","text":"No. A new Plan G policy does not include Part D. Compare a separate drug plan if needed. Medigap supplements Original Medicare and does not pay Medicare Advantage cost sharing."}},{"@type":"Question","name":"Can I use Plan G outside Illinois?","acceptedAnswer":{"@type":"Answer","text":"Standard Medigap generally follows Original Medicare provider access nationwide. Confirm that the provider accepts Medicare and will see you. Medicare Select policies can have network restrictions; Medicare coverage rules still apply."}},{"@type":"Question","name":"When can I buy Plan G in Illinois?","acceptedAnswer":{"@type":"Answer","text":"The federal six-month Medigap open enrollment period starts when you are both 65 or older and enrolled in Part B. Illinois also provides protections for qualifying disability-related enrollment before 65. Outside a protected window, underwriting may apply."}},{"@type":"Question","name":"Does Illinois have a birthday rule?","acceptedAnswer":{"@type":"Answer","text":"Illinois gives existing Medigap policyholders ages 65 through 75 a 45-day window beginning on their birthday to buy equal or lesser benefits from the same issuer or an affiliate authorized in Illinois, with protection against health-based denial or pricing discrimination. It does not permit an unrestricted carrier change or a benefit upgrade."}}]};

  return (
    <SiteLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <IllinoisPlanGContent />
    </SiteLayout>
  );
}
