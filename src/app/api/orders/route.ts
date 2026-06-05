import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createOrder, getOrdersByUser } from "@/lib/store";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const orders = await getOrdersByUser(session.user.id);
  return NextResponse.json(orders);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const b = await req.json();
    const order = await createOrder({
      userId: session.user.id,
      userEmail: session.user.email ?? "",
      userName: session.user.name ?? "",
      motorcycleId: b.motorcycleId,
      motorcycleBrand: b.motorcycleBrand,
      motorcycleModel: b.motorcycleModel,
      color: b.color,
      price: b.price,
      phone: b.phone,
      address: b.address,
      city: b.city,
    });
    return NextResponse.json(order, { status: 201 });
  } catch (e) {
    console.error("Create order failed:", e);
    return NextResponse.json(
      { error: "Could not save order. The database may not be configured." },
      { status: 503 }
    );
  }
}
