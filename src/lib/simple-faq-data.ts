/**
 * Simple FAQ Articles - Index
 * Re-exports all batches of scraped FAQ articles.
 * Total: 215 articles across 9 batches.
 */

import type { SimpleFAQArticleData } from "@/lib/article-types";
import { enteralNutritionFAQ } from "./faq-enteral-nutrition";
import { allergyTestingFAQ } from "./faq-allergy-testing";
import { occupationalTherapyFAQ } from "./faq-occupational-therapy";
import { pulmonaryRehabilitationFAQ } from "./faq-pulmonary-rehabilitation";
import { palliativeCareFAQ } from "./faq-palliative-care";
import { insulinPumpsFAQ } from "./faq-insulin-pumps";
import { cardiacRehabilitationFAQ } from "./faq-cardiac-rehabilitation";
import { continuousGlucoseMonitorsFAQ } from "./faq-continuous-glucose-monitors";
import { medicareForSnowbirdsFAQ } from "./faq-medicare-for-snowbirds";
import { cochlearImplantsFAQ } from "./faq-cochlear-implants";
import { boneDensityTestsFAQ } from "./faq-bone-density-tests";
import { urgentCareFAQ } from "./faq-urgent-care";
import { hospitalBedsFAQ } from "./faq-hospital-beds";
import { walkersFAQ } from "./faq-walkers";
import { clinicalTrialsFAQ } from "./faq-clinical-trials";
import { conciergeMedicineFAQ } from "./faq-concierge-medicine";
import { missedPartBPremiumFAQ } from "./faq-missed-part-b-premium";

import { simpleFAQBatch1 } from "./simple-faq-data-batch1";
import { simpleFAQBatch2 } from "./simple-faq-data-batch2";
import { simpleFAQBatch3 } from "./simple-faq-data-batch3";
import { simpleFAQBatch4 } from "./simple-faq-data-batch4";
import { simpleFAQBatch5 } from "./simple-faq-data-batch5";
import { simpleFAQBatch6 } from "./simple-faq-data-batch6";
import { simpleFAQBatch7 } from "./simple-faq-data-batch7";
import { simpleFAQBatch8 } from "./simple-faq-data-batch8";
import { simpleFAQBatch9 } from "./simple-faq-data-batch9";
import { simpleFAQBatch10 } from "./simple-faq-data-batch10";
import { simpleFAQBatch11 } from "./simple-faq-data-batch11";

export const simpleFAQArticles: SimpleFAQArticleData[] = [
  enteralNutritionFAQ,
  allergyTestingFAQ,
  occupationalTherapyFAQ,
  pulmonaryRehabilitationFAQ,
  palliativeCareFAQ,
  insulinPumpsFAQ,
  cardiacRehabilitationFAQ,
  continuousGlucoseMonitorsFAQ,
  medicareForSnowbirdsFAQ,
  hospitalBedsFAQ,
  urgentCareFAQ,
  cochlearImplantsFAQ,
  boneDensityTestsFAQ,
  walkersFAQ,
  clinicalTrialsFAQ,
  conciergeMedicineFAQ,
  missedPartBPremiumFAQ,
  ...simpleFAQBatch1,
  ...simpleFAQBatch2,
  ...simpleFAQBatch3,
  ...simpleFAQBatch4,
  ...simpleFAQBatch5,
  ...simpleFAQBatch6,
  ...simpleFAQBatch7,
  ...simpleFAQBatch8,
  ...simpleFAQBatch9,
  ...simpleFAQBatch10,
  ...simpleFAQBatch11,
];
