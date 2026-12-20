import { NextRequest, NextResponse } from "next/server";
import { pool, initDB } from "@/lib/db";
import { sendEmail, emailHeader, emailFooter } from "@/lib/email";
import { rateLimit, clientIp, TOO_MANY } from "@/lib/rateLimit";
import { setRegSession } from "@/lib/regSession";
import crypto from "node:crypto";

function generateOTP(): string {
  return crypto.randomInt(100000, 1000000).toString();
}

export async function POST(req: NextRequest) {
  try {
    await initDB();
    if (!(await rateLimit(`otp-send-ip:${clientIp(req)}`, 15, 3600)))
      return NextResponse.json(TOO_MANY, { status: 429 });
    const { phone, email, visitorType } = await req.json();

    // ── INTERNATIONAL: email OTP (unchanged) ────────────────────────
    if (visitorType === "international") {
      if (!email)
        return NextResponse.json({ error: "Email address is required." }, { status: 400 });
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        return NextResponse.json({ error: "Invalid email address." }, { status: 400 });

      if (!(await rateLimit(`otp-send-email:${String(email).toLowerCase()}`, 3, 600)))
        return NextResponse.json(TOO_MANY, { status: 429 });

      const otp = generateOTP();
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

      await pool.query(
        `INSERT INTO otps (phone_number, otp, expires_at) VALUES ($1, $2, $3)`,
        [email, otp, expiresAt],
      );

      await sendEmail({
        to: email,
        subject: "Your Fusion The Era OTP",
        html: `
          <div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);">
            ${emailHeader("Visitor Registration", "Email verification for Fusion The Era 2027")}
            <div style="background:#fff;padding:32px;">
              <p style="color:#6b7280;font-size:14px;margin:0 0 20px;text-align:center;">Your One-Time Password:</p>
              <div style="background:linear-gradient(135deg,#110c41,#1a1560);border-radius:12px;padding:20px;text-align:center;margin-bottom:20px">
                <p style="color:#8cecff;font-size:12px;letter-spacing:0.2em;margin:0 0 8px;text-transform:uppercase">One-Time Password</p>
                <p style="color:#fff;font-size:36px;font-weight:900;letter-spacing:0.3em;margin:0">${otp}</p>
              </div>
              <p style="color:#6b7280;font-size:13px;margin:0;text-align:center;">This OTP is valid for <strong>10 minutes</strong>. Do not share it with anyone.</p>
            </div>
            ${emailFooter()}
          </div>
        `,
      });

      return NextResponse.json({ success: true, message: "OTP sent to your email.", visitorType });
    }

    // ── INDIAN: no OTP — phone uniqueness check ──────────────────────
    if (!phone)
      return NextResponse.json({ error: "Phone number is required." }, { status: 400 });

    const cleanPhone = phone.replace(/\D/g, "").slice(-10);
    if (cleanPhone.length !== 10)
      return NextResponse.json({ error: "Invalid phone number. Enter 10 digits." }, { status: 400 });

    // Already fully registered — return their existing pass
    const complete = await pool.query(
      `SELECT id, registration_no, qr_code FROM visitors WHERE phone_number=$1 AND registration_complete=TRUE LIMIT 1`,
      [cleanPhone],
    );
    if (complete.rows.length > 0) {
      // Phone ownership is not verified here, so never return the pass/QR.
      return NextResponse.json({ success: true, alreadyRegistered: true });
    }

    // In-progress registration — resume
    const inProgress = await pool.query(
      `SELECT id FROM visitors WHERE phone_number=$1 AND registration_complete=FALSE LIMIT 1`,
      [cleanPhone],
    );
    if (inProgress.rows.length > 0) {
      const resumeRes = NextResponse.json({
        success: true,
        visitorId: inProgress.rows[0].id,
        resuming: true,
      });
      setRegSession(resumeRes, inProgress.rows[0].id);
      return resumeRes;
    }

    // New visitor — create record
    const newVisitor = await pool.query(
      `INSERT INTO visitors (phone_number, otp_verified, full_name) VALUES ($1, TRUE, '') RETURNING id`,
      [cleanPhone],
    );
    const newRes = NextResponse.json({
      success: true,
      visitorId: newVisitor.rows[0].id,
      isNew: true,
    });
    setRegSession(newRes, newVisitor.rows[0].id);
    return newRes;
  } catch (err: unknown) {
    console.error("OTP send error:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Could not send OTP. Please try again." }, { status: 500 });
  }
}
