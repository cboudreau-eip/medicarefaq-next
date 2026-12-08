import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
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
import styles from "@/components/AEPScrollingBanner.module.css";

export const metadata: Metadata = {
  title: "Get Ready for 2027 | Homepage Preview",
  description: "Review preview of MedicareFAQ’s post-enrollment homepage.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

const checks = [
  { title: "Confirm your doctors", text: "Check your plan’s provider directory and contact your doctors to confirm participation for 2027." },
  { title: "Review your prescriptions", text: "Check your medication names and doses against your plan’s drug list, including any coverage requirements." },
  { title: "Check your pharmacy", text: "Confirm your pharmacy’s network status and compare the costs listed for your prescriptions." },
  { title: "Keep your plan documents handy", text: "Review your coverage confirmation, effective date and member ID card. Contact your plan if anything is missing or unclear." },
];

export default function Homepage2027Preview() {
  const message = "Your 2027 Medicare coverage starts soon. Get prepared.";
  return <div className="min-h-screen flex flex-col">
    <SiteHeader announcement={<aside aria-label="Get ready for 2027 announcement" className="border-t border-white/20 bg-[#214172] text-white">
      <div className="flex min-h-14 items-center px-4 py-2 sm:px-6 lg:px-8">
        <Link id="ready-2027-announcement" data-track-button="ready-2027-announcement" href="#2027-checklist" aria-label={`${message} Review your next steps.`} className={styles.track}>
          <div className={styles.loop} aria-hidden="true">{Array.from({ length: 4 }, (_, index) => <p key={index} className={styles.message}><CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0" /><span>{message}</span><span className="underline underline-offset-2">Review your next steps</span></p>)}</div>
        </Link>
      </div>
    </aside>} />
    <main className="flex-1">
      <HeroSection aepPreview tallerPreview backgroundImage="/images/hero-ready-2027.webp" headline="Start 2027 With Confidence in Your Medicare Coverage." description="Review your doctors, prescriptions, pharmacy, and plan documents before January. We’ll help you understand what to check and where to get answers." primaryCta={{ label: "Review My Next Steps", href: "#2027-checklist", id: "ready-2027-hero-next-steps" }} />
      <section id="2027-checklist" className="bg-[#F8FAFC] py-12 md:py-16 scroll-mt-[220px]">
        <div className="container">
          <p className="text-sm font-bold uppercase tracking-wider text-[#0D9488] mb-3">Get ready for 2027</p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1B2A4A] mb-4">Four things to check before January</h2>
          <p className="max-w-3xl text-slate-600 mb-8">Whether you kept your plan or chose new coverage, take a few minutes to confirm the details for the year ahead.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{checks.map((item, index) => <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-6"><span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0D9488] text-white font-bold mb-4">{index + 1}</span><h3 className="text-lg font-bold text-[#1B2A4A] mb-3">{item.title}</h3><p className="text-slate-600 leading-relaxed">{item.text}</p></div>)}</div>
          <p className="mt-6 text-slate-600">Need to make a change after Annual Enrollment? <Link href="/blog/medicare-special-enrollment-periods/" className="text-[#0D9488] font-semibold underline underline-offset-2">Check whether a Special Enrollment Period applies.</Link></p>
        </div>
      </section>
      <JourneySection />
      <div className="container py-8"><GuideCta variant="medicare" /></div>
      <TopicSection /><ZipFinderSection /><ResourcesSection /><TestimonialsSection /><CTABanner />
    </main>
    <Footer />
  </div>;
}
