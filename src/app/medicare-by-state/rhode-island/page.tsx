import StateMedicareHub, { stateHubMetadata } from "@/components/StateMedicareHub";
import data from "@/data/state-hubs/rhode-island.json";
export const metadata = stateHubMetadata(data);
export default function Page() { return <StateMedicareHub data={data} />; }
