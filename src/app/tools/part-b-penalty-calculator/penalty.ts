// 2027 standard Part B premium
export const STANDARD_PREMIUM = 209.40;

// Medicare rounds the total monthly premium to the nearest dime.
export function penaltyAtRate(percent: number) {
  const baseCents = Math.round(STANDARD_PREMIUM * 100);
  const totalCents = Math.round(baseCents * (100 + percent) / 1000) * 10;
  return { total: totalCents / 100, addon: (totalCents - baseCents) / 100 };
}

export interface CalcResult {
  delayedMonths: number;
  fullPeriods: number;
  penaltyPercent: number;
  monthlyPenalty: number;
  totalMonthlyPremium: number;
  lifetimeCost10yr: number;
  lifetimeCost20yr: number;
  annualExtraCost: number;
}

export function calculatePenalty(
  iepEndMonth: number,
  iepEndYear: number,
  enrolledMonth: number,
  enrolledYear: number
): CalcResult | null {
  // Total months delayed (after the IEP through the sign-up month)
  const iepEndDate = new Date(iepEndYear, iepEndMonth - 1, 1);
  const enrolledDate = new Date(enrolledYear, enrolledMonth - 1, 1);

  if (enrolledYear < 2023 || enrolledDate <= iepEndDate) return null;

  const totalMonths =
    (enrolledYear - iepEndYear) * 12 + (enrolledMonth - iepEndMonth);

  // Full 12-month periods
  const fullPeriods = Math.floor(totalMonths / 12);

  if (fullPeriods === 0) {
    // Less than 12 months — no penalty
    return {
      delayedMonths: totalMonths,
      fullPeriods: 0,
      penaltyPercent: 0,
      monthlyPenalty: 0,
      totalMonthlyPremium: STANDARD_PREMIUM,
      lifetimeCost10yr: 0,
      lifetimeCost20yr: 0,
      annualExtraCost: 0,
    };
  }

  const penaltyPercent = fullPeriods * 10;
  const { total: totalMonthlyPremium, addon: monthlyPenalty } = penaltyAtRate(penaltyPercent);

  const annualExtraCost = Math.round(monthlyPenalty * 12 * 100) / 100;
  const lifetimeCost10yr = Math.round(monthlyPenalty * 12 * 10 * 100) / 100;
  const lifetimeCost20yr = Math.round(monthlyPenalty * 12 * 20 * 100) / 100;

  return {
    delayedMonths: totalMonths,
    fullPeriods,
    penaltyPercent,
    monthlyPenalty,
    totalMonthlyPremium,
    lifetimeCost10yr,
    lifetimeCost20yr,
    annualExtraCost,
  };
}
