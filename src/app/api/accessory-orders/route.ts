import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import {
  createAccessoryOrder,
  getAccessoryOrdersByUser,
} from "@/lib/store";
import type { CartItem } from "@/lib/types";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const orders = await getAccessoryOrdersByUser(session.user.id);
  return NextResponse.json(orders);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const b = await req.json();
    const items: CartItem[] = Array.isArray(b.items) ? b.items : [];
    const total = items.reduce((n, i) => n + i.price * i.qty, 0);
    const order = await createAccessoryOrder({
      userId: session.user.id,
      userEmail: session.user.email ?? "",
      userName: session.user.name ?? "",
      items,
      total,
      phone: b.phone,
      address: b.address,
      city: b.city,
    });
    return NextResponse.json(order, { status: 201 });
  } catch (e) {
    console.error("Create accessory order failed:", e);
    return NextResponse.json(
      { error: "Could not save order. The database may not be configured." },
      { status: 503 }
    );
  }
}
