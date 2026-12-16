import type {ArticleContentAddition} from './article-content-additions';
/**
 * Shared data types for data-driven article templates.
 * Both Coverage Q&A and Blog articles use these schemas.
 */

/* ─── Coverage Q&A Article Schema ─── */

export interface CoverageBadgeData {
  plan: string;
  status: "covered" | "not-covered" | "partial";
  statusText?: string;
}

export interface QuickAnswerData {
  text: string;
  badges: CoverageBadgeData[];
}

export interface ComparisonRow {
  planType: string;
  coverage: string;
  icon: string; // lucide icon name
  notes: string;
}

export interface PlanBreakdownData {
  planName: string;
  icon: string;
  iconColor: string;
  coverageLabel: string;
  coverageType: "covered" | "not-covered" | "partial";
  statusBadge?: string; // e.g. "Does NOT cover hearing aids"
  paragraphs: string[];
  whatItCovers?: string[];
  whatItDoesntCover?: string[];
  whatItCoversTitle?: string;
  whatItDoesntCoverTitle?: string;
  callout?: {
    type: "warning" | "info" | "success" | "tip";
    title: string;
    text: string;
  };
  costNote?: string; // e.g. "$ Cost: Most people pay $0 in premiums..."
}

export interface CostTableRow {
  [key: string]: string;
}

export interface CostTableData {
  title: string;
  headers: string[];
  rows: CostTableRow[];
  footnote?: string;
  afterTable?: string;
}

export interface StepListData {
  title: string;
  steps: string[];
}

export interface ChecklistData {
  title: string;
  items: string[];
  type: "search" | "info" | "tip" | "warning";
}

export interface FAQItemData {
  question: string;
  answer: string;
}

export interface RelatedTopicData {
  title: string;
  description: string;
  slug: string;
}

export interface QuickReferenceItem {
  icon: "check" | "x" | "alert" | "dollar" | "info";
  text: string;
}

export interface AuthorData {
  name: string;
  initials: string;
  role: string;
  bio: string;
}

export interface ArticleSEO {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  /** Target SEO keyword used by the editor's SEO Score panel. Optional. */
  focusKeyword?: string;
}

export interface CoverageArticleData {
  contentAdditions?: ArticleContentAddition[];
  slug: string;
  seo?: ArticleSEO;
  title: string;
  subtitle: string;
  category: string;
  dateUpdated: string;
  lastReviewed?: string;   // ISO date (YYYY-MM-DD) - set when content is manually reviewed
  author: AuthorData;
  reviewer: AuthorData;
  readTime: string;
  /** Enables the dated AEP timeline and enrollment-specific presentation. */
  enrollmentYear?: number;
  youtubeVideoId?: string;
  youtubeVideoTitle?: string;
  buzzsproutUrl?: string;    // Direct MP3 URL from Buzzsprout for podcast player
  podcastDate?: string;      // e.g. "March 12, 2026"
  podcastDuration?: string;  // e.g. "5:14"

  quickAnswer: QuickAnswerData;
  comparisonTable: ComparisonRow[];
  comparisonTitle?: string;
  comparisonTocLabel?: string;
  comparisonHeaders?: {
    primary: string;
    status: string;
    notes: string;
  };

  planBreakdowns: PlanBreakdownData[];
  breakdownsTitle?: string;
  breakdownsTocLabel?: string;

  // Optional sections - not every article has all of these
  subNavLinks?: { label: string; href: string }[];
  advantageSteps?: StepListData;
  costTable?: CostTableData;
  exceptionsSection?: {
    title: string;
    items: {
      title: string;
      text: string;
      highlight?: string;
    }[];
  };
  legislativeUpdate?: {
    title: string;
    items: {
      title: string;
      status: "Passed" | "Pending" | "Failed" | "Proposed";
      description: string;
    }[];
  };
  alternativesSection?: {
    title: string;
    paragraphs: string[];
    checklist?: ChecklistData;
  };
  relatedEquipment?: {
    title: string;
    paragraphs: string[];
    callout?: {
      type: "warning" | "info" | "success" | "tip";
      title: string;
      text: string;
    };
  };
  medicaidSection?: {
    title: string;
    paragraphs: string[];
    steps?: StepListData;
  };
  decisionSection?: {
    title: string;
    paragraphs: string[];
    checklist?: ChecklistData;
  };
  infographic?: {
    src: string;
    alt: string;
    caption?: string;
  };

  faqs: FAQItemData[];
  quickReference: QuickReferenceItem[];
  relatedTopics: RelatedTopicData[];
  sidebarRelatedLinks: string[];

