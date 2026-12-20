import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { pool, initDB } from "@/lib/db";
import { rateLimit, clientIp, TOO_MANY } from "@/lib/rateLimit";

export async function POST(req: NextRequest) {
  try {
    if (!(await rateLimit(`admin-reset-ip:${clientIp(req)}`, 10, 3600)))
      return NextResponse.json(TOO_MANY, { status: 429 });

    const { token, newPassword } = await req.json().catch(() => ({}));
    if (typeof token !== "string" || !/^[a-f0-9]{64}$/.test(token))
      return NextResponse.json({ error: "This reset link is invalid or has expired." }, { status: 400 });
    if (typeof newPassword !== "string" || newPassword.length < 8)
      return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });
    if (newPassword.length > 100)
      return NextResponse.json({ error: "Password is too long." }, { status: 400 });

    await initDB();
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    // Atomically consume the token so it can only be used once.
    const used = await pool.query(
      `UPDATE admin_reset_tokens SET used = TRUE
       WHERE token_hash = $1 AND used = FALSE AND expires_at > NOW()
       RETURNING admin_id`,
      [tokenHash],
    );
    if (used.rows.length === 0)
      return NextResponse.json({ error: "This reset link is invalid or has expired." }, { status: 400 });

    const adminId = used.rows[0].admin_id;
    const hash = await bcrypt.hash(newPassword, 10);
    await pool.query(`UPDATE admins SET password_hash = $1 WHERE id = $2`, [hash, adminId]);
    await pool.query(`DELETE FROM admin_reset_tokens WHERE admin_id = $1`, [adminId]);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Admin reset-password error:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Could not reset the password. Please try again." }, { status: 500 });
  }
}
