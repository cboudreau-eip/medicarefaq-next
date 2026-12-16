"use client";

import ZipFormModal from "@/components/ZipFormModal";
import { trackPhoneClick } from "@/lib/analytics";

export default function MedigapQuote({ slug, name, abbr, letter, position }: {
  slug: string; name: string; abbr: string; letter: "N" | "G"; position: "hero" | "mid" | "enroll" | "bottom";
}) {
  const section = slug.replace(/-/g, "_") + "_plan_" + letter.toLowerCase() + "_" + position;
  return <div className="mt-6 flex flex-wrap items-center gap-5">
    <ZipFormModal coverageType="ms" pageSection={section}
      triggerId={abbr + "-plan-" + letter.toLowerCase() + "-" + position + "-compare"}
      triggerLabel={"Compare " + name + " Plan " + letter + " rates"}
      triggerClassName="rounded-lg bg-teal-700 hover:bg-teal-800 text-white px-6 py-3 font-bold shadow-sm"
      title={"Compare Medicare Supplement plans in " + name}
      subtitle="Enter your ZIP code to get started." />
    {(position === "hero" || position === "bottom") &&
      <a href="tel:+18883358996" data-invoca-phone-number="18883358996" className="invoca-phone font-bold underline underline-offset-4"
        onClick={() => trackPhoneClick({phone_number: "(888) 335-8996", page_section: section})}>
        (888) 335-8996
      </a>}
  </div>;
}
