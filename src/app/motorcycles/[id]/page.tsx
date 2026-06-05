import { notFound } from "next/navigation";
import { getMotorcycle } from "@/lib/store";
import { BikeDetails } from "@/components/BikeDetails";

export default async function MotorcycleDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const bike = getMotorcycle(id);
  if (!bike) notFound();
  return <BikeDetails bike={bike} />;
}
