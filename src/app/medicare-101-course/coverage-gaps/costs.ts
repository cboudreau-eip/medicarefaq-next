// CMS 2027 Medicare Parts A and B premiums and deductibles.
export const PART_A_DEDUCTIBLE = 1776;
export const PART_B_DEDUCTIBLE = 292;
export const DAILY_HOSPITAL = 444;
export const DAILY_RESERVE = 888;

export const PLAN_G_EXAMPLE_MONTHLY = 175; // illustrative premium
export const PLAN_N_EXAMPLE_MONTHLY = 130; // illustrative premium
export const PLAN_N_OFFICE_COPAY = 20; // up to $20 per office visit
export const ESTIMATED_OFFICE_VISITS_PER_YEAR = 6;

export function estimateAnnualCosts(medicalCosts: number, includeHospital: boolean) {
  const deductible = Math.min(medicalCosts, PART_B_DEDUCTIBLE);
  const partADeductible = includeHospital ? PART_A_DEDUCTIBLE : 0;

  // Part B: deductible + 20% of the rest
  const afterDeductible = Math.max(0, medicalCosts - PART_B_DEDUCTIBLE);
  const coinsurance20 = afterDeductible * 0.2;
  const originalMedicareOOP = deductible + coinsurance20 + partADeductible;

  // Standard Plan G leaves the Part B deductible to the enrollee.
  const planGPremiumAnnual = PLAN_G_EXAMPLE_MONTHLY * 12;
  const planGOOP = deductible + planGPremiumAnnual;

  // Illustrative office copays cannot exceed the coinsurance owed.
  const planNPremiumAnnual = PLAN_N_EXAMPLE_MONTHLY * 12;
  const visits = Math.min(ESTIMATED_OFFICE_VISITS_PER_YEAR, Math.ceil(afterDeductible / 500));
  const planNCopays = Math.min(coinsurance20, visits * PLAN_N_OFFICE_COPAY);
  const planNOOP = deductible + planNCopays + planNPremiumAnnual;

  return {
    deductible, coinsurance20, planNCopays,
    originalMedicare: Math.round(originalMedicareOOP),
    planG: Math.round(planGOOP),
    planN: Math.round(planNOOP),
    savings: Math.round(originalMedicareOOP - planGOOP),
    medicalCosts: Math.round(medicalCosts),
  };
}
