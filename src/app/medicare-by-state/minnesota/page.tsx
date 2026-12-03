import StateMedicareHub, { stateHubMetadata } from "@/components/StateMedicareHub";
import data from "@/data/state-hubs/minnesota.json";
export const metadata = stateHubMetadata(data);
export default function Page() { return <StateMedicareHub data={data} />; }
