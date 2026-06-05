/**
 * Initialises the Vercel Postgres database: creates tables and seeds the
 * demo user. Run AFTER you have a Postgres database connected.
 *
 *   1) Local:   vercel env pull .env.local   (pulls POSTGRES_URL from Vercel)
 *               npm run db:init
 *   2) Or set POSTGRES_URL in your environment, then: npm run db:init
 *
 * Demo login after seeding:  demo@mofta7.com / 123456
 */
import { readFileSync } from "fs";

// Load .env.local if present (Node >= 20.6)
try {
  process.loadEnvFile(".env.local");
} catch {
  /* env already provided */
}

if (!process.env.POSTGRES_URL) {
  console.error(
    "✗ POSTGRES_URL is not set. Run `vercel env pull .env.local` first, or set POSTGRES_URL."
  );
  process.exit(1);
}

const { sql } = await import("@vercel/postgres");

async function main() {
  console.log("Creating tables...");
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

  // Seed demo user from db.json (if any)
  const db = JSON.parse(readFileSync("db.json", "utf8"));
  for (const u of db.users ?? []) {
    await sql`INSERT INTO users (id, name, email, phone, password, created_at)
      VALUES (${String(u.id)}, ${u.name}, ${u.email}, ${u.phone ?? ""}, ${u.password}, ${u.createdAt ?? new Date().toISOString()})
      ON CONFLICT (email) DO NOTHING`;
    console.log(`  seeded user: ${u.email}`);
  }

  console.log("✓ Database initialised.");
}

main().catch((e) => {
  console.error("Failed:", e);
  process.exit(1);
});