  showInlineCta?: boolean;
  showMidInlineCta?: boolean;
  midCtaImage?: {
    src: string;
    alt?: string;
    link?: string;
  };
  ctaBanner: {
    title: string;
    text: string;
  };
  relatedSlugs?: string[];
}

/* ─── Simple FAQ Article Schema (scraped from live site) ─── */

export interface SimpleFAQSection {
  heading: string;
  paragraphs: string[];
  listItems?: string[];
}

export interface SimpleFAQArticleData {
  contentAdditions?: ArticleContentAddition[];
  slug: string;
  seo: ArticleSEO;
  title: string;
  summary: string;
  category: string;
  datePublished?: string;   // e.g. "January 15, 2024" - original publish date
  dateUpdated: string;      // e.g. "April 14, 2026" - last reviewed/updated
  author: string;
  authorUrl?: string;       // e.g. "/about-us/jagger-esch"
  authorTitle?: string;     // e.g. "Licensed Insurance Agent"
  reviewer: string;
  reviewerUrl?: string;     // e.g. "/about-us"
  reviewerTitle?: string;   // e.g. "Compliance & Editorial Manager"
  readTime: string;
  youtubeVideoId?: string;
  youtubeVideoTitle?: string;
  sections: SimpleFAQSection[];
  /** Rich blog-style sections with tables, callouts, lists, FAQs. If present, rendered instead of sections. */
  richSections?: BlogSectionContent[];
  /** Place the tracked guide CTA after this H2 section instead of the introduction. */
  guideCtaAfterSectionId?: string;
  showInlineCta?: boolean;
  relatedSlugs?: string[];
}

/* ─── Blog Article Schema ─── */

export interface BlogSectionContent {
  type: "paragraph" | "heading" | "table" | "callout" | "list" | "faq" | "image" | "warning" | "info" | "tip" | "success" | "note" | "error" | "eddie-pro-tip" | "steps" | "zip-cta" | "window-graphic";
  // Opt into the shared orange CTA and its tracking for a manually placed block.
  guideVariant?: "part-d" | "advantage" | "medigap" | "medicare";
  guideTrackingSection?: string;
  // For zip-cta
  headline?: string;
  subtext?: string;
  buttonLabel?: string;
  // For headings
  level?: 2 | 3;
  text?: string;
  id?: string;
  // For paragraphs
  content?: string;
  // For tables
  title?: string;
  headers?: string[];
  rows?: string[][];
  footnote?: string;
  // For callouts
  calloutType?: "info" | "warning" | "success" | "tip";
  calloutTitle?: string;
  calloutText?: string;
  // For lists
  ordered?: boolean;
  items?: string[];
  // For FAQ
  faqs?: FAQItemData[];
  // For image
  src?: string;
  alt?: string;
  caption?: string;
  link?: string;
  // For steps
  steps?: { title: string; description: string }[];
  // For window-graphic
  stateName?: string;
  windowDays?: number;
  windowStart?: string; // e.g. "on birthday", "30 days before birthday"
  exampleBirthday?: string; // e.g. "June 15"
  exampleOpen?: string; // e.g. "June 15"
  exampleClose?: string; // e.g. "August 13"
  carrierRule?: string; // e.g. "Any carrier", "Current insurer only"
  benefitRule?: string; // e.g. "Equal or lesser benefits"
}

export interface BlogArticleData {
  slug: string;
  draft?: boolean;
  seo?: ArticleSEO;
  title: string;
  excerpt: string;
  category: string;
  categoryColor: string;
  date: string;
  dateUpdated?: string;  // If set, used for sort order on blog landing page
  author: string;
  reviewer: string;
  readTime: string;
  featured?: boolean;
  image: string;
  imageAlt?: string;
  youtubeVideoId?: string;
  youtubeVideoTitle?: string;
  buzzsproutUrl?: string;    // Direct MP3 URL from Buzzsprout for podcast player
  podcastDate?: string;      // e.g. "March 12, 2026"
  podcastDuration?: string;  // e.g. "5:18"

  // Full article content
  answerBlock?: string;  // AI Overview-optimized answer — first 50 words, no preamble
  keyTakeaways?: string[];
  /** Optional section anchor before which to render the key takeaways. */
  keyTakeawaysBeforeSectionId?: string;
  tableOfContents: { id: string; title: string }[];
  sections: BlogSectionContent[];

  faqs?: FAQItemData[];
  showInlineCta?: boolean;
  relatedSlugs?: string[];

  // Custom JSON-LD schema (additive — rendered alongside auto-generated schema)
  customSchema?: object[];
}
