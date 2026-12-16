"use client";

import { ArrowRight, Star, MapPin, Users, FileCheck } from "lucide-react";
import Link from "next/link";

import ZipFormModal from "@/components/ZipFormModal";
import { trackCtaClick } from "@/lib/analytics";

const trustItems = [
  { icon: Star, label: "BBB a+ Rated", sublabel: "Since 2015" },
  { icon: MapPin, label: "Licensed in All 50 States", sublabel: "Full National Coverage" },
  { icon: Users, label: "2,000,000+ Americans Helped", sublabel: "Medicare Guidance" },
  { icon: FileCheck, label: "Editorially Reviewed", sublabel: "By Medicare Professionals" },

];

const HERO_BG = "/images/hero-bg.webp";
const AEP_TEST_HERO_BG = "/images/hero-aep-couple.jpg";

export default function HeroSection({ headline, aepPreview = false, description, primaryCta, prioritizeImage = false, mobileImage, desktopSrcSet, backgroundImage, tallerPreview = false }: { headline?: string; aepPreview?: boolean; description?: string; prioritizeImage?: boolean; mobileImage?: string; desktopSrcSet?: string; backgroundImage?: string; tallerPreview?: boolean; primaryCta?: { label: string; href: string; id: string } } = {}) {
  const mobileMedia = "(max-width: 639px)"
  const imageSrc = backgroundImage ?? (aepPreview ? AEP_TEST_HERO_BG : HERO_BG)
  const image = (
    <img
      fetchPriority={prioritizeImage ? "high" : undefined}
      src={imageSrc}
      srcSet={desktopSrcSet}
      sizes={desktopSrcSet ? "max(100vw, 974px)" : undefined}
      alt=""
      className={`w-full h-full object-cover ${backgroundImage ? "object-[75%_center] md:object-center" : aepPreview ? "object-[35%_center] md:object-center" : ""}`}
    />
  )
  return (
    <section className="relative overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        {mobileImage ? (
          <>
            {prioritizeImage && (
              <>
                <link rel="preload" as="image" media={mobileMedia} href={mobileImage} fetchPriority="high" />
                <link rel="preload" as="image" media="(min-width: 640px)" href={imageSrc} imageSrcSet={desktopSrcSet} imageSizes={desktopSrcSet ? "max(100vw, 974px)" : undefined} fetchPriority="high" />
              </>
            )}
            <picture className="block w-full h-full">
              <source media={mobileMedia} srcSet={mobileImage} />
              {image}
            </picture>
          </>
        ) : image}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B2A4A]/95 via-[#1B2A4A]/80 to-[#1B2A4A]/40" />
      </div>
      {/* Content */}
      <div className={`container relative z-10 pt-14 pb-6 md:pt-20 md:pb-8 ${aepPreview ? "min-h-[629px] sm:min-h-[410px] md:min-h-[487px]" : ""}`}>
        <div className="max-w-3xl">
          <div>
            <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white/90 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
              Trusted by 2,000,000+ Americans nationwide
            </span>
          </div>
          <h1
            className={`${aepPreview ? "text-[38px] md:text-[44px] lg:text-[50px] lg:w-[850px]" : `text-3xl md:text-4xl ${headline ? "lg:text-[42px]" : "lg:text-[50px]"}`} font-extrabold text-white leading-[1.15] mb-5`}
          >
            {headline ?? (
              <>
                Understanding Medicare
                <br />
                <span className="text-white" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.35)' }}>Doesn&apos;t Have to be Confusing.</span>
              </>
            )}
          </h1>
          <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
            {description ?? (aepPreview ? (
              <>
                Review your Medicare Advantage and Part D options for 2027 before Annual
                Enrollment ends December 7.
              </>
            ) : (
              <>
                Whether you&apos;re approaching 65, still working, or already enrolled, we&apos;ll
                help you understand your options with clear, unbiased guidance.
              </>
            ))}
          </p>
          {aepPreview && (
            <div>
              <Link
                id={primaryCta?.id ?? "aep-hero-options"}
                data-track-button={primaryCta?.id ?? "aep-hero-options"}
                href={primaryCta?.href ?? "/medicare-open-enrollment/"}
                onClick={() => trackCtaClick({ button_label: primaryCta?.label ?? "Learn About Your Options", destination: primaryCta?.href ?? "/medicare-open-enrollment/", page_section: "hero" })}
                className="inline-flex items-center justify-center rounded-lg bg-[#F97316] px-6 py-3.5 font-bold text-white shadow-lg transition-colors hover:bg-[#EA580C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {primaryCta?.label ?? "Learn About Your Options"}
              </Link>
            </div>
          )}
          {/* 3 journey buttons */}
          {!aepPreview && (
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/medicare-101-course"
              onClick={() => trackCtaClick({ button_label: "I'm New to Medicare", destination: "/medicare-101-course", page_section: "hero" })}
              className="group inline-flex items-center justify-between gap-3 bg-[#0D9488] hover:bg-[#0B7C72] text-white font-bold px-5 py-3.5 rounded-lg transition-all duration-150 shadow-lg shadow-[#0D9488]/25 text-sm flex-1"
            >
              <div className="flex flex-col">
                <span className="font-bold text-white text-[15px] leading-tight">I&apos;m New to Medicare</span>
                <span className="hidden md:block w-full h-px bg-white/30 my-1" />
                <span className="hidden md:block text-xs text-white font-normal leading-tight">Start the free course</span>
              </div>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </Link>
            <Link
              href="/medicare-enrollment/working-past-65"
              onClick={() => trackCtaClick({ button_label: "Working past 65", destination: "/medicare-enrollment/working-past-65", page_section: "hero" })}
              className="group inline-flex items-center justify-between gap-3 bg-[#D97706] hover:bg-[#B45309] text-white font-bold px-5 py-3.5 rounded-lg transition-all duration-150 shadow-lg shadow-[#D97706]/25 text-sm flex-1"
            >
              <div className="flex flex-col">
                <span className="font-bold text-white text-[15px] leading-tight">Working Past 65</span>
                <span className="hidden md:block w-full h-px bg-white/30 my-1" />
                <span className="hidden md:block text-xs text-white font-normal leading-tight">Still have employer coverage</span>
              </div>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </Link>
            <ZipFormModal
              coverageType="ms"
              title="Compare Medicare Plans"
              subtitle="Enter your ZIP code to compare plans and rates in your area. Free, no obligation."
              buttonLabel="Compare Plans"
              pageSection="hero"
              triggerId="get-started-free-hero"
              trigger={
                <button className="group inline-flex items-center justify-between gap-3 bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white font-bold px-5 py-3.5 rounded-lg transition-all duration-150 border border-white/20 text-sm flex-1 w-full">
                  <div className="flex flex-col text-left">
                    <span className="font-bold text-white text-[15px] leading-tight">Already Enrolled</span>
                    <span className="hidden md:block w-full h-px bg-white/30 my-1" />
                    <span className="hidden md:block text-xs text-white font-normal leading-tight">Want to compare or switch</span>
                  </div>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform shrink-0" />
                </button>
              }
            />
          </div>
          )}
        </div>
      </div>
      {/* Trust bar: the preview adds 15% of the measured hero height at each breakpoint. */}
      <div
        className={`relative z-10 ${tallerPreview ? "mt-[161.2px] sm:mt-[127.4px] md:mt-[136px] lg:mt-[128.8px]" : "mt-10"} bg-[#0F1C35]/80 backdrop-blur-sm border-t border-white/10`}
      >
        <div className="container py-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#0D9488]" />
                  </div>
                  <div>
                    <span className="font-bold text-white text-xs block leading-tight">
                      {item.label}
                    </span>
                    <span className="text-[10px] text-white/55 block">{item.sublabel}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
