/**
 * Client-side API helpers. These call the app's own Next.js route handlers
 * with relative URLs, so they work both locally and on Vercel with no
 * external base URL. Catalog reads happen server-side via `@/lib/store`.
 */
import type { Order, AccessoryOrder, CartItem } from "./types";

export async function createOrder(input: {
  motorcycleId: string;
  motorcycleBrand: string;
  motorcycleModel: string;
  color: string;
  price: number;
  phone: string;
  address: string;
  city: string;
}): Promise<Order> {
  const res = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Failed to create order");
  return res.json();
}

export async function getUserOrders(): Promise<Order[]> {
  const res = await fetch("/api/orders", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch orders");
  return res.json();
}

export async function createAccessoryOrder(input: {
  items: CartItem[];
  total: number;
  phone: string;
  address: string;
  city: string;
}): Promise<AccessoryOrder> {
  const res = await fetch("/api/accessory-orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Failed to create accessory order");
  return res.json();
}

export async function getUserAccessoryOrders(): Promise<AccessoryOrder[]> {
  const res = await fetch("/api/accessory-orders", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch accessory orders");
  return res.json();
}
