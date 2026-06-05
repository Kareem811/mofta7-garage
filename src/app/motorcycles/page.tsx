import { getMotorcycles } from "@/lib/store";
import { BikesBrowser } from "@/components/BikesBrowser";

export default async function MotorcyclesPage({
  searchParams,
}: {
  searchParams: Promise<{ brand?: string }>;
}) {
  const { brand } = await searchParams;

  return (
    <div className="container-page py-8">
      <BikesBrowser bikes={getMotorcycles()} initialBrand={brand ?? ""} />
    </div>
  );
}
