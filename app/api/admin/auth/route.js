import { NextResponse } from "next/server";
import { scryptSync, timingSafeEqual } from "node:crypto";
import { createSession, getState } from "../../../../lib/portfolio-store";
export const runtime = "nodejs";

function normalizePhone(value) {
  const digits = Array.from(String(value || "")).filter(c => c >= "0" && c <= "9").join("");
  if (digits.startsWith("880")) return "+" + digits;
  if (digits.startsWith("0")) return "+88" + digits;
  return digits ? "+" + digits : "";
}
function verifyPassword(password, stored) {
  if (!stored || typeof stored !== "string") return false;
  const [salt, expectedHex] = stored.split(":");
  if (!salt || !expectedHex) return false;
  const actual = scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, "hex");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
function success() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set("portfolio_admin", createSession(), {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "strict", path: "/", maxAge: 60 * 60 * 24 * 7
  });
  return response;
}
export async function POST(request) {
  try {
    const body = await request.json();
    const configuredPhone = normalizePhone(process.env.PORTFOLIO_ADMIN_PHONE);
    const submittedPhone = normalizePhone(body.phone);
    if (!configuredPhone || submittedPhone !== configuredPhone) {
      return NextResponse.json({ error: "Incorrect administrator phone number or password." }, { status: 401 });
    }
    const state = await getState();
    const { password } = body;
    const valid = state.adminPasswordHash
      ? typeof password === "string" && verifyPassword(password, state.adminPasswordHash)
      : typeof password === "string" && Boolean(process.env.PORTFOLIO_ADMIN_PASSWORD) && password === process.env.PORTFOLIO_ADMIN_PASSWORD;
    if (!valid) return NextResponse.json({ error: "Incorrect administrator phone number or password." }, { status: 401 });
    return success();
  } catch {
    return NextResponse.json({ error: "Sign-in request failed. Please retry." }, { status: 400 });
  }
}
export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set("portfolio_admin", "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
  return response;
}
