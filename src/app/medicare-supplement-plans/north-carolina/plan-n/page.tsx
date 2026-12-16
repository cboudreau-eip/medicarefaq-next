import type { Metadata } from "next";
import StatePlanN, { planMetadata } from "@/components/StatePlanN";
import data from "@/data/plan-n/north-carolina.json";

export const metadata: Metadata = planMetadata(data);

export default function Page() {
  return <StatePlanN data={data}/>;
}
