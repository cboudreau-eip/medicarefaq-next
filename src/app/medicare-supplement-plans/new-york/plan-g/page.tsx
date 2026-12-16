import type { Metadata } from "next";
import StateMedigap, { planMetadata } from "@/components/StatePlanN";
import data from "@/data/plan-g/new-york.json";

export const metadata: Metadata = planMetadata(data, "G");

export default function Page() {
  return <StateMedigap data={data} letter="G"/>;
}
