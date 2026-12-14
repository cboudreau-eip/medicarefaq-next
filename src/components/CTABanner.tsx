"use client";

import { Phone, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import ZipFormModal from "@/components/ZipFormModal";
import { trackPhoneClick } from "@/lib/analytics";

export default function CTABanner() {
  return (
    <section className="bg-[#C41230]">
      <div className="container py-10 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-extrabold text-white mb-2">
              Need help choosing the right plan?
            </h2>
            <p className="text-white/80 text-base">
              Our licensed agents are available to answer your questions. No
              obligation, no pressure.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              data-track-button="home-bottom-call" href="tel:+18883358996"  data-invoca-phone-number="18883358996"
              onClick={() =>
                trackPhoneClick({
                  phone_number: "(888) 335-8996",
                  page_section: "cta_banner",
                })
              }
              className="invoca-phone inline-flex items-center gap-2 bg-white text-[#C41230] font-bold px-6 py-3.5 rounded-lg transition-all duration-150 hover:bg-white/90 shadow-lg"
            >
              <Phone className="w-4 h-4" />
              Call Us Now
            </a>
            <ZipFormModal
              coverageType="ms"
              title="Get Started Online"
              subtitle="Enter your ZIP code to compare plans and rates in your area. Free, no obligation."
              buttonLabel="Compare Plans"
              pageSection="cta_banner"
              triggerId="compare-plans-cta-banner" ctaName="get_started_online"
              trackingId="home-bottom-online"
              trigger={
                <button id="get-started-online" className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-bold px-6 py-3.5 rounded-lg transition-all duration-150 border border-white/30">
                  Get Started Online
                  <ArrowRight className="w-4 h-4" />
                </button>
              }
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
