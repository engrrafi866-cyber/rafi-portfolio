import { NextResponse } from "next/server";
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { updateState } from "../../../../lib/portfolio-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const hash = value => createHash("sha256").update(String(value)).digest();
const passwordHash = password => {
  const salt = randomBytes(16).toString("hex");
  return salt + ":" + scryptSync(password, salt, 64).toString("hex");
};
const html = (title, message) => new NextResponse(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><body style="margin:0;background:#0b1220;color:#eef2ff;font:16px system-ui;min-height:100vh;display:grid;place-items:center"><main style="width:min(92vw,520px);padding:32px;box-sizing:border-box;background:#141e31;border:1px solid #334155;border-radius:18px"><p style="color:#93c5fd;font-size:12px;letter-spacing:2px">RAFI PORTFOLIO · ADMIN RECOVERY</p><h1>${title}</h1><p>${message}</p><p><a style="color:#93c5fd" href="/admin/">Go to admin sign in</a></p></main></body></html>`, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });

export async function POST(request) {
  const isForm = (request.headers.get("content-type") || "").includes("application/x-www-form-urlencoded");
  try {
    const body = isForm ? Object.fromEntries(await request.formData()) : await request.json();
    const recoveryCode = String(body.recoveryCode || "").trim();
    const password = String(body.password || "");
    const configuredCode = process.env.PORTFOLIO_ADMIN_RECOVERY_CODE;
    if (!configuredCode) return isForm ? html("Recovery unavailable", "The administrator recovery key has not been configured.") : NextResponse.json({ error: "Recovery is not configured." }, { status: 503 });
    if (password.length < 12 || password.length > 128) return isForm ? html("Invalid password", "Use a new password between 12 and 128 characters.") : NextResponse.json({ error: "Use a password between 12 and 128 characters." }, { status: 400 });
    const suppliedHash = hash(recoveryCode);
    const expectedHash = hash(configuredCode);
    if (suppliedHash.length !== expectedHash.length || !timingSafeEqual(suppliedHash, expectedHash)) {
      return isForm ? html("Recovery key not accepted", "The recovery key is incorrect. Check the offline copy saved when recovery was configured.") : NextResponse.json({ error: "Recovery key not accepted." }, { status: 401 });
    }
    let alreadyUsed = false;
    await updateState(state => {
      if (state.adminRecoveryCodeUsed) { alreadyUsed = true; return state; }
      state.adminPasswordHash = passwordHash(password);
      state.adminRecoveryCodeUsed = true;
      state.adminRecoveryCodeUsedAt = new Date().toISOString();
      state.adminRecovery = null;
      return state;
    });
    if (alreadyUsed) return isForm ? html("Recovery key already used", "This recovery key has already been used. Sign in with your current password.") : NextResponse.json({ error: "Recovery key already used." }, { status: 409 });
    return isForm ? html("Password updated", "Your administrator password has been changed. The recovery key is now permanently used.") : NextResponse.json({ ok: true, message: "Password updated. Recovery key consumed." });
  } catch (error) {
    console.error("[admin-recovery] recovery failed", { message: String(error?.message || "Unknown error").slice(0, 180) });
    return isForm ? html("Recovery failed", "The request could not be completed. Please retry.") : NextResponse.json({ error: "Recovery request failed." }, { status: 500 });
  }
}
