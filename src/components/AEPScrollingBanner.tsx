import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { aepBannerContent, type AEPBannerStage } from "@/components/AEPStickyBanner";
import styles from "./AEPScrollingBanner.module.css";

export default function AEPScrollingBanner({ stage }: { stage: AEPBannerStage }) {
  const { message, cta } = aepBannerContent[stage];

  return (
    <aside aria-label="Medicare Annual Enrollment announcement" className="border-t border-white/20 bg-[#214172] text-white">
      <div className="flex min-h-14 items-center px-4 py-2 sm:px-6 lg:px-8">
        <Link
          id="aep-scrolling-specialist"
          data-track-button="aep-scrolling-specialist"
          href="/contact/"
          aria-label={`${message}. ${cta}`}
          className={styles.track}
        >
          <span className={styles.message} aria-hidden="true">
            <CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>{message}</span>
            <span className="underline underline-offset-2">{cta}</span>
          </span>
        </Link>
      </div>
    </aside>
  );
}
