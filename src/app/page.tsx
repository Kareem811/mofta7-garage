import { getMotorcycles } from "@/lib/store";
import { HomeView } from "@/components/HomeView";

export default function HomePage() {
  return <HomeView bikes={getMotorcycles()} />;
}
