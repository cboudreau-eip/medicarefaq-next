"use client";
import { getContentImageDimensions } from "@/lib/content-image-dimensions";

import ArticleGuideCta from "@/components/ArticleGuideCta";
import GuideCta from "@/components/GuideCta";
import { renderInline } from "@/components/ArticleInline";
import { repairInternalHref } from "@/lib/broken-link-repairs";

/**
 * Blog Post Content Renderer
 * Renders full blog articles from BlogArticleData with:
 * - Sticky TOC sidebar
 * - Section rendering (paragraph, heading, table, callout, list, faq)
 * - Markdown-style link parsing
 * - Author/reviewer card
 * - Key takeaways box
 * - Related articles CTA
 * - Helpful vote widget
 */
import { useState, useEffect } from "react";
import ZipFormModal from "@/components/ZipFormModal";
import Link from "next/link";
import {
  Clock,
  ChevronRight,
  ThumbsUp,
  ThumbsDown,
  Phone,
  ArrowRight,
  Info,
  AlertTriangle,
  CheckCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Shield,
  User,
} from "lucide-react";

import type { BlogArticleData, BlogSectionContent } from "@/lib/article-types";
import EddieProTip from "@/components/EddieProTip";
import InlineCardCTA from "@/components/InlineCardCTA";
import PodcastPlayer from "@/components/PodcastPlayer";
import { blogArticles } from "@/lib/blog-articles-data";
import { simpleFAQArticles } from "@/lib/simple-faq-data";
import { coverageArticles } from "@/lib/coverage-data";
import { trackPhoneClick } from "@/lib/analytics";
import { getAuthorPhoto } from "@/lib/authors";
import { parentGuide } from "@/lib/parent-guide-layout";
/* ─── Markdown Inline Parser ─── */
// Parses ***bold italic***, **bold**, *italic*, and [text](url) in a string and returns React nodes

function renderParagraph(text: string, key: number | string, className?: string) {
  return (
    <p key={key} className={className}>
      {renderInline(text, String(key))}
    </p>
  );
}

