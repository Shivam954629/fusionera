import crypto from "node:crypto";

// Never fall back to a known, hard-coded secret. If JWT_SECRET is missing in
// production we use a random per-process secret instead: nobody can forge
// tokens, sessions just won't survive across instances/restarts until
// JWT_SECRET is configured.
function resolveSecret(): string {
  const fromEnv = process.env.JWT_SECRET;
  if (fromEnv && fromEnv.length >= 16) return fromEnv;
  if (process.env.NODE_ENV === "production") {
    console.error(
      "[security] JWT_SECRET is missing or shorter than 16 chars — using a random ephemeral secret. Set JWT_SECRET in your environment variables.",
    );
    return crypto.randomBytes(48).toString("hex");
  }
  return fromEnv || "dev_only_secret_not_for_production";
}

export const JWT_SECRET = resolveSecret();
