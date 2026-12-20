import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@/lib/jwtSecret";

const COOKIE = "reg_session";

/** Bind the browser that started a registration to that visitor row. */
export function setRegSession(res: NextResponse, visitorId: number) {
  const token = jwt.sign({ visitorId, kind: "reg" }, JWT_SECRET, { expiresIn: "6h" });
  res.cookies.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 6,
    path: "/",
  });
}

export function ownsRegistration(req: NextRequest, visitorId: unknown): boolean {
  const token = req.cookies.get(COOKIE)?.value;
  if (!token) return false;
  try {
    const p = jwt.verify(token, JWT_SECRET) as { visitorId?: number; kind?: string };
    return p.kind === "reg" && Number(p.visitorId) === Number(visitorId);
  } catch {
    return false;
  }
}
