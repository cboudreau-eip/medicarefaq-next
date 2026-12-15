"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import AEPScrollingBanner from "@/components/AEPScrollingBanner";
import type { AEPBannerStage } from "@/components/AEPStickyBanner";
import MenuTestTwoHeader from "@/components/MenuTestTwoHeader";
import MegaMenu from "@/components/MegaMenu";
import MobileNav from "@/components/MobileNav";
import { AEP_END, getAEPHomepageStage } from "@/lib/aep-homepage";

export default function SiteHeader({ stage, announcement }: { stage?: AEPBannerStage; announcement?: ReactNode }) {
  const headerRef = useRef<HTMLDivElement>(null);
  const [scheduledStage, setScheduledStage] = useState<AEPBannerStage | null>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    // ResizeObserver delivers the initial measurement after layout. Reading
    // geometry here synchronously would force layout during hydration.
    const observer = new ResizeObserver(([entry]) => {
      const height = entry.borderBoxSize?.[0]?.blockSize ?? header.getBoundingClientRect().height;
      const root = document.documentElement.style;
      if (root.getPropertyValue("--site-header-height") !== height + "px") {
        root.setProperty("--site-header-height", height + "px");
      }
    });
    observer.observe(header, { box: "border-box" });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Explicit stages keep the homepage preview reproducible. Static public
    // pages use the current Eastern date, rather than freezing the build date.
    if (stage !== undefined || announcement != null || Date.now() >= AEP_END) return;
    const updateStage = () => setScheduledStage(getAEPHomepageStage());
    updateStage();
    const timer = window.setInterval(updateStage, 60_000);
    return () => window.clearInterval(timer);
  }, [stage, announcement]);

  const activeStage = stage ?? scheduledStage;

  return (
    <div ref={headerRef} data-site-header className="sticky top-0 z-50 bg-white shadow-sm">
      {announcement ?? (activeStage && <AEPScrollingBanner stage={activeStage} />)}
      <header className="hidden lg:block">
        <MenuTestTwoHeader />
        <MegaMenu lightWithCta searchVariant />
      </header>
      <header className="lg:hidden">
        <MobileNav />
      </header>
    </div>
  );
}
