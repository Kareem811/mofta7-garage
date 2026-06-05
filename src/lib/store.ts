/**
 * Unified, serverless-friendly data layer (server-only).
 *
 * - Catalog (motorcycles, accessories) is read from the bundled db.json — always
 *   available, zero external services, works on Vercel out of the box.
 * - Dynamic data (users, orders, accessory orders) is persisted to:
 *     • Vercel Postgres  → when POSTGRES_URL is set (production on Vercel)
 *     • local db.json    → otherwise (local `npm run dev`)
 *   On Vercel without a database the filesystem is read-only, so writes fail
 *   gracefully (the site still works as a browsable demo).
 */
import "server-only";
import fs from "fs";
import path from "path";
import seed from "../../db.json";
import type {
  Motorcycle,
  Accessory,
  Order,
  AccessoryOrder,
  AppUser,
} from "./types";

const USE_PG = !!process.env.POSTGRES_URL;
const DB_FILE = path.join(process.cwd(), "db.json");

type UserRow = AppUser & { password: string };

// ---------------------------------------------------------------- catalog
export function getMotorcycles(): Motorcycle[] {
  return seed.motorcycles as unknown as Motorcycle[];
}
export function getMotorcycle(id: string): Motorcycle | null {
  return (
    (seed.motorcycles as unknown as Motorcycle[]).find((m) => m.id === id) ??
    null
  );
}
export function getAccessories(): Accessory[] {
  return seed.accessories as unknown as Accessory[];
}

// ----------------------------------------------------------- file backend
function readFileDb(): {
  users: UserRow[];
  orders: Order[];
  accessoryOrders: AccessoryOrder[];
} {
  try {
    const raw = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
    return {
      users: raw.users ?? [],
      orders: raw.orders ?? [],
      accessoryOrders: raw.accessoryOrders ?? [],
    };
  } catch {
    // Bundled fallback (e.g. read-only FS on Vercel without a DB)
    return {
      users: (seed.users as unknown as UserRow[]) ?? [],
      orders: (seed.orders as unknown as Order[]) ?? [],
      accessoryOrders: (seed.accessoryOrders as unknown as AccessoryOrder[]) ?? [],
    };
  }
}

function writeFileDb(patch: Partial<{
  users: UserRow[];
  orders: Order[];
  accessoryOrders: AccessoryOrder[];
}>) {
  const raw = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  fs.writeFileSync(DB_FILE, JSON.stringify({ ...raw, ...patch }, null, 2));
}

const newId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// -------------------------------------------------------- postgres backend
let schemaReady: Promise<void> | null = null;
async function ensureSchema() {
  if (!schemaReady) {
    schemaReady = (async () => {
      const { sql } = await import("@vercel/postgres");
      await sql`CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        phone TEXT,
        password TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT now()
      )`;
      await sql`CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        data JSONB NOT NULL,
        created_at TIMESTAMPTZ DEFAULT now()
      )`;
      await sql`CREATE TABLE IF NOT EXISTS accessory_orders (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        data JSONB NOT NULL,
        created_at TIMESTAMPTZ DEFAULT now()
      )`;
    })();
  }
  return schemaReady;
}

// ------------------------------------------------------------------ users
export async function findUserByEmail(email: string): Promise<UserRow | null> {
  if (USE_PG) {
    await ensureSchema();
    const { sql } = await import("@vercel/postgres");
    const { rows } = await sql`SELECT * FROM users WHERE email = ${email} LIMIT 1`;
    if (!rows[0]) return null;
    const u = rows[0];
    return {
      id: u.id,
      name: u.name,
      email: u.email,
      phone: u.phone,
      password: u.password,
      createdAt: u.created_at,
    };
  }
  return readFileDb().users.find((u) => u.email === email) ?? null;
}

export async function createUser(input: {
  name: string;
  email: string;
  phone?: string;
  password: string;
}): Promise<AppUser> {
  const id = newId();
  const createdAt = new Date().toISOString();
  if (USE_PG) {
    await ensureSchema();
    const { sql } = await import("@vercel/postgres");
    await sql`INSERT INTO users (id, name, email, phone, password, created_at)
      VALUES (${id}, ${input.name}, ${input.email}, ${input.phone ?? ""}, ${input.password}, ${createdAt})`;
  } else {
    const db = readFileDb();
    db.users.push({ id, ...input, phone: input.phone ?? "", createdAt });
    writeFileDb({ users: db.users });
  }
  return { id, name: input.name, email: input.email, phone: input.phone, createdAt };
}

// ----------------------------------------------------------------- orders
export async function createOrder(
  order: Omit<Order, "id" | "createdAt" | "status">
): Promise<Order> {
  const full: Order = {
    ...order,
    id: newId(),
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  if (USE_PG) {
    await ensureSchema();
    const { sql } = await import("@vercel/postgres");
    await sql`INSERT INTO orders (id, user_id, data, created_at)
      VALUES (${full.id}, ${full.userId}, ${JSON.stringify(full)}, ${full.createdAt})`;
  } else {
    const db = readFileDb();
    db.orders.push(full);
    writeFileDb({ orders: db.orders });
  }
  return full;
}

export async function getOrdersByUser(userId: string): Promise<Order[]> {
  if (USE_PG) {
    await ensureSchema();
    const { sql } = await import("@vercel/postgres");
    const { rows } = await sql`SELECT data FROM orders WHERE user_id = ${userId} ORDER BY created_at DESC`;
    return rows.map((r) => r.data as Order);
  }
  return readFileDb()
    .orders.filter((o) => o.userId === userId)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

// ------------------------------------------------------- accessory orders
export async function createAccessoryOrder(
  order: Omit<AccessoryOrder, "id" | "createdAt" | "status">
): Promise<AccessoryOrder> {
  const full: AccessoryOrder = {
    ...order,
    id: newId(),
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  if (USE_PG) {
    await ensureSchema();
    const { sql } = await import("@vercel/postgres");
    await sql`INSERT INTO accessory_orders (id, user_id, data, created_at)
      VALUES (${full.id}, ${full.userId}, ${JSON.stringify(full)}, ${full.createdAt})`;
  } else {
    const db = readFileDb();
    db.accessoryOrders.push(full);
    writeFileDb({ accessoryOrders: db.accessoryOrders });
  }
  return full;
}

export async function getAccessoryOrdersByUser(
  userId: string
): Promise<AccessoryOrder[]> {
  if (USE_PG) {
    await ensureSchema();
    const { sql } = await import("@vercel/postgres");
    const { rows } = await sql`SELECT data FROM accessory_orders WHERE user_id = ${userId} ORDER BY created_at DESC`;
    return rows.map((r) => r.data as AccessoryOrder);
  }
  return readFileDb()
    .accessoryOrders.filter((o) => o.userId === userId)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}
