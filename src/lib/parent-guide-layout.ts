// Display settings for the family guide. A publish date is not a review date.
export const parentGuide = {
  slug: "help-parents-choose-medicare-plan",
  keyTakeawaysBeforeSectionId: "first-conversation",
  upperCta: {
    variant: "medicare",
    headline: "Help Your Parent Explore Medicare Options",
    description: "Enter your parent’s home ZIP code, even if you live in another state. Check local plans together before deciding.",
    buttonLabel: "Compare Medicare Plans",
  },
  // The site owner approved the copy. The named reviewer's sign-off is separate.
  publicationReview: "2026-12-22",
  reviewedOn: null as string | null,
  authorProfile: "/about-us/david-haass/",
  reviewerProfile: "/meet-the-editorial-team/",
  authorRole: "CTO & Co-Founder",
  reviewerRole: "Compliance & Editorial Manager",
} as const;
