import { NextResponse } from "next/server";
import { scryptSync, timingSafeEqual } from "node:crypto";
import { createSession, getState } from "../../../../lib/portfolio-store";
import { decryptSecret, verifyTotp } from "../../../../lib/admin-security";
export const runtime = "nodejs";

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
    const state = await getState();
    let valid = false;
    if (body.method === "totp") {
      if (!state.adminTotpSecret) return NextResponse.json({ error: "Authenticator login is not set up yet. Sign in with your password and enable it in Security settings." }, { status: 400 });
      try { valid = verifyTotp(decryptSecret(state.adminTotpSecret), body.code); }
      catch { valid = false; }
      if (!valid) return NextResponse.json({ error: "Incorrect or expired authenticator code." }, { status: 401 });
    } else {
      const { password } = body;
      valid = state.adminPasswordHash
        ? typeof password === "string" && verifyPassword(password, state.adminPasswordHash)
        : typeof password === "string" && Boolean(process.env.PORTFOLIO_ADMIN_PASSWORD) && password === process.env.PORTFOLIO_ADMIN_PASSWORD;
      if (!valid) return NextResponse.json({ error: "Incorrect admin password." }, { status: 401 });
    }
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
