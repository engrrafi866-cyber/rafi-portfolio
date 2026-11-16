import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { ADMIN_COOKIE, adminCookieOptions, createAdminSession, isSameOriginRequest } from "../../../../lib/admin-auth";

export const runtime = "nodejs";

function equalSecret(a, b) {
  const left = Buffer.from(String(a || ""));
  const right = Buffer.from(String(b || ""));
  return left.length > 0 && left.length === right.length && timingSafeEqual(left, right);
}

export async function POST(request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Request origin rejected." }, { status: 403 });
  }

  const expected = process.env.PORTFOLIO_ADMIN_PASSWORD || "";
  if (expected.length < 12) {
    return NextResponse.json({ error: "Admin sign-in is not configured. Contact the site owner." }, { status: 503 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid sign-in request." }, { status: 400 });
  }

  if (!equalSecret(expected, body?.password)) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  try {
    const session = createAdminSession();
    const response = NextResponse.json({ ok: true });
    response.cookies.set(ADMIN_COOKIE, session.value, adminCookieOptions(session.maxAge));
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch {
    return NextResponse.json({ error: "Admin session security is not configured." }, { status: 503 });
  }
}

export async function DELETE(request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Request origin rejected." }, { status: 403 });
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, "", adminCookieOptions(0));
  response.headers.set("Cache-Control", "no-store");
  return response;
}
