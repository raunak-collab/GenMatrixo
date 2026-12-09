import pg from "pg";
const { Pool } = pg;
const connectionString = process.env.DATABASE_URL;
if (!connectionString)
  console.warn(
    "DATABASE_URL is not set. Contact submissions will return a service error until configured.",
  );
export const pool = new Pool({
  connectionString,
  ssl: process.env.PGSSL === "true" ? { rejectUnauthorized: false } : undefined,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});
pool.on("error", (err) =>
  console.error("Unexpected PostgreSQL pool error:", err.message),
);
