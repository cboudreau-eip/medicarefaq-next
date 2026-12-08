import type { Metadata } from "next";
import Ready2027HomePage from "@/components/Ready2027HomePage";

export const metadata: Metadata = {
  title: "Get Ready for 2027 | Homepage Preview",
  description: "Review preview of MedicareFAQ’s post-enrollment homepage.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function Homepage2027Preview() {
  return <Ready2027HomePage />;
}
