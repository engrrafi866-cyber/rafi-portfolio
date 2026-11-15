import { NextResponse } from "next/server";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { createSession, getState } from "../../../../lib/portfolio-store";
export const runtime = "nodejs";

function verifyPassword(password, stored) {
  if (!stored || typeof stored !== "string") return false;
  const [salt, expectedHex] = stored.split(":");
  if (!salt || !expectedHex) return false;
  const actual = scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, "hex");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export async function POST(request) {
  const { password } = await request.json();
  const state = await getState();
  const valid = state.adminPasswordHash
    ? typeof password === "string" && verifyPassword(password, state.adminPasswordHash)
    : typeof password === "string" && Boolean(process.env.PORTFOLIO_ADMIN_PASSWORD) && password === process.env.PORTFOLIO_ADMIN_PASSWORD;
  if (!valid) return NextResponse.json({ error: "Incorrect admin password." }, { status: 401 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set("portfolio_admin", createSession(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 60 * 60 * 24 * 7 });
  return response;
}
export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set("portfolio_admin", "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
  return response;
}