/* ─── FAQ Accordion Item ─── */
function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group border border-[#E5E7EB] rounded-lg overflow-hidden">
      <summary className="w-full flex items-center justify-between p-4 text-left hover:bg-[#F5F7FA] transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <span className="font-semibold text-[#1B2A4A] text-[15px] pr-4">{question}</span>
        <ChevronDown className="w-5 h-5 text-[#6B7280] shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <div className="px-4 pb-4 text-[#4B5563] text-[15px] leading-relaxed border-t border-[#E5E7EB] pt-3">
        {renderInline(answer, "faq-answer")}
      </div>
    </details>
  );
}

/* ─── Section Renderer ─── */
function renderSection(section: BlogSectionContent, idx: number) {
  switch (section.type) {
    case "heading": {
      const Tag = section.level === 3 ? "h3" : "h2";
      const cls =
        section.level === 3
          ? "text-xl font-bold text-[#1B2A4A] mt-8 mb-3"
          : "text-2xl font-bold text-[#1B2A4A] mt-10 mb-4 pb-2 border-b border-[#E5E7EB]";
      return (
        <Tag key={idx} id={section.id} className={cls}>
          {section.text}
        </Tag>
      );
    }
    case "paragraph":
      return renderParagraph(
        section.content || "",
        idx,
        "text-[#374151] text-[16px] leading-relaxed mb-4"
      );
    case "list":
      return section.ordered ? (
        <ol key={idx} className="list-decimal list-outside ml-6 space-y-2 mb-4">
          {(section.items || []).map((item, i) => (
            <li key={i} className="text-[#374151] text-[16px] leading-relaxed">
              {renderParagraph(item, i)}
            </li>
          ))}
        </ol>
      ) : (
        <ul key={idx} className="list-disc list-outside ml-6 space-y-2 mb-4">
          {(section.items || []).map((item, i) => (
            <li key={i} className="text-[#374151] text-[16px] leading-relaxed">
              {renderParagraph(item, i)}
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div key={idx} className="overflow-x-auto mb-6 rounded-lg border border-[#E5E7EB]">
          <table className="w-full text-sm">
            {section.headers && (
              <thead className="bg-[#1B2A4A] text-white">
                <tr>
                  {section.headers.map((h, i) => (
                    <th key={i} className="px-4 py-3 text-left font-semibold text-white">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {(section.rows || []).map((row, ri) => (
                <tr
                  key={ri}
                  className={ri % 2 === 0 ? "bg-white" : "bg-[#F9FAFB]"}
                >
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-4 py-3 text-[#374151] border-t border-[#E5E7EB]">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {section.footnote && (
            <p className="text-xs text-[#6B7280] px-4 py-2 bg-[#F9FAFB] border-t border-[#E5E7EB]">
              {renderInline(section.footnote)}
            </p>
          )}
        </div>
      );
    case "warning":
    case "info":
    case "tip":
    case "success":
    case "note":
    case "error":
    case "callout": {
      const calloutStyles = {
        warning: {
          bg: "bg-[#FEF3C7]",
          border: "border-[#FDE68A]",
          title: "text-[#92400E]",
          icon: AlertTriangle,
          iconColor: "text-[#D97706]",
        },
        info: {
          bg: "bg-[#EFF6FF]",
          border: "border-[#BFDBFE]",
          title: "text-[#1E40AF]",
          icon: Info,
          iconColor: "text-[#3B82F6]",
        },
        success: {
          bg: "bg-[#F0FDF4]",
          border: "border-[#BBF7D0]",
          title: "text-[#166534]",
          icon: CheckCircle,
          iconColor: "text-[#22C55E]",
        },
        tip: {
          bg: "bg-[#F5F3FF]",
          border: "border-[#DDD6FE]",
          title: "text-[#5B21B6]",
          icon: Lightbulb,
          iconColor: "text-[#7C3AED]",
        },
      };
      // Map type directly to callout style; note→info, error→warning, success/tip/warning/info pass through
      const typeToStyle: Record<string, string> = { note: "info", error: "warning" };
      const rawType = section.calloutType || (section.type !== "callout" ? section.type : "info") || "info";
      const resolvedCalloutType = typeToStyle[rawType] || rawType;
      const style = calloutStyles[resolvedCalloutType as keyof typeof calloutStyles] || calloutStyles.info;
      const Icon = style.icon;
      return (
        <div
          key={idx}
          className={`${style.bg} ${style.border} border rounded-xl p-5 mb-6`}
        >
          <div className="flex items-start gap-3">
            <Icon className={`w-5 h-5 ${style.iconColor} shrink-0 mt-0.5`} />
            <div>
              {section.calloutTitle && (
                <p className={`font-bold text-sm mb-1 ${style.title}`}>
                  {section.calloutTitle}
                </p>
              )}
              <div className="text-[#374151] text-[15px] leading-relaxed callout-content">
                {(() => {
                  const text = section.calloutText || section.content || "";
                  // Check if calloutText contains HTML tags
                  if (/<[a-z][\s\S]*>/i.test(text)) {
                    return <div dangerouslySetInnerHTML={{ __html: text }} className="callout-html [&_ul]:list-disc [&_ul]:ml-5 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:ml-5 [&_ol]:space-y-1 [&_li]:text-[15px] [&_strong]:font-bold [&_a]:text-[#0D6EFD] [&_a]:underline" />;
                  }
                  return <p>{renderInline(text, `callout-${idx}`)}</p>;
                })()}
              </div>
            </div>
          </div>
        </div>
      );
    }
    case "faq":
      return (
        <div key={idx} className="space-y-3 mb-6">
          {(section.faqs || []).map((faq, i) => (
            <FAQItem key={i} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      );
    case "image":
      if (!section.src) return null;
      if (section.link === "zip-form-modal") {
        return (
          <figure key={idx} className="my-8">
            <ZipFormModal
              coverageType="ms"
              trigger={
                <img
                  src={section.src}
                  {...getContentImageDimensions(section.src)}
                  alt={section.alt || ""}
                  className="w-full rounded-xl shadow-md border border-[#E5E7EB] hover:shadow-lg transition-shadow cursor-pointer"
                  loading="lazy"
                />
              }
              pageSection={`blog_cta_banner_${idx}`}
            />
            {section.caption && (
              <figcaption className="text-sm text-[#6B7280] text-center mt-3 italic">
                {section.caption}
              </figcaption>
            )}
          </figure>
        );
      }
      if (section.link) {
        const isInternalLink = section.link.startsWith("/");
        return (
          <figure key={idx} className="my-8">
            {isInternalLink ? (
              <Link href={section.link}>
                <img
                  src={section.src}
                  {...getContentImageDimensions(section.src)}
                  alt={section.alt || ""}
                  className="w-full rounded-xl shadow-md border border-[#E5E7EB] hover:shadow-lg transition-shadow cursor-pointer"
                  loading="lazy"
                />
              </Link>
            ) : (
              <a href={section.link} target="_blank" rel="noopener noreferrer">
                <img
                  src={section.src}
                  {...getContentImageDimensions(section.src)}
                  alt={section.alt || ""}
                  className="w-full rounded-xl shadow-md border border-[#E5E7EB] hover:shadow-lg transition-shadow cursor-pointer"
                  loading="lazy"
                />
              </a>
            )}
            {section.caption && (
              <figcaption className="text-sm text-[#6B7280] text-center mt-3 italic">
                {section.caption}
              </figcaption>
            )}
          </figure>
        );
      }
      return (
        <figure key={idx} className="my-8">
          <img
            src={section.src}
            {...getContentImageDimensions(section.src)}
            alt={section.alt || ""}
            className="w-full rounded-xl shadow-md border border-[#E5E7EB]"
            loading="lazy"
          />
          {section.caption && (
            <figcaption className="text-sm text-[#6B7280] text-center mt-3 italic">
              {section.caption}
            </figcaption>
          )}
        </figure>
      );
    case "steps": {
      return (
        <div key={idx} className="my-8 space-y-0">
          {(section.steps || []).map((step, i) => (
            <div key={i} className="flex gap-4 relative">
              {/* Vertical connector line */}
              {i < (section.steps || []).length - 1 && (
                <div className="absolute left-[23px] top-[48px] bottom-0 w-[2px] bg-[#E5E7EB]" />
              )}
              {/* Big number circle */}
              <div className="flex-shrink-0 w-[48px] h-[48px] rounded-full bg-[#0F766E] flex items-center justify-center shadow-md z-10">
                <span className="text-white font-bold text-lg">{i + 1}</span>
              </div>
              {/* Step content */}
              <div className="pb-6 pt-1 flex-1">
                <h4 className="text-[17px] font-bold text-[#1B2A4A] mb-1">{step.title}</h4>
                <p className="text-[#374151] text-[15px] leading-relaxed">{renderInline(step.description, `step-${idx}-${i}`)}</p>
              </div>
            </div>
          ))}
        </div>
      );
    }
    case "zip-cta": {
      if (section.guideVariant) {
        return <div key={idx} className="not-prose my-10"><GuideCta variant={section.guideVariant} description={section.subtext}
          {...(section.guideTrackingSection && {
            headline: section.headline, buttonLabel: section.buttonLabel,
            pageSection: section.guideTrackingSection, triggerId: section.guideTrackingSection,
          })} /></div>;
      }
      const headline = section.headline || "Not Sure Which Plan Is Right for You?";
      const subtext = section.subtext || "Answer a few quick questions and get matched with plans in your area. Free, no obligation.";
      const btnLabel = section.buttonLabel || "Get Started Free";
      return (
        <ZipFormModal
          key={idx}
          coverageType="ms"
          trigger={
            <div className="my-10 rounded-2xl bg-[#1B2A4A] px-8 py-8 text-center shadow-lg cursor-pointer transition-all duration-150 hover:bg-[#243558] hover:shadow-xl group">
              <h3 className="text-xl font-bold text-white mb-2">{headline}</h3>
              <p className="text-[#CBD5E1] text-[15px] mb-6 max-w-lg mx-auto">{subtext}</p>
              <span className="inline-flex items-center gap-2 bg-[#C0152A] group-hover:bg-[#a01122] text-white font-bold px-8 py-3 rounded-lg text-[15px] transition-colors">
                {btnLabel}
              </span>
            </div>
          }
          pageSection={`blog_mid_cta_${idx}`}
        />
      );
    }
    case "eddie-pro-tip": {
      const tipText = section.content || section.calloutText || section.text || "";
      const tipContent = tipText
        ? <>{renderInline(tipText, `tip-${idx}`)}</>
        : null;
      return (
        <div key={idx}>
          <EddieProTip tip={tipContent ?? ""} />
        </div>
      );
    }
    case "window-graphic": {
      const state = section.stateName || "Your State";
      const days = section.windowDays || 60;
      const startDesc = section.windowStart || "on your birthday";
      const exBday = section.exampleBirthday || "June 15";
      const exOpen = section.exampleOpen || "June 15";
      const exClose = section.exampleClose || "August 13";
      const carrier = section.carrierRule || "Any carrier";
      const benefit = section.benefitRule || "Equal or lesser benefits";
      return (
        <div key={idx} className="my-8 rounded-2xl border border-[#E5E7EB] bg-gradient-to-br from-[#F0FDFA] to-[#ECFDF5] p-6 shadow-sm" aria-label={`${state} birthday rule window diagram`}>
          <div className="text-center mb-5">
            <p className="text-sm font-semibold text-[#0F766E] uppercase tracking-wide mb-1">Your Switching Window</p>
            <p className="text-2xl font-bold text-[#1B2A4A]">{days} Days — Starts {startDesc}</p>
          </div>
          {/* Timeline visual */}
          <div className="relative mx-auto max-w-md mb-6">
            <div className="flex items-center justify-between mb-2">
              <div className="text-center">
                <div className="w-4 h-4 rounded-full bg-[#0F766E] mx-auto mb-1" />
                <p className="text-xs font-semibold text-[#0F766E]">Window Opens</p>
                <p className="text-sm font-bold text-[#1B2A4A]">{exOpen}</p>
              </div>
              <div className="text-center">
                <div className="w-4 h-4 rounded-full bg-[#DC2626] mx-auto mb-1" />
                <p className="text-xs font-semibold text-[#DC2626]">Window Closes</p>
                <p className="text-sm font-bold text-[#1B2A4A]">{exClose}</p>
              </div>
            </div>
            <div className="h-3 rounded-full bg-[#D1FAE5] relative overflow-hidden">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#0F766E] to-[#10B981]" />
            </div>
            <p className="text-center text-xs text-[#6B7280] mt-2">Example: If your birthday is {exBday}</p>
          </div>
          {/* Rules summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            <div className="bg-white rounded-lg p-3 border border-[#E5E7EB]">
              <p className="text-xs text-[#6B7280] mb-0.5">Window Length</p>
              <p className="text-sm font-bold text-[#1B2A4A]">{days} days</p>
            </div>
            <div className="bg-white rounded-lg p-3 border border-[#E5E7EB]">
              <p className="text-xs text-[#6B7280] mb-0.5">Carrier Switching</p>
              <p className="text-sm font-bold text-[#1B2A4A]">{carrier}</p>
            </div>
            <div className="bg-white rounded-lg p-3 border border-[#E5E7EB]">
              <p className="text-xs text-[#6B7280] mb-0.5">Plan Benefits</p>
              <p className="text-sm font-bold text-[#1B2A4A]">{benefit}</p>
            </div>
          </div>
        </div>
      );
    }
    default:
      return null;
  }
}

/* ─── Main Component ─── */
export default function BlogPostContent({ article }: { article: BlogArticleData }) {
  const guide = article.slug === parentGuide.slug ? parentGuide : null;
  const [helpfulVote, setHelpfulVote] = useState<"yes" | "no" | null>(null);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [article.slug]);

  // Scroll spy
  useEffect(() => {
    if (!article.tableOfContents?.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-140px 0px -60% 0px", threshold: 0 }
    );
    article.tableOfContents.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [article]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <main className="flex-1">
      {/* ─── Article Header ─── */}
      <section className="bg-[#1B2A4A] py-10 md:py-14">
        <div className="container max-w-6xl mx-auto px-4">
          <div>
            {/* Category badge */}
            <div className="flex items-center gap-3 mb-5">
              <span
                className="text-white text-xs font-bold px-3 py-1 rounded-full tracking-wide uppercase"
                style={{ backgroundColor: article.categoryColor || "#2563EB" }}
              >
                {article.category}
              </span>
            </div>

            {/* Breadcrumb */}
            <nav className="text-sm text-white/50 mb-5 flex items-center gap-2 flex-wrap">
              <Link href="/" className="hover:text-white/80 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/blog" className="hover:text-white/80 transition-colors">
                Blog
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white/70">{article.title}</span>
            </nav>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-5 max-w-3xl">
              {article.title}
            </h1>

            {/* Meta row — date and read time only */}
            <div className="flex flex-wrap items-center gap-4 text-white/60 text-sm">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {article.readTime}
              </span>
              <span>{article.dateUpdated ? `Updated: ${article.dateUpdated}` : article.date}</span>
              {guide && !guide.reviewedOn && (
                <span>
                  Last reviewed for publication{" "}
                  <time dateTime={guide.publicationReview}>
                    {new Date(guide.publicationReview).toLocaleDateString("en-US", {
                      month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
                    })}
                  </time>
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Author / Reviewer Trust Bar ─── */}
      {(article.author || article.reviewer) && (
        <section className="bg-white border-b border-[#E5E7EB] py-4">
          <div className="container max-w-6xl mx-auto px-4">
            <div className="flex flex-wrap items-center gap-6">
              {article.author && (
                <div className="flex items-center gap-3">
                  {getAuthorPhoto(article.author) ? (
                    <div className="relative group/avatar shrink-0">
                      <div className="w-14 h-14 rounded-full overflow-hidden cursor-pointer">
                        <img
                          src={getAuthorPhoto(article.author)}
                          alt={article.author}
                          className="w-full h-full object-cover scale-150 origin-top"
                        />
                      </div>
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/avatar:block z-50 pointer-events-none">
                        <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200" style={{ width: '180px' }}>
                          <img src={getAuthorPhoto(article.author)} alt={article.author} className="w-full h-auto object-cover object-top" />
                          <p className="text-center text-xs font-semibold text-[#1B2A4A] py-2 px-2 truncate">{article.author}</p>
                        </div>
                        <div className="w-2 h-2 bg-white border-r border-b border-gray-200 rotate-45 mx-auto -mt-1" />
                      </div>
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-[#1B2A4A] flex items-center justify-center shrink-0">
                      <User className="w-6 h-6 text-white" />
                    </div>
                  )}
                  <div className="text-sm">
                    <p className="text-[#6B7280] text-xs uppercase tracking-wide font-semibold">Written By</p>
                    <span className="font-semibold text-[#1B2A4A]">{article.author}</span>
                    {article.author === "David Haass" && (
                      guide ? <Link href={guide.authorProfile} className="block text-xs text-[#0D6EFD] underline">{guide.authorRole}</Link>
                        : <p className="text-[#6B7280] text-xs">CTO & Co-Founder</p>
                    )}
                    {article.author === "Jagger Esch" && (
                      <p className="text-[#6B7280] text-xs">Founder & President</p>
                    )}
                  </div>
                </div>
              )}
              {article.reviewer && (
                <div className="flex items-center gap-3">
                  {getAuthorPhoto(article.reviewer) ? (
                    <div className="relative group/reviewer shrink-0">
                      <div className="w-14 h-14 rounded-full overflow-hidden cursor-pointer">
                        <img src={getAuthorPhoto(article.reviewer)} alt={article.reviewer} className="w-full h-full object-cover scale-150 origin-top" />
                      </div>
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/reviewer:block z-50 pointer-events-none">
                        <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200" style={{ width: '180px' }}>
                          <img src={getAuthorPhoto(article.reviewer)} alt={article.reviewer} className="w-full h-auto object-cover object-top" />
                          <p className="text-center text-xs font-semibold text-[#1B2A4A] py-2 px-2 truncate">{article.reviewer}</p>
                        </div>
                        <div className="w-2 h-2 bg-white border-r border-b border-gray-200 rotate-45 mx-auto -mt-1" />
                      </div>
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-[#059669] flex items-center justify-center shrink-0">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                  )}
                  <div className="text-sm">
                    <p className="text-[#6B7280] text-xs uppercase tracking-wide font-semibold">
                      {guide && !guide.reviewedOn ? "Assigned reviewer" : "Reviewed By"}
                    </p>
                    <span className="font-semibold text-[#1B2A4A]">{article.reviewer}</span>
                    {guide && article.reviewer === "Ashlee Zareczny" && (
                      <Link href={guide.reviewerProfile} className="block text-xs text-[#0D6EFD] underline">
                        {guide.reviewerRole}
                      </Link>
                    )}
                    {guide?.reviewedOn && (
                      <p className="text-xs text-[#6B7280]">Last reviewed <time dateTime={guide.reviewedOn}>{guide.reviewedOn}</time></p>
                    )}
                  </div>
                </div>
              )}
              <div className="ml-auto hidden md:flex items-center gap-2 text-xs text-[#6B7280]">
                <Shield className="w-4 h-4 text-[#059669]" />
                <Link href="/meet-the-editorial-team" className="hover:text-[#1B2A4A] transition-colors">
                  Editorial Standards
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── Article Body + Sidebar ─── */}
      <section className="bg-[#F5F7FA] py-10">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="flex gap-8 items-start">
            {/* Main content */}
            <article className={guide
              ? "flex-1 min-w-0 max-sm:[&_td]:px-2 max-sm:[&_th]:px-2 [&_h2]:scroll-mt-36"
              : "flex-1 min-w-0"}>
              {/* Hero image (hidden when YouTube video is present) */}
              {article.image && !article.youtubeVideoId && (
                <div className="mb-8 rounded-xl overflow-hidden shadow-sm">
                  <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    className="w-full aspect-video object-cover"
                  />
                </div>
              )}

              {/* YouTube video embed */}
              {article.youtubeVideoId && (
                <div className="mb-8 rounded-xl overflow-hidden shadow-sm bg-black">
                  <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src={`https://www.youtube.com/embed/${article.youtubeVideoId}?rel=0`}
                      title={article.youtubeVideoTitle || article.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  {article.youtubeVideoTitle && (
                    <div className="bg-[#1B2A4A] px-4 py-2 flex items-center justify-between">
                      <span className="text-white text-sm font-medium">{article.youtubeVideoTitle}</span>
                      <a
                        href={`https://www.youtube.com/watch?v=${article.youtubeVideoId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/70 text-xs hover:text-white transition-colors"
                      >
                        Watch on YouTube
                      </a>
                    </div>
                  )}
                </div>
              )}
              {/* Podcast Player */}
              {article.buzzsproutUrl && (
                <PodcastPlayer
                  audioUrl={article.buzzsproutUrl}
                  title={article.title}
                  date={article.podcastDate || article.date}
                  duration={article.podcastDuration || ""}
                />
              )}

              {/* Answer Block — AI Overview-optimized, no preamble */}
              {article.answerBlock && (
                <div className="bg-[#F0F7F6] border border-[#B8D4D0] rounded-xl p-5 md:p-6 mb-6">
                  <p className="text-[#1B2A4A] text-[16px] md:text-[17px] leading-relaxed font-medium m-0">
                    {article.answerBlock}
                  </p>
                </div>
              )}

              {/* Article sections with key takeaways after intro */}
              <div className={guide ? "bg-white rounded-xl shadow-sm p-4 sm:p-6 md:p-8 mb-8" : "bg-white rounded-xl shadow-sm p-6 md:p-8 mb-8"}>
                {(() => {
                  const elements: React.ReactNode[] = [];
                  let i = 0;
                  let guideCtaInserted = false;
                  // Find the index of the second h2 heading (end of intro section)
                  let secondH2Index = -1;
                  let h2Count = 0;
                  for (let j = 0; j < article.sections.length; j++) {
                    if (article.sections[j].type === "heading" && (article.sections[j] as any).level === 2) {
                      h2Count++;
                      if (h2Count === 2) {
                        secondH2Index = j;
                        break;
                      }
                    }
                  }
                  const takeawaysAnchor = article.keyTakeawaysBeforeSectionId ?? guide?.keyTakeawaysBeforeSectionId;
                  const requestedTakeawaysIndex = takeawaysAnchor
                    ? article.sections.findIndex(section => section.id === takeawaysAnchor)
                    : -1;
                  const keyTakeawaysIndex = requestedTakeawaysIndex >= 0 ? requestedTakeawaysIndex : secondH2Index;
                  // Track whether we've inserted key takeaways
                  let keyTakeawaysInserted = false;
                  // Track whether we've auto-injected the mid-article zip-cta
                  // Skip auto-inject if the article already has a manual zip-cta section
                  const hasManualZipCta = article.sections.some(s => s.type === 'zip-cta');
                  let midCtaInserted = hasManualZipCta;
                  // Count rendered sections to find midpoint injection spot
                  let renderedSectionCount = 0;
                  while (i < article.sections.length) {
                    const section = article.sections[i];
                    if (!guideCtaInserted && i >= (secondH2Index >= 0 ? secondH2Index : Math.min(1, article.sections.length - 1))) {
                      elements.push(<ArticleGuideCta key="tracked-guide-cta" path={`/blog/${article.slug}/`} />);
                      guideCtaInserted = true;
                    }
                    // Use an explicit article placement when provided; preserve the default otherwise.
                    if (!keyTakeawaysInserted && i === keyTakeawaysIndex && article.keyTakeaways && article.keyTakeaways.length > 0) {
                      elements.push(
                        <div key="key-takeaways" className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-6 my-8">
                          <h2 className="text-lg font-bold text-[#1B2A4A] mb-4 flex items-center gap-2">
                            <BookOpen className="w-5 h-5 text-[#C41230]" />
                            Key Takeaways
                          </h2>
                          <ul className="space-y-2">
                            {article.keyTakeaways.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-[#374151] text-[15px]">
                                <CheckCircle className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                                <span>{renderInline(item, `kt-${idx}`)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                      keyTakeawaysInserted = true;
                      if (guide && article.tableOfContents?.length) {
                        elements.push(
                          <details key="mobile-contents" className="mb-6 rounded-xl border border-[#D3E4ED] bg-[#F5F9FC] px-4 lg:hidden">
                            <summary className="cursor-pointer py-3 font-bold text-[#1B2A4A]">In this article</summary>
                            <nav aria-label="Article sections" className="grid pb-3">
                              {article.tableOfContents.map(item => (
                                <a key={item.id} href={`#${item.id}`} className="py-3 text-sm font-semibold text-[#075D73] underline"
                                  onClick={e => {
                                    const panel = e.currentTarget.closest("details");
                                    if (panel) panel.open = false;
                                  }}>{item.title}</a>
                              ))}
                            </nav>
                          </details>
                        );
                      }
                    }
                    // Detect h3 heading followed by numbered paragraphs → wrap in soft-gray box
                    if (
                      section.type === "heading" &&
                      section.level === 3
                    ) {
                      const groupStart = i;
                      const groupItems: typeof article.sections = [section];
                      let j = i + 1;
                      while (
                        j < article.sections.length &&
                        article.sections[j].type === "paragraph" &&
                        /^\d+\.\s/.test(article.sections[j].content || "")
                      ) {
                        groupItems.push(article.sections[j]);
                        j++;
                      }
                      if (groupItems.length > 1) {
                        // Render as a soft-gray highlighted box
                        elements.push(
                          <div
                            key={`group-${groupStart}`}
                            className="bg-[#F3F4F6] rounded-xl p-5 md:p-6 my-6 border border-[#E5E7EB]"
                          >
                            {groupItems.map((s, gi) => renderSection(s, groupStart + gi))}
                          </div>
                        );
                        i = j;
                        continue;
                      }
                    }
                    elements.push(renderSection(section, i));
                    renderedSectionCount++;
                    // Auto-inject mid-article zip-cta after the 4th rendered section
                    if (
                      !midCtaInserted &&
                      article.showInlineCta &&
                      renderedSectionCount === 4 &&
                      section.type !== 'zip-cta'
                    ) {
                      elements.push(
                        <ZipFormModal
                          key="auto-mid-cta"
                          coverageType="ms"
                          trigger={
                            <div className="my-8 rounded-2xl bg-[#1B2A4A] px-8 py-8 text-center shadow-lg cursor-pointer transition-all duration-150 hover:bg-[#243558] hover:shadow-xl group">
                              <h3 className="text-xl font-bold text-white mb-2">Not Sure Which Medicare Plan Is Right for You?</h3>
                              <p className="text-[#CBD5E1] text-[15px] mb-6 max-w-lg mx-auto">Answer a few quick questions and get matched with plans in your area. Free, no obligation.</p>
                              <span className="inline-flex items-center gap-2 bg-[#C0152A] group-hover:bg-[#a01122] text-white font-bold px-8 py-3 rounded-lg text-[15px] transition-colors">
                                Get Started Free
                              </span>
                            </div>
                          }
                          pageSection={`blog_mid_auto_${article.slug}`}
                        />
                      );
                      midCtaInserted = true;
                    }
                    i++;
                  }
                  if (!guideCtaInserted) elements.push(<ArticleGuideCta key="tracked-guide-cta" path={`/blog/${article.slug}/`} />);
                  return elements;
                })()}
              </div>

              {/* Inline Card CTA */}
              {article.showInlineCta && (
                <InlineCardCTA pageSection={`blog_${article.slug}`} />
              )}

              {/* Bottom FAQs */}
              {article.faqs && article.faqs.length > 0 && (
                <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mb-8">
                  <h2 className="text-2xl font-bold text-[#1B2A4A] mb-6">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-3">
                    {article.faqs.map((faq, i) => (
                      <FAQItem key={i} question={faq.question} answer={faq.answer} />
                    ))}
                  </div>
                </div>
              )}

              {/* Related Articles */}
              {article.relatedSlugs && article.relatedSlugs.length > 0 && (() => {
                const resolvedRelated = article.relatedSlugs.slice(0, 4).map((relSlug) => {
                  const blogMatch = blogArticles.find(a => a.slug === relSlug);
                  const related = blogMatch
                    ?? simpleFAQArticles.find(a => a.slug === relSlug)
                    ?? coverageArticles.find(a => a.slug === relSlug);
                  if (!related) return null;
                  const href = repairInternalHref(blogMatch ? `/blog/${relSlug}` : `/faqs/${relSlug}`);
                  return href === null ? null : { title: related.title, readTime: related.readTime, href };
                }).filter(Boolean) as { title: string; readTime: string; href: string }[];
                if (resolvedRelated.length === 0) return null;
                return (
                  <div className="mb-8">
                    <h3 className="text-lg font-bold text-[#1B2A4A] mb-4 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-[#C41230]" />
                      Related Articles
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {resolvedRelated.map((rel) => (
                        <Link
                          key={rel.href}
                          href={rel.href}
                          className="flex items-start gap-3 p-4 border border-[#E5E7EB] rounded-xl hover:border-[#C41230] hover:bg-[#FFF5F7] transition-colors group"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-[#1B2A4A] text-sm leading-snug group-hover:text-[#C41230] transition-colors line-clamp-2">{rel.title}</p>
                            <p className="text-xs text-[#6B7280] mt-1">{rel.readTime}</p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#C41230] shrink-0 mt-0.5 transition-colors" />
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* CTA Banner */}
              <div className="bg-[#1B2A4A] rounded-xl p-6 md:p-8 text-white text-center">
                <h3 className="text-xl font-bold mb-2">
                  Have Medicare questions?
                </h3>
                <p className="text-white/70 mb-5 text-sm">
                  Our licensed Medicare agents are available to help you find the right coverage.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "blog_post" })}
                    className="flex items-center justify-center gap-2 bg-[#C41230] hover:bg-[#A50E28] text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Call (888) 335-8996
                  </a>
                  <ZipFormModal
                    coverageType="ms"
                    triggerLabel="Compare Rates"
                    triggerClassName="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-colors border border-white/20"              pageSection="blog_post"
                triggerId="compare-plans-blog-post" ctaName="compare_plans_footer" />
                </div>
              </div>
            </article>

            {/* ─── Sticky TOC Sidebar ─── */}
            {article.tableOfContents && article.tableOfContents.length > 0 && (
              <aside className="hidden lg:block w-64 shrink-0 sticky top-28 self-start">
                <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 shadow-sm">
                  <h3 className="text-xs font-bold text-[#6B7280] uppercase tracking-wider mb-4">
                    In This Article
                  </h3>
                  <nav className="space-y-1">
                    {article.tableOfContents.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                          activeSection === item.id
                            ? "bg-[#EFF6FF] text-[#1D4ED8] font-medium"
                            : "text-[#4B5563] hover:bg-[#F5F7FA] hover:text-[#1B2A4A]"
                        }`}
                      >
                        {item.title}
                      </button>
                    ))}
                  </nav>
                </div>

                {/* Sidebar CTA */}
                <div className="mt-4 bg-[#C41230] rounded-xl p-5 text-white text-center">
                  <p className="font-bold text-sm mb-1">Free Medicare Help</p>
                  <p className="text-white/80 text-xs mb-3">
                    Speak with a licensed agent today
                  </p>
                  <a
                    href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() => trackPhoneClick({ phone_number: "(888) 335-8996", page_section: "blog_post" })}
                    className="block bg-white text-[#C41230] font-bold text-sm py-2 rounded-lg hover:bg-white/90 transition-colors"
                  >
                    (888) 335-8996
                  </a>
                </div>
              </aside>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
