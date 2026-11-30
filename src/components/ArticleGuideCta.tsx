"use client";
import inventory from "../../docs/guide-cta-pages.json";
import GuideCta from "./GuideCta";

// Existing rollout overrides plus pages registered atomically by CMS publishing.
export const ARTICLE_GUIDE_CTAS:Record<string,{variant:"part-d"|"advantage"|"medigap"|"medicare";description:string}>={
  "/faqs/does-medicare-cover-pulmonary-rehabilitation/":{variant:"medicare",description:"Reviewing coverage for respiratory care? Enter your ZIP code to explore Medicare plan options and compare provider access and costs in your area."},
  "/faqs/does-medicare-cover-palliative-care/":{variant:"medicare",description:"Reviewing coverage for ongoing care? Enter your ZIP code to explore Medicare plan options and compare provider access, prescription benefits, and costs."},
  "/faqs/does-medicare-cover-insulin-pumps/":{variant:"medicare",description:"Reviewing your coverage for diabetes care? Enter your ZIP code to explore Medicare plan options and compare equipment, prescription, and provider benefits."},
  "/faqs/does-medicare-cover-cardiac-rehabilitation/":{variant:"medicare",description:"Reviewing your coverage for cardiac care? Enter your ZIP code to explore Medicare plan options and compare costs and provider access in your area."},
  "/faqs/does-medicare-cover-concierge-medicine/":{variant:"medicare",description:"Review your Medicare coverage and provider access. Enter your ZIP code to explore plan options. This form compares coverage; it does not enroll you in a concierge practice."},
  "/faqs/missed-medicare-part-b-premium-payment/":{variant:"medicare",description:"Once your Part B billing issue is addressed, you can review Medicare plan options in your area. This form does not accept premium payments or reinstate Part B coverage."},
  "/faqs/does-medicare-cover-walkers/":{variant:"medicare",description:"Reviewing coverage for your mobility needs? Enter your ZIP code to explore Medicare plan options. This form compares coverage; it does not order equipment or determine walker eligibility."},
  "/faqs/does-medicare-cover-clinical-trials/":{variant:"medicare",description:"Review your Medicare coverage and costs. Enter your ZIP code to explore plan options. This form compares coverage; it does not enroll you in a clinical trial or approve treatment."},
  "/faqs/does-medicare-cover-cochlear-implants/":{variant:"medicare",description:"Reviewing your Medicare coverage? Enter your ZIP code to explore plan options and compare provider access and costs. This form does not determine implant eligibility or schedule medical care."},
  "/faqs/does-medicare-cover-bone-density-tests/":{variant:"medicare",description:"Review your Medicare preventive-care benefits and other coverage needs. Enter your ZIP code to explore plan options. This form compares coverage; it does not schedule a bone density test."},
  "/faqs/does-medicare-cover-urgent-care/":{variant:"medicare",description:"Review your coverage for everyday and unexpected medical needs. Enter your ZIP code to explore Medicare plan options. This form compares plans; it does not arrange urgent care or provide medical advice."},
  "/faqs/does-medicare-cover-hospital-beds/":{variant:"medicare",description:"Reviewing Medicare coverage for care at home? Enter your ZIP code to explore plan options in your area. This form compares plans; it does not order a hospital bed or determine equipment eligibility."},
  "/faqs/medicare-for-snowbirds/":{variant:"medicare",description:"Splitting time between two states? Enter the ZIP code of your primary residence to explore Medicare coverage options. Ask about access to care at your seasonal home before choosing a plan."},
  "/faqs/does-medicare-cover-continuous-glucose-monitors/":{variant:"medicare",description:"Reviewing coverage for diabetes care? Enter your ZIP code to explore Medicare plan options in your area. This form compares plans; it does not order a CGM or determine device eligibility."},
  "/faqs/medicare-grocery-allowance/":{variant:"advantage",description:"Comparing Medicare Advantage options? Enter your ZIP code to explore plans in your area. Benefits and eligibility vary by plan."},
  "/faqs/switch-medicare-advantage-to-medicare-supplement/":{variant:"medigap",description:"Considering a switch to Medicare Supplement coverage? Enter your ZIP code to explore your options. Enrollment and eligibility requirements apply."},
  "/blog/90-essential-facts-about-the-90-medicare-part-b-rebate/":{variant:"medicare",description:"Reviewing your Medicare coverage options? Enter your ZIP code to explore plans in your area. This form is for plan comparisons, not rebate applications."},
  "/faqs/irmaa/":{variant:"medicare",description:"Reviewing your Medicare costs and coverage? Enter your ZIP code to explore plan options in your area. This form is not an IRMAA appeal."},
  "/faqs/how-old-to-get-medicare/":{variant:"medicare",description:"Getting ready for Medicare? Enter your ZIP code to explore coverage options in your area."},
  "/medicare-supplement-plans/plan-g/":{"variant":"medigap","description":"Comparing Medicare Supplement coverage? Enter your ZIP code to explore options in your area."},
  "/faqs/hsa-and-medicare/":{"variant":"medicare","description":"Planning your transition to Medicare? Enter your ZIP code to explore coverage options in your area."},
  "/faqs/does-medicare-cover-zepbound/":{"variant":"medicare","description":"Reviewing your Medicare coverage options? Enter your ZIP code to explore plans in your area. Prescription coverage depends on the plan and applicable coverage rules."},
  "/blog/medicare-changes-2027/":{"variant":"medicare","description":"Reviewing your Medicare options for the coming year? Enter your ZIP code to explore available coverage in your area."},
  "/blog/medicare-for-all/":{"variant":"medicare","description":"Looking for Medicare coverage available today? Enter your ZIP code to explore current options in your area."},
  "/faqs/medicare-guaranteed-issue/":{"variant":"medigap","description":"Exploring Medicare Supplement coverage? Enter your ZIP code to compare options in your area. Enrollment and eligibility requirements apply."},
  "/medicare-supplement-plans/":{"variant":"medigap","description":"Comparing Medicare Supplement coverage? Enter your ZIP code to explore options in your area."},
  "/faqs/medicare-advantage-over-the-counter-cards/":{"variant":"advantage","description":"Comparing Medicare Advantage options? Enter your ZIP code to explore plans in your area. OTC benefits and eligibility vary by plan."},
  "/faqs/silver-sneakers-program/":{"variant":"medicare","description":"Exploring Medicare coverage options? Enter your ZIP code to compare plans in your area. Fitness benefits vary by plan."},
  "/faqs/is-medicare-mandatory/":{"variant":"medicare","description":"Planning your Medicare coverage? Enter your ZIP code to explore options in your area."},
  "/blog/medicare-part-b-annual-deductible-explained-what-youll-pay/":{"variant":"medicare","description":"Reviewing your Medicare costs and coverage? Enter your ZIP code to explore plan options in your area."},
  "/faqs/qualified-medicare-beneficiary-program/":{"variant":"medicare","description":"Exploring Medicare coverage options? Enter your ZIP code to compare plans in your area. This form is for plan comparisons, not a QMB application."},
  "/medicare-supplement-plans/high-deductible-plan-g/":{"variant":"medigap","description":"Comparing Medicare Supplement coverage? Enter your ZIP code to explore options in your area."},
  "/faqs/medicare-part-b-give-back-plan/":{"variant":"advantage","description":"Comparing Medicare Advantage options? Enter your ZIP code to explore plans in your area. Give-back benefits and availability vary by plan."},
  "/faqs/medical-rides/":{"variant":"medicare","description":"Exploring Medicare coverage options? Enter your ZIP code to compare plans in your area. Transportation benefits vary by plan; this form does not book a ride."},
  "/faqs/top-5-medicare-prescription-drug-plans/":{"variant":"part-d","description":"Comparing prescription drug coverage? Enter your ZIP code to explore Part D plans in your area."},
  "/faqs/medicare-and-employer-coverage/":{"variant":"medicare","description":"Planning your transition from employer coverage? Enter your ZIP code to explore Medicare options in your area."},
  "/faqs/when-is-medicare-primary/":{"variant":"medicare","description":"Reviewing your Medicare coverage options? Enter your ZIP code to explore plans in your area."},
  "/blog/medicare-part-d-subsidy-ending-2027/":{"variant":"part-d","description":"Reviewing your prescription drug coverage? Enter your ZIP code to explore available Part D plans in your area."},
  "/blog/best-medicare-plan-comparison-tools/":{"variant":"medicare","description":"Ready to compare Medicare coverage? Enter your ZIP code to explore options in your area."},
  "/faqs/can-my-employer-pay-my-medicare-premiums/":{"variant":"medicare","description":"Reviewing your Medicare coverage options? Enter your ZIP code to explore plans in your area. This form does not arrange employer premium reimbursement."},
  "/faqs/medicare-supplement-open-enrollment/":{"variant":"medigap","description":"Exploring Medicare Supplement coverage? Enter your ZIP code to compare options in your area. Enrollment and eligibility requirements apply."},
  "/faqs/can-i-cancel-medicare-advantage-plan/":{"variant":"medicare","description":"Considering a change to your Medicare coverage? Enter your ZIP code to explore options in your area. This form does not cancel your current plan."},
  "/blog/medicare-and-hsa-rules-what-happens-when-you-turn-65/":{"variant":"medicare","description":"Planning your transition to Medicare? Enter your ZIP code to explore coverage options in your area."},
  "/faqs/medicare-supplement-plans-and-pre-existing-conditions/":{"variant":"medigap","description":"Exploring Medicare Supplement coverage? Enter your ZIP code to compare options in your area. Enrollment and eligibility requirements apply."},
  "/faqs/medicare-enrollment-checklist/":{"variant":"medicare","description":"Getting ready for Medicare? Enter your ZIP code to explore coverage options in your area."},
  "/blog/best-medicare-supplement-plan-g-companies/":{"variant":"medigap","description":"Comparing Medicare Supplement companies? Enter your ZIP code to explore coverage options in your area."},
  "/medicare-supplement-plans/plan-f/":{"variant":"medigap","description":"Comparing Medicare Supplement coverage? Enter your ZIP code to explore options in your area. Plan F eligibility requirements apply."},
  "/faqs/medicare-part-d-part-b-vaccines/":{"variant":"part-d","description":"Reviewing your prescription drug coverage? Enter your ZIP code to explore Part D plans in your area."},
  "/faqs/average-cost-of-medicare-advantage/":{"variant":"advantage","description":"Comparing Medicare Advantage costs and coverage? Enter your ZIP code to explore plans in your area."},
  "/faqs/medicare-and-prescription-drugs-whats-covered-and-whats-not/":{"variant":"part-d","description":"Comparing prescription drug coverage? Enter your ZIP code to explore Part D plans in your area."},
  "/blog/7-medicare-scams-targeting-seniors/":{"variant":"medicare","description":"Exploring Medicare coverage options? Enter your ZIP code to compare plans in your area. This form is for plan comparisons, not reporting suspected fraud."},
  "/faqs/medicare-and-retiree-insurance/":{"variant":"medicare","description":"Reviewing your Medicare and retiree coverage options? Enter your ZIP code to explore Medicare plans in your area."},
};
export default function ArticleGuideCta({path}:{path:string}){
  const automatic = inventory.automatic as Record<string, {variant:"part-d"|"advantage"|"medigap"|"medicare";description:string}>;
  const config=ARTICLE_GUIDE_CTAS[path] ?? automatic[path];
  return config?<div className="not-prose my-8"><GuideCta {...config}/></div>:null;
}
