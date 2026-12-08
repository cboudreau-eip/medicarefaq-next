"use client";

import { ArrowRight, CheckCircle, Compass, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import ZipFormModal from "@/components/ZipFormModal";
import { trackCtaClick } from "@/lib/analytics";

const JOURNEY_NEW = "/images/journey-new.webp";
const JOURNEY_WORKING = "/images/journey-working.webp";
const JOURNEY_ENROLLED = "/images/journey-enrolled.webp";

interface JourneyLink {
  label: string;
  href: string;
  /** If true, this link opens the ZipFormModal instead of navigating */
  isZipModal?: boolean;
}

const journeyPaths = [
  {
    title: "New to Medicare",
    trackingId: "home-journey-new",
    subtitle: "Turning 65 or Qualifying for the First Time",
    icon: Compass,
    color: "#0D9488",
    image: JOURNEY_NEW,
    links: [
      { label: "Medicare 101 Guide", href: "/medicare-101" },
      { label: "Am I Eligible?", href: "/new-to-medicare/eligibility" },
      { label: "Turning 65 Timeline", href: "/new-to-medicare/turning-65" },
      { label: "What Does it Cost?", href: "/new-to-medicare/costs/" },
      { label: "Medicare 101 Course", href: "/medicare-101-course" },
    ] as JourneyLink[],
    href: "/medicare-101-course",
    isZipModalCard: false,
  },
  {
    title: "Working past 65",
    trackingId: "home-journey-working",
    subtitle: "Balancing Employer Coverage with Medicare",
    icon: Briefcase,
    color: "#D97706",
    image: JOURNEY_WORKING,
    links: [
      { label: "Medicare & Employer Coverage", href: "/medicare-enrollment/working-past-65" },
      { label: "When to Enroll if Working", href: "/faqs/when-should-you-enroll-in-medicare-if-still-working" },
      { label: "HSA & Medicare Rules", href: "/medicare-enrollment/working-past-65#hsa-rules" },
      { label: "COBRA vs. Medicare", href: "/medicare-enrollment/working-past-65#cobra-vs-medicare" },
      { label: "Retirement Planning Guide", href: "/new-to-medicare/costs/" },
    ] as JourneyLink[],
    href: "/medicare-enrollment/working-past-65",
    isZipModalCard: false,
  },
  {
    title: "Already Enrolled",
    trackingId: "home-journey-compare",
    subtitle: "Reviewing, Switching, or Optimizing Your Plan",
    icon: CheckCircle,
    color: "#4F46E5",
    image: JOURNEY_ENROLLED,
    links: [
      { label: "Compare Your Plan Options", href: "/medicare-supplement-plans/", isZipModal: true },
      { label: "Annual Enrollment Guide", href: "/medicare-enrollment/annual-changes" },
      { label: "Switch Plans: When & How", href: "/medicare-enrollment/how-to-enroll" },
      { label: "Lower Your Costs", href: "/medicare-plans/costs/" },
      { label: "Coverage Gaps to Watch", href: "/faqs" },
    ] as JourneyLink[],
    href: "/medicare-supplement-plans/",
    isZipModalCard: true,
  },
];

export default function JourneySection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 text-[#D97706] font-semibold text-sm mb-3">
            <span className="w-6 h-px bg-[#D97706]" />
            PERSONALIZED GUIDANCE
            <span className="w-6 h-px bg-[#D97706]" />
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-[34px] font-extrabold text-[#1B2A4A] mb-4">
            Where Are You on Your Medicare Journey?
          </h2>
          <p className="text-[#6B7280] text-lg max-w-2xl mx-auto">
            Everyone's situation is different. Choose the path that matches yours and we'll
            guide you through exactly what you need to know.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {journeyPaths.map((path, index) => {
            const Icon = path.icon;
            return (
              <motion.div
                key={path.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group border border-[#E5E7EB] rounded-xl overflow-hidden hover:shadow-lg hover:shadow-black/5 transition-all duration-200"
              >
                {/* Card header with image */}
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={path.image}
                    alt={path.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center mb-2"
                      style={{ backgroundColor: path.color }}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-white font-bold text-lg leading-tight">{path.title}</h3>
                    <div className="w-8 h-px bg-white/40 my-1.5" />
                    <p className="text-white text-sm font-medium drop-shadow-sm">{path.subtitle}</p>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-5">
                  <ul className="space-y-2.5 mb-5">
                    {path.links.map((link) => (
                      <li key={link.label} className="flex items-center gap-2.5">
                        <span
                          className="w-1 h-1 rounded-full shrink-0"
                          style={{ backgroundColor: path.color }}
                        />
                        {link.isZipModal ? (
                          <ZipFormModal
                            coverageType="ms"
                            title="Compare Medicare Plans"
                            subtitle="Enter your ZIP code to compare plans and rates in your area. Free, no obligation."
                            buttonLabel="Compare Plans"
                            pageSection="journey_section"
                            triggerId="compare-plans-journey-1"
                            trackingId="home-journey-compare-link"
                            trigger={
                              <span className="text-sm text-[#4B5563] hover:text-[#1B2A4A] transition-colors cursor-pointer">
                                {link.label}
                              </span>
                            }
                          />
                        ) : (
                          <Link
                            href={link.href}
                            onClick={() => trackCtaClick({ button_label: link.label, destination: link.href, page_section: "journey_section" })}
                            className="text-sm text-[#4B5563] hover:text-[#1B2A4A] transition-colors"
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                  {path.isZipModalCard ? (
                    <ZipFormModal
                      coverageType="ms"
                      title="Compare Medicare Plans"
                      subtitle="Enter your ZIP code to compare plans and rates in your area. Free, no obligation."
                      buttonLabel="Compare Plans"
                      pageSection="journey_section"
                      triggerId="compare-plans-journey-2"
                      trackingId="home-journey-compare"
                      trigger={
                        <span
                          className="inline-flex items-center gap-1.5 font-semibold text-sm cursor-pointer group-hover:gap-2.5 transition-all duration-150"
                          style={{ color: path.color }}
                        >
                          Compare Plans Now
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      }
                    />
                  ) : (
                    <Link
                      href={path.href}
                      data-track-button={path.trackingId}
                      onClick={() => trackCtaClick({ button_label: "Explore this Path", destination: path.href, page_section: "journey_section" })}
                      className="inline-flex items-center gap-1.5 font-semibold text-sm group-hover:gap-2.5 transition-all duration-150"
                      style={{ color: path.color }}
                    >
                      Explore This Path
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
