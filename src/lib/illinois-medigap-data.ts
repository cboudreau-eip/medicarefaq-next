// Existing quote-request identities; not a verified inventory or carrier ranking.
export interface IllinoisCarrier { id:string; name:string; displayName:string; }
export const ILLINOIS_CARRIERS: IllinoisCarrier[] = [
  {
    "id": "state-farm",
    "name": "State Farm",
    "displayName": "State Farm"
  },
  {
    "id": "aarp-unitedhealthcare",
    "name": "AARP/UnitedHealthcare",
    "displayName": "AARP/UnitedHealthcare"
  },
  {
    "id": "healthspring-cigna",
    "name": "HealthSpring",
    "displayName": "HealthSpring"
  },
  {
    "id": "mutual-of-omaha",
    "name": "Mutual of Omaha",
    "displayName": "Mutual of Omaha"
  },
  {
    "id": "wellabe",
    "name": "Wellabe",
    "displayName": "Wellabe"
  }
];
export const ILLINOIS_STATS = {averagePlanGPremium:"Request a current quote",averagePlanNPremium:"Request a current quote",freeLookPeriod:"30 days"};
export const ILLINOIS_FAQS = [
  {
    "question": "Which Medicare Supplement plan should I compare in Illinois?",
    "answer": "Start with the benefits you need and the premium you can afford. Compare standard Plan G and Plan N, then obtain quotes for the same policy version. This guide does not name a statewide best carrier."
  },
  {
    "question": "How much does Medigap cost in Illinois?",
    "answer": "Request a current quote for your age, ZIP code, policy version, tobacco status, discounts and effective date. Premiums can change over time; compare renewal pricing and service as well as the starting price."
  },
  {
    "question": "Does Illinois have a birthday rule?",
    "answer": "Yes. Existing Medigap policyholders ages 65 through 75 have a 45-day window starting on their birthday to buy equal or lesser benefits from the same issuer or an affiliate authorized in Illinois. It does not permit unrestricted carrier changes or upgrades."
  },
  {
    "question": "Can someone under 65 buy Medigap in Illinois?",
    "answer": "Illinois law protects qualifying applicants eligible for Medicare because of disability during the six months after first enrolling in Part B, with additional provisions for retroactive eligibility and certain losses of coverage. Ask SHIP to review your dates, eligibility and premium rules."
  },
  {
    "question": "What is the difference between Plan G and Plan N?",
    "answer": "Neither pays the Part B deductible. Standard Plan G covers Part B excess charges; Plan N does not. Plan N also has copays of up to $20 for some office visits and up to $50 for ER visits without inpatient admission. Premiums and noncovered care remain separate expenses."
  },
  {
    "question": "Can I switch from Medicare Advantage to Medigap?",
    "answer": "Medicare Advantage enrollment windows do not automatically create Medigap guaranteed-issue rights. Check Medigap eligibility and any underwriting before ending coverage. Medigap supplements Original Medicare, not Medicare Advantage."
  },
  {
    "question": "Where can I get free help?",
    "answer": "Illinois Senior Health Insurance Program (SHIP) provides free Medicare counseling for beneficiaries and caregivers at 1-800-252-8966 (711 TRS)."
  }
];
