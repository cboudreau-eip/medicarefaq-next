import { BROKEN_LINK_REPAIRS } from "./src/lib/broken-link-repairs";
import { FAQ_CATEGORIES } from "./src/lib/faq-categories";
import { POSTHOG_API_HOST, POSTHOG_ASSETS_HOST } from "./src/lib/posthog/config";
import { generateSitemapDates } from "./scripts/generate-sitemap-dates.mjs";
import type { NextConfig } from "next";

generateSitemapDates();

const securityHeaders = [
  {
    // Prevent MIME-type sniffing — browsers must respect declared Content-Type
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    // Enforce HTTPS for 1 year, including subdomains
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
  {
    // Control referrer data sent to external sites
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    // Disable browser features the site does not use
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    // Content Security Policy — whitelist only the domains the site actually uses
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // Allow VWO to spawn blob: web workers (offloads campaign computation off the main thread)
      "worker-src 'self' blob:",
      // GTM, Google Analytics, Google Ads, PostHog, and VWO script loading
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://ssl.google-analytics.com https://tagmanager.google.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://pagead2.googlesyndication.com https://ade.googlesyndication.com https://adservice.google.com https://www.google.com https://bat.bing.com https://connect.facebook.net https://solutions.invocacdn.com https://*.invoca.net https://app.posthog.com https://us-assets.i.posthog.com https://*.posthog.com https://dev.visualwebsiteoptimizer.com https://*.visualwebsiteoptimizer.com https://*.vwo.com https://*.wingify.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://tagmanager.google.com https://*.vwo.com https://*.visualwebsiteoptimizer.com",
      "font-src 'self' https://fonts.gstatic.com",
      // Allow GTM, GA, and VWO images (pixel tracking)
      "img-src 'self' data: https: blob: https://www.googletagmanager.com https://www.google-analytics.com https://ssl.gstatic.com https://www.gstatic.com https://*.vwo.com https://*.visualwebsiteoptimizer.com https://*.vwo.io https://*.wingify.com",
      // Allow GTM iframe, YouTube embeds, Google Ads, VWO (surveys/editor/previews/heatmaps), and self (for heatmap admin iframe viewer)
      "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://www.googletagmanager.com https://bid.g.doubleclick.net https://googleads.g.doubleclick.net https://www.facebook.com https://*.vwo.com https://*.visualwebsiteoptimizer.com",
      // Allow GA/GTM beacons, Google Ads, PostHog, VWO, and demographics redirect domains
      "connect-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com https://www.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net https://ad.doubleclick.net https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://pagead2.googlesyndication.com https://ade.googlesyndication.com https://adservice.google.com https://www.google.com https://bat.bing.com https://www.facebook.com https://demographics.medicarecompared.com https://demographicsqa.medicarecompared.com https://solutions.invocacdn.com https://*.invoca.net https://app.posthog.com https://us.i.posthog.com https://us-assets.i.posthog.com https://*.posthog.com https://dev.visualwebsiteoptimizer.com https://*.visualwebsiteoptimizer.com https://*.vwo.com https://*.wingify.com",
      "media-src 'self' https:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self' https://demographics.medicarecompared.com https://demographicsqa.medicarecompared.com",
      // Allow framing by the site itself and by the CMS heatmap viewer (medicare-cms.vercel.app)
      "frame-ancestors 'self' https://medicare-cms.vercel.app",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  // PostHog reverse proxy (same as unified-lead-app): the browser sends events
  // to /ingest on this domain, so ad blockers that block *.posthog.com don't
  // drop them. Order matters: the catch-all must stay last.
  async rewrites() {
    return [
      { source: "/ingest/static/:path*", destination: `${POSTHOG_ASSETS_HOST}/static/:path*` },
      { source: "/ingest/flags", destination: `${POSTHOG_API_HOST}/flags` },
      { source: "/ingest/:path*", destination: `${POSTHOG_API_HOST}/:path*` },
    ];
  },
  async redirects() {
    return [
      { source: "/blog/medicare-costs-2027", destination: "/blog/medicare-part-d-costs/", permanent: true },
      { source: "/blog/2027-medicare-part-b-premium-estimate", destination: "/blog/medicare-part-b-premium-2027/", permanent: true },
      // Keep existing category-filter bookmarks working with the new directories.
      ...FAQ_CATEGORIES.map(({ label, slug }) => ({
        source: "/faqs",
        has: [{ type: "query" as const, key: "cat", value: label }],
        destination: `/faqs/categories/${slug}/`,
        permanent: true,
      })),
      ...Object.entries(BROKEN_LINK_REPAIRS)
        .filter((entry): entry is [string, string] => entry[1] !== null)
        .map(([source, destination]) => ({ source, destination, permanent: true })),
      {
        source: "/blog/medicare-plan-tool",
        destination: "/seniors-guide-to-medicare-gov/tools-and-resources/",
        permanent: true,
      },
      {
        source: "/blog/how-to-compare-medigap-quotes-a-step-by-step-guide",
        destination: "/medicare-supplement-plans/compare/",
        permanent: true,
      },
      {
        source: "/compare-rates",
        destination: "/medicare-supplement-plans/",
        permanent: true,
      },

      // ── Old /medicare-supplement-plans/medicare-supplement-plans/:slug → /medicare-supplement-plans/:slug ──
      {
        source: "/medicare-supplement-plans/medicare-supplement-plans/:slug",
        destination: "/medicare-supplement-plans/:slug/",
        permanent: true,
      },

      // ── Old /medicare-supplement-plans/medicare-supplement-carriers index ──
      {
        source: "/medicare-supplement-plans/medicare-supplement-carriers",
        destination: "/medicare-supplement-plans/medigap-by-carrier/",
        permanent: true,
      },

      // ── Old /medicare-supplement-plans/compare-medigap-plans ──
      {
        source: "/medicare-supplement-plans/compare-medigap-plans",
        destination: "/medicare-supplement-plans/compare/",
        permanent: true,
      },

      // ── Old carrier slugs ──
      {
        source: "/medicare-supplement-plans/medicare-supplement-carriers/aetna",
        destination: "/medicare-supplement-plans/medigap-by-carrier/aetna-medicare-supplement-plans/",
        permanent: true,
      },
      {
        source: "/medicare-supplement-plans/medicare-supplement-carriers/cigna",
        destination: "/medicare-supplement-plans/medigap-by-carrier/cigna-medigap-plans/",
        permanent: true,
      },
      {
        source: "/medicare-supplement-plans/medicare-supplement-carriers/humana",
        destination: "/medicare-supplement-plans/medigap-by-carrier/humana-medigap-plans/",
        permanent: true,
      },
      {
        source: "/medicare-supplement-plans/medicare-supplement-carriers/mutual-of-omaha",
        destination: "/medicare-supplement-plans/medigap-by-carrier/mutual-of-omaha-medigap-plans/",
        permanent: true,
      },
      {
        source: "/medicare-supplement-plans/medicare-supplement-carriers/unitedhealthcare",
        destination: "/medicare-supplement-plans/medigap-by-carrier/united-healthcare-medigap-plans/",
        permanent: true,
      },

      // ── FAQ slug redirects ──
      { source: "/faqs/medicare-questions", destination: "/faqs/turning-65-these-are-the-most-common-medicare-questions-answered/", permanent: true },
      { source: "/faqs/medicare-part-d-enrollment", destination: "/original-medicare/medicare-parts/medicare-part-d/medicare-part-d-enrollment-periods/", permanent: true },
      { source: "/faqs/does-medicare-cover-diabetic-supplies", destination: "/faqs/medicare-diabetes/", permanent: true },
      { source: "/faqs/does-medicare-cover-skilled-nursing", destination: "/faqs/medicare-coverage-for-skilled-nursing-facilities/", permanent: true },
      { source: "/faqs/medicare-supplement-plan-g", destination: "/medicare-supplement-plans/plan-g/", permanent: true },
      { source: "/faqs/plan-g", destination: "/medicare-supplement-plans/plan-g/", permanent: true },
      { source: "/faqs/what-does-medicare-part-a-cover", destination: "/original-medicare/medicare-parts/medicare-part-a/", permanent: true },
      { source: "/faqs/what-is-medicare-part-a", destination: "/original-medicare/medicare-parts/medicare-part-a/", permanent: true },
      { source: "/faqs/what-is-medicare-part-b", destination: "/original-medicare/medicare-parts/medicare-part-b/", permanent: true },
      { source: "/faqs/what-is-medicare-part-d", destination: "/original-medicare/medicare-parts/medicare-part-d/", permanent: true },
      { source: "/faqs/what-is-durable-medical-equipment-dme", destination: "/faqs/does-medicare-cover-durable-medical-equipment/", permanent: true },
      { source: "/faqs/what-is-the-medicare-part-b-deductible", destination: "/faqs/medicare-part-b-premiums/", permanent: true },
      { source: "/faqs/what-does-medically-necessary-mean-for-medicare", destination: "/faqs/what-does-medically-necessary-mean/", permanent: true },
      { source: "/faqs/medicare-advantage", destination: "/medicare-part-c/medicare-advantage-plans/", permanent: true },
      { source: "/faqs/medicare-advantage-plan-hmo", destination: "/medicare-part-c/medicare-advantage-plan-hmo/", permanent: true },
      { source: "/faqs/medicare-eligibility", destination: "/original-medicare/medicare-eligibility/", permanent: true },
      { source: "/faqs/medicare-part-d", destination: "/original-medicare/medicare-parts/medicare-part-d/", permanent: true },
      { source: "/faqs/observation-vs-inpatient-why-it-can-affect-your-medicare-bill", destination: "/blog/observation-vs-inpatient-why-it-can-affect-your-medicare-bill/", permanent: true },
      { source: "/faqs/medicare-and-vision-dental-and-hearing-what-are-your-options", destination: "/blog/medicare-and-vision-dental-and-hearing-what-are-your-options/", permanent: true },
      { source: "/faqs/protect-yourself-from-medicare-penalties-and-deadlines", destination: "/blog/medicare-penalty-avoidance-strategies/", permanent: true },
      { source: "/faqs/protect-yourself-from-medicare-penalties-key-tips-and-deadlines", destination: "/blog/medicare-penalty-avoidance-strategies/", permanent: true },

      // ── Missing section redirects ──
      { source: "/caregiver-guide", destination: "/guide-to-being-a-caregiver/", permanent: true },
      { source: "/caregiver-guide/caregiver-resources", destination: "/guide-to-being-a-caregiver/caregiver-assistance/", permanent: true },
      { source: "/caregiver-guide/helping-parent-enroll", destination: "/guide-to-being-a-caregiver/how-to-become-a-caregiver/", permanent: true },
      { source: "/caregiver-guide/managing-medicare-benefits", destination: "/guide-to-being-a-caregiver/what-is-a-caregiver/", permanent: true },
      { source: "/caregiver-guide/medicare-long-term-care", destination: "/guide-to-being-a-caregiver/caregiver-assistance/", permanent: true },
      { source: "/caregiver-guide/understanding-medicare", destination: "/guide-to-being-a-caregiver/what-is-a-caregiver/", permanent: true },
      { source: "/medicare-advantage", destination: "/medicare-part-c/medicare-advantage-plans/", permanent: true },
      { source: "/medicare-part-c", destination: "/medicare-part-c/medicare-advantage-plans/", permanent: true },
      { source: "/new-to-medicare", destination: "/new-to-medicare/eligibility/", permanent: true },
      { source: "/new-to-medicare/medicare-fehb", destination: "/faqs/fehb-and-medicare/", permanent: true },
      { source: "/new-to-medicare/medicare-under-65", destination: "/faqs/medicare-for-disabled-individuals/", permanent: true },
      { source: "/new-to-medicare/medicare-va-benefits", destination: "/faqs/medicare-and-va-benefits/", permanent: true },
      { source: "/new-to-medicare/medicare-vs-medicaid", destination: "/faqs/medicare-vs-medicaid/", permanent: true },
      { source: "/news", destination: "/blog/", permanent: true },
      { source: "/online-guides", destination: "/library/guides/", permanent: true },
      { source: "/original-medicare/medicare-parts", destination: "/original-medicare/", permanent: true },
      { source: "/terms-of-service", destination: "/terms-of-use/", permanent: true },
      // Note: /medicare-enrollment/employer-coverage, /initial-enrollment-period, /special-enrollment-period
      // were previously redirected to FAQ pages but are now actual pages on the site — redirects removed.

      // ── Part D sub-page redirects ──
      { source: "/original-medicare/medicare-parts/medicare-part-d/coverage-gap-discount-program", destination: "/blog/coverage-gap-discount-program/", permanent: true },
      { source: "/original-medicare/medicare-parts/medicare-part-d/part-d-coverage-gap", destination: "/original-medicare/medicare-parts/medicare-part-d/medicare-part-d-coverage-gap/", permanent: true },
      { source: "/original-medicare/medicare-parts/medicare-part-d/part-d-eligibility", destination: "/original-medicare/medicare-parts/medicare-part-d/medicare-part-d-eligibility/", permanent: true },
      { source: "/original-medicare/medicare-parts/medicare-part-d/part-d-enrollment-periods", destination: "/original-medicare/medicare-parts/medicare-part-d/medicare-part-d-enrollment-periods/", permanent: true },

      // ── Blog 404s — old URLs never migrated to new site ──
      { source: "/blog/best-medicare-supplement-companies", destination: "/faqs/top-10-medicare-supplement-insurance-companies/", permanent: true },
      { source: "/blog/costs-of-not-having-insurance", destination: "/blog/the-essentials-medicare-supplement-vs-medicare-advantage-explained/", permanent: true },
      { source: "/blog/medicare-supplement-plan-g-benefits", destination: "/medicare-supplement-plans/plan-g/", permanent: true },
      { source: "/blog/medicare-supplement-plan-g-cost", destination: "/medicare-supplement-plans/plan-g/", permanent: true },
      { source: "/blog/medicare-supplement-plan-g-reviews", destination: "/faqs/medicare-plan-g-reviews/", permanent: true },
      { source: "/blog/medicare-supplement-plan-g-vs-plan-f", destination: "/medicare-supplement-plans/compare/", permanent: true },
      { source: "/blog/medicare-supplement-plan-g-vs-plan-n", destination: "/medicare-supplement-plans/compare/", permanent: true },
      { source: "/blog/medicare-tax-rate", destination: "/faqs/medicare-tax-rate/", permanent: true },
      { source: "/faqs/medicare-coverage-for-hearing-aids", destination: "/faqs/does-medicare-cover-hearing-aids/", permanent: true },

      // ── High-deductible plan slug corrections ──
      { source: "/medicare-supplement-plans/plan-high-deductible-f", destination: "/medicare-supplement-plans/high-deductible-plan-f/", permanent: true },
      { source: "/medicare-supplement-plans/plan-high-deductible-g", destination: "/medicare-supplement-plans/high-deductible-plan-g/", permanent: true },

      // ── Old top-level URLs → new site structure ──
      { source: "/what-is-medicare", destination: "/medicare-101/", permanent: true },
      { source: "/what-is-medicare-part-a", destination: "/original-medicare/medicare-parts/medicare-part-a/", permanent: true },
      { source: "/what-is-medicare-part-b", destination: "/original-medicare/medicare-parts/medicare-part-b/", permanent: true },
      { source: "/what-is-medicare-part-c", destination: "/medicare-part-c/medicare-advantage-plans/", permanent: true },
      { source: "/what-is-medicare-part-d", destination: "/original-medicare/medicare-parts/medicare-part-d/", permanent: true },
      { source: "/medicare-part-d", destination: "/original-medicare/medicare-parts/medicare-part-d/", permanent: true },
      { source: "/medicare-enrollment/annual-enrollment-period", destination: "/medicare-enrollment/turning-65/", permanent: true },
      { source: "/medicare-enrollment/open-enrollment-period", destination: "/medicare-enrollment/turning-65/", permanent: true },
      { source: "/medigap", destination: "/medicare-supplement-plans/", permanent: true },
      { source: "/medicare-costs", destination: "/new-to-medicare/costs/", permanent: true },
      { source: "/medicare-eligibility", destination: "/new-to-medicare/eligibility/", permanent: true },
      { source: "/turning-65", destination: "/new-to-medicare/turning-65/", permanent: true },
      { source: "/medicare-supplement-insurance", destination: "/medicare-supplement-plans/", permanent: true },

      // ── Old /medicare-supplements/ path redirects (WordPress → Next.js) ──
      // State pages: /medicare-supplements/medigap-by-state/{state}-medigap-plans/ → /medicare-supplement-plans/{state}/
      { source: "/medicare-supplements/medigap-by-state/alabama-medigap-plans", destination: "/medicare-supplement-plans/alabama/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/alaska-medigap-plans", destination: "/medicare-supplement-plans/alaska/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/arizona-medigap-plans", destination: "/medicare-supplement-plans/arizona/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/arkansas-medigap-plans", destination: "/medicare-supplement-plans/arkansas/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/california-medigap-plans", destination: "/medicare-supplement-plans/california/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/colorado-medigap-plans", destination: "/medicare-supplement-plans/colorado/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/connecticut-medigap-plans", destination: "/medicare-supplement-plans/connecticut/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/delaware-medigap-plans", destination: "/medicare-supplement-plans/delaware/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/florida-medigap-plans", destination: "/medicare-supplement-plans/florida/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/georgia-medigap-plans", destination: "/medicare-supplement-plans/georgia/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/hawaii-medigap-plans", destination: "/medicare-supplement-plans/hawaii/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/idaho-medigap-plans", destination: "/medicare-supplement-plans/idaho/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/illinois-medigap-plans", destination: "/medicare-supplement-plans/illinois/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/indiana-medigap-plans", destination: "/medicare-supplement-plans/indiana/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/iowa-medigap-plans", destination: "/medicare-supplement-plans/iowa/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/kansas-medigap-plans", destination: "/medicare-supplement-plans/kansas/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/kentucky-medigap-plans", destination: "/medicare-supplement-plans/kentucky/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/louisiana-medigap-plans", destination: "/medicare-supplement-plans/louisiana/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/maine-medigap-plans", destination: "/medicare-supplement-plans/maine/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/maryland-medigap-plans", destination: "/medicare-supplement-plans/maryland/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/massachusetts-medigap-plans", destination: "/medicare-supplement-plans/massachusetts/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/michigan-medigap-plans", destination: "/medicare-supplement-plans/michigan/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/minnesota-medigap-plans", destination: "/medicare-supplement-plans/minnesota/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/mississippi-medigap-plans", destination: "/medicare-supplement-plans/mississippi/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/missouri-medigap-plans", destination: "/medicare-supplement-plans/missouri/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/montana-medigap-plans", destination: "/medicare-supplement-plans/montana/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/nebraska-medigap-plans", destination: "/medicare-supplement-plans/nebraska/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/nevada-medigap-plans", destination: "/medicare-supplement-plans/nevada/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/new-hampshire-medigap-plans", destination: "/medicare-supplement-plans/new-hampshire/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/new-jersey-medigap-plans", destination: "/medicare-supplement-plans/new-jersey/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/new-mexico-medigap-plans", destination: "/medicare-supplement-plans/new-mexico/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/new-york-medigap-plans", destination: "/medicare-supplement-plans/new-york/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/north-carolina-medigap-plans", destination: "/medicare-supplement-plans/north-carolina/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/north-dakota-medigap-plans", destination: "/medicare-supplement-plans/north-dakota/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/ohio-medigap-plans", destination: "/medicare-supplement-plans/ohio/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/oklahoma-medigap-plans", destination: "/medicare-supplement-plans/oklahoma/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/oregon-medigap-plans", destination: "/medicare-supplement-plans/oregon/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/pennsylvania-medigap-plans", destination: "/medicare-supplement-plans/pennsylvania/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/rhode-island-medigap-plans", destination: "/medicare-supplement-plans/rhode-island/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/south-carolina-medigap-plans", destination: "/medicare-supplement-plans/south-carolina/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/south-dakota-medigap-plans", destination: "/medicare-supplement-plans/south-dakota/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/tennessee-medigap-plans", destination: "/medicare-supplement-plans/tennessee/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/texas-medigap-plans", destination: "/medicare-supplement-plans/texas/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/utah-medigap-plans", destination: "/medicare-supplement-plans/utah/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/vermont-medigap-plans", destination: "/medicare-supplement-plans/vermont/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/virginia-medigap-plans", destination: "/medicare-supplement-plans/virginia/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/washington-medigap-plans", destination: "/medicare-supplement-plans/washington/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/west-virginia-medigap-plans", destination: "/medicare-supplement-plans/west-virginia/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/wisconsin-medigap-plans", destination: "/medicare-supplement-plans/wisconsin/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state/wyoming-medigap-plans", destination: "/medicare-supplement-plans/wyoming/", permanent: true },
      // Carrier pages: /medicare-supplements/medigap-by-carrier/{slug}/ → /medicare-supplement-plans/medigap-by-carrier/{slug}/
      { source: "/medicare-supplements/medigap-by-carrier/:slug", destination: "/medicare-supplement-plans/medigap-by-carrier/:slug/", permanent: true },
      // Other old paths
      { source: "/medicare-supplements/high-deductible-plan-g", destination: "/medicare-supplement-plans/high-deductible-plan-g/", permanent: true },
      { source: "/medicare-supplements/high-deductible-plan-f", destination: "/medicare-supplement-plans/high-deductible-plan-f/", permanent: true },
      { source: "/medicare-supplements/medigap-by-state", destination: "/medicare-supplement-plans/medigap-by-state/", permanent: true },
      { source: "/medicare-supplements/medigap-by-carrier", destination: "/medicare-supplement-plans/medigap-by-carrier/", permanent: true },
      { source: "/medicare-supplements", destination: "/medicare-supplement-plans/", permanent: true },
      // ── Blog article slug updates ──
      { source: "/blog/new-in-2025-medicares-part-d-payment-plan-explained", destination: "/blog/medicare-part-d-payment-plan-2026/", permanent: true },
      { source: "/blog/psa", destination: "/blog/why-two-medigap-plan-g-policies-cost-different-amounts/", permanent: true },
      { source: "/blog/psa/", destination: "/blog/why-two-medigap-plan-g-policies-cost-different-amounts/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // Apply security headers to all routes
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
