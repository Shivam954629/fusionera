import { NextRequest } from "next/server";
import { pool } from "@/lib/db";

let tableReady: Promise<unknown> | null = null;
function ensureTable() {
  if (!tableReady) {
    tableReady = pool
      .query(
        `CREATE TABLE IF NOT EXISTS rate_limits (
           key TEXT PRIMARY KEY,
           count INTEGER NOT NULL DEFAULT 0,
           window_start TIMESTAMPTZ NOT NULL DEFAULT NOW()
         )`,
      )
      .catch((e) => {
        tableReady = null;
        throw e;
      });
  }
  return tableReady;
}

export function clientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

/**
 * Fixed-window limiter backed by Postgres (works across serverless instances).
 * Returns true if the request is ALLOWED. Fails open if the DB errors, so a
 * limiter problem never takes the site down.
 */
export async function rateLimit(
  key: string,
  max: number,
  windowSec: number,
): Promise<boolean> {
  try {
    await ensureTable();
    const res = await pool.query(
      `INSERT INTO rate_limits (key, count, window_start) VALUES ($1, 1, NOW())
       ON CONFLICT (key) DO UPDATE SET
         count = CASE WHEN rate_limits.window_start < NOW() - ($2 || ' seconds')::interval THEN 1 ELSE rate_limits.count + 1 END,
         window_start = CASE WHEN rate_limits.window_start < NOW() - ($2 || ' seconds')::interval THEN NOW() ELSE rate_limits.window_start END
       RETURNING count`,
      [key, String(windowSec)],
    );
    return res.rows[0].count <= max;
  } catch (err) {
    console.error("rateLimit error (failing open):", err);
    return true;
  }
}

export const TOO_MANY = { error: "Too many attempts. Please wait a few minutes and try again." };
