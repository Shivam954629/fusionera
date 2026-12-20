import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { pool, initDB } from "@/lib/db";
import { sendEmail, emailHeader, emailFooter } from "@/lib/email";
import { rateLimit, clientIp, TOO_MANY } from "@/lib/rateLimit";

// Fixed base URL on purpose: never build reset links from the Host header
// (prevents password-reset poisoning).
const SITE_URL = process.env.SITE_URL || "https://fusiontheera.com";

const GENERIC = {
  success: true,
  message: "If an admin account exists for this email, a password reset link has been sent.",
};

export async function POST(req: NextRequest) {
  try {
    if (!(await rateLimit(`admin-forgot-ip:${clientIp(req)}`, 5, 3600)))
      return NextResponse.json(TOO_MANY, { status: 429 });

    const body = await req.json().catch(() => ({}));
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });

    if (!(await rateLimit(`admin-forgot-email:${email}`, 3, 3600)))
      return NextResponse.json(TOO_MANY, { status: 429 });

    await initDB();
    const res = await pool.query(
      `SELECT id, username FROM admins WHERE LOWER(email) = $1 LIMIT 1`,
      [email],
    );
    const admin = res.rows[0];

    // Always answer the same way so this can't be used to discover admin emails.
    if (!admin) return NextResponse.json(GENERIC);

    const token = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    await pool.query(`DELETE FROM admin_reset_tokens WHERE admin_id = $1`, [admin.id]);
    await pool.query(
      `INSERT INTO admin_reset_tokens (admin_id, token_hash, expires_at) VALUES ($1, $2, NOW() + INTERVAL '1 hour')`,
      [admin.id, tokenHash],
    );

    const link = `${SITE_URL}/admin/reset-password?token=${token}`;
    await sendEmail({
      to: email,
      subject: "Reset your Fusion The Era admin password",
      html: `
        <div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);">
          ${emailHeader("Reset your password", "Fusion The Era Admin Panel")}
          <div style="background:#fff;padding:28px 32px;text-align:center;">
            <p style="color:#374151;font-size:14px;line-height:1.6;margin:0 0 20px;">
              We received a request to reset the password for the admin account
              <strong>${admin.username}</strong>. Click the button below to choose a new password.
            </p>
            <a href="${link}" style="display:inline-block;background:#e84030;color:#fff;text-decoration:none;font-weight:bold;font-size:14px;padding:14px 28px;border-radius:10px;">Reset Password</a>
            <p style="color:#6b7280;font-size:12px;line-height:1.6;margin:22px 0 0;">
              This link is valid for <strong>1 hour</strong> and can be used once.<br/>
              If you did not request this, you can safely ignore this email.
            </p>
          </div>
          ${emailFooter()}
        </div>
      `,
    });

    return NextResponse.json(GENERIC);
  } catch (err) {
    console.error("Admin forgot-password error:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Could not process the request. Please try again." }, { status: 500 });
  }
}
