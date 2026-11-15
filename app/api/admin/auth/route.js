import { NextResponse } from "next/server";
import { createSession } from "../../../../lib/portfolio-store";
export const runtime = "nodejs";
export async function POST(request) {
  const { password } = await request.json();
  const expected = process.env.PORTFOLIO_ADMIN_PASSWORD || "";
  if (!expected || typeof password !== "string" || password !== expected) return NextResponse.json({ error: "Incorrect admin password." }, { status: 401 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set("portfolio_admin", createSession(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 60 * 60 * 24 * 7 });
  return response;
}
export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set("portfolio_admin", "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
  return response;
}
