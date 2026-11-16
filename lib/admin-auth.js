import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "__Host-rafi_admin";
const SESSION_SECONDS = 12 * 60 * 60;

function secret() {
  return process.env.PORTFOLIO_SESSION_SECRET || "";
}

function signature(value) {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}

export function createAdminSession() {
  const key = secret();
  if (key.length < 32) throw new Error("Admin session signing secret is not configured securely.");
  const expires = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const payload = "v1." + expires;
  return { value: payload + "." + signature(payload), maxAge: SESSION_SECONDS };
}

export function isValidAdminSession(value) {
  const key = secret();
  if (key.length < 32 || typeof value !== "string") return false;
  const parts = value.split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return false;
  const expires = Number(parts[1]);
  if (!Number.isSafeInteger(expires) || expires <= Math.floor(Date.now() / 1000)) return false;
  const expected = Buffer.from(signature(parts[0] + "." + parts[1]));
  const supplied = Buffer.from(parts[2]);
  return expected.length === supplied.length && timingSafeEqual(expected, supplied);
}

export function isSameOriginRequest(request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).origin === request.nextUrl.origin;
  } catch {
    return false;
  }
}

export function adminCookieOptions(maxAge) {
  return {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/",
    maxAge
  };
}
