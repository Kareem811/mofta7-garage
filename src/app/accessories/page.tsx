import { getAccessories } from "@/lib/store";
import { AccessoriesView } from "@/components/AccessoriesView";

export default function AccessoriesPage() {
  return <AccessoriesView accessories={getAccessories()} />;
}
