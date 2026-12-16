import ZipFormModal from "@/components/ZipFormModal";
import { Stethoscope, Pill, Store, FileText, Info, ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import JourneySection from "@/components/JourneySection";
import GuideCta from "@/components/GuideCta";
import TopicSection from "@/components/TopicSection";
import ZipFinderSection from "@/components/ZipFinderSection";
import ResourcesSection from "@/components/ResourcesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";


const checks = [
  { title: "Confirm your doctors", icon: Stethoscope, text: <>Check your plan’s provider directory and contact your doctors to <strong className="font-semibold text-[#1B2A4A]">confirm participation for 2027.</strong></> },
  { title: "Review your prescriptions", icon: Pill, text: <>Check your <strong className="font-semibold text-[#1B2A4A]">medication names and doses</strong> against your plan’s drug list, including any coverage requirements.</> },
  { title: "Check your pharmacy", icon: Store, text: <>Confirm your pharmacy’s <strong className="font-semibold text-[#1B2A4A]">network status</strong> and compare the costs listed for your prescriptions.</> },
  { title: "Review your plan documents", icon: FileText, text: <>Review your <strong className="font-semibold text-[#1B2A4A]">coverage confirmation, effective date and member ID card.</strong> Contact your plan if anything is missing or unclear.</> },
];

export default function Ready2027HomePage() {
  return <div className="min-h-screen flex flex-col">
    <SiteHeader announcement={false} />
    <main className="flex-1">
      <HeroSection prioritizeImage desktopSrcSet="/images/hero-ready-2027-1024.webp 1024w, /images/hero-ready-2027-1440.webp 1440w, /images/hero-ready-2027-1774.webp 1774w" mobileImage="/images/hero-ready-2027-mobile.webp" aepPreview tallerPreview backgroundImage="/images/hero-ready-2027.webp" headline="Start 2027 With Confidence in Your Medicare Coverage." description="Review your doctors, prescriptions, pharmacy, and plan documents before January. We’ll help you understand what to check and where to get answers." primaryCta={{ label: "Review My Next Steps", href: "#2027-checklist", id: "ready-2027-hero-next-steps" }} />
      <section id="2027-checklist" className="bg-[#F8FAFC] py-12 md:py-16 scroll-mt-[220px]">
        <div className="container">
          <p className="text-sm font-bold uppercase tracking-wider text-[#0D9488] mb-3">Get ready for 2027</p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1B2A4A] mb-4">Four things to check before January</h2>
          <p className="max-w-3xl text-slate-600 mb-8">Whether you kept your plan or chose new coverage, take a few minutes to confirm the details for the year ahead.</p>
          <ol className="grid list-none p-0 sm:grid-cols-2 lg:grid-cols-4 gap-5" aria-label="2027 coverage preparation checklist">
            {checks.map(({ title, icon: Icon, text }, index) => (
              <li key={title} className="rounded-xl border border-slate-200 border-t-[3px] border-t-[#0D9488] bg-white p-6 shadow-[0_4px_16px_rgba(27,42,74,0.06)]">
                <div className="relative mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E6F7F4] text-[#0B7C72]" aria-hidden="true">
                  <Icon className="h-7 w-7" strokeWidth={1.75} />
                  <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#1B2A4A] text-xs font-bold text-white">{index + 1}</span>
                </div>
                <h3 className="text-lg font-bold text-[#1B2A4A] mb-3">{title}</h3>
                <p className="text-slate-600 leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
          <aside aria-labelledby="2027-enrollment-help" className="mt-6 flex flex-col gap-5 rounded-xl border border-[#CFE1F6] bg-[#EFF6FF] p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-6 w-6 shrink-0 text-[#214172]" aria-hidden="true" />
              <div>
                <h3 id="2027-enrollment-help" className="font-bold text-[#1B2A4A]">Need to make a change after Annual Enrollment?</h3>
                <p className="mt-1 text-slate-600">Check whether a Special Enrollment Period applies to your situation.</p>
              </div>
            </div>
            <ZipFormModal coverageType="ms" trackingId="ready-2027-special-enrollment" pageSection="ready_2027_special_enrollment" triggerLabel="Check Special Enrollment Options"
              trigger={<button type="button" id="ready-2027-special-enrollment" className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B7C72] px-5 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-[#09675F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B7C72] sm:w-auto lg:shrink-0">
                Check Special Enrollment Options <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>}
            />
          </aside>
        </div>
      </section>
      {/* Keep the content server-rendered. Reserve space until sections approach the viewport. */}
      <div className="home-deferred [--reserve:1625px] md:[--reserve:795px] lg:[--reserve:754px]">
        <JourneySection />
      </div>
      <div className="container py-8"><GuideCta variant="medicare" /></div>
      <div className="home-deferred [--reserve:2070px] sm:[--reserve:1700px] md:[--reserve:1384px] lg:[--reserve:1244px] xl:[--reserve:1161px]">
        <TopicSection />
        <ZipFinderSection />
      </div>
      <div className="home-deferred [--reserve:1125px] sm:[--reserve:984px] md:[--reserve:709px] lg:[--reserve:630px]">
        <ResourcesSection />
      </div>
      <div className="home-deferred [--reserve:1892px] sm:[--reserve:1575px] md:[--reserve:1165px] lg:[--reserve:960px]">
        <TestimonialsSection />
      </div>
      <CTABanner />
    </main>
    <Footer />
  </div>;
}
