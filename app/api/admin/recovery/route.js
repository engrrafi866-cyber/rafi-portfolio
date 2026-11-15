import { NextResponse } from "next/server";
import { randomBytes, scryptSync } from "node:crypto";
import twilio from "twilio";
import { updateState } from "../../../../lib/portfolio-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const normalizePhone = value => {
  const digits = Array.from(String(value || "")).filter(c => c >= "0" && c <= "9").join("");
  if (digits.startsWith("880")) return "+" + digits;
  if (digits.startsWith("0")) return "+88" + digits;
  return digits ? "+" + digits : "";
};
const passwordHash = password => {
  const salt = randomBytes(16).toString("hex");
  return salt + ":" + scryptSync(password, salt, 64).toString("hex");
};
const html = (title, message, form = "") => new NextResponse(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><body style="margin:0;background:#0b1220;color:#eef2ff;font:16px system-ui;min-height:100vh;display:grid;place-items:center"><main style="width:min(92vw,520px);padding:32px;box-sizing:border-box;background:#141e31;border:1px solid #334155;border-radius:18px"><p style="color:#93c5fd;font-size:12px;letter-spacing:2px">RAFI PORTFOLIO · ADMIN RECOVERY</p><h1>${title}</h1><p>${message}</p>${form}<p><a style="color:#93c5fd" href="/admin/recovery/">Back to recovery</a> · <a style="color:#93c5fd" href="/admin/">Admin sign in</a></p></main></body></html>`, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
const resetForm = `<form method="post" action="/api/admin/recovery"><input type="hidden" name="action" value="reset-password"><label>SMS verification code<br><input name="code" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required style="display:block;width:100%;padding:12px;margin:8px 0 16px;box-sizing:border-box"></label><label>New password (12+ characters)<br><input name="password" type="password" minlength="12" maxlength="128" required style="display:block;width:100%;padding:12px;margin:8px 0 16px;box-sizing:border-box"></label><button type="submit" style="padding:12px 18px;border:0;border-radius:8px;background:#60a5fa;color:#08111f;font-weight:700">Save new password</button></form>`;

function getTwilioClient() {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const service = process.env.TWILIO_VERIFY_SERVICE_SID;
  if (!sid || !token || !service) throw new Error("Twilio Verify is not configured. Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN and TWILIO_VERIFY_SERVICE_SID in Vercel.");
  return { client: twilio(sid, token), service };
}
function respond(isForm, message, status = 200, title = "Admin password recovery", form = "") {
  return isForm ? html(title, message, form) : NextResponse.json(status >= 400 ? { error: message } : { ok: true, message }, { status });
}

export async function POST(request) {
  const contentType = request.headers.get("content-type") || "";
  const isForm = contentType.includes("application/x-www-form-urlencoded") || contentType.includes("multipart/form-data");
  try {
    const body = isForm ? Object.fromEntries(await request.formData()) : await request.json();
    const phone = normalizePhone(body.phone || process.env.PORTFOLIO_ADMIN_PHONE);
    const configuredPhone = normalizePhone(process.env.PORTFOLIO_ADMIN_PHONE);
    if (!configuredPhone || phone !== configuredPhone) return respond(isForm, "This phone number is not authorized for administrator recovery.", 403, "Request not authorized");

    if (body.action === "request-code") {
      const { client, service } = getTwilioClient();
      await client.verify.v2.services(service).verifications.create({ to: configuredPhone, channel: "sms" });
      return isForm
        ? html("SMS code sent", "A verification code was sent to your registered mobile number. It expires shortly.", resetForm)
        : NextResponse.json({ ok: true, message: "SMS verification code sent to the registered administrator number." });
    }

    if (body.action === "reset-password") {
      const code = String(body.code || "").trim();
      const password = String(body.password || "");
      if (code.length !== 6 || Array.from(code).some(c => c < "0" || c > "9")) return respond(isForm, "Enter the 6-digit SMS verification code.", 400);
      if (password.length < 12 || password.length > 128) return respond(isForm, "Use a password between 12 and 128 characters.", 400);
      const { client, service } = getTwilioClient();
      const check = await client.verify.v2.services(service).verificationChecks.create({ to: configuredPhone, code });
      if (check.status !== "approved") return respond(isForm, "The SMS code is incorrect or expired. Request a new code.", 400);
      await updateState(state => {
        state.adminPasswordHash = passwordHash(password);
        state.adminRecovery = null;
        return state;
      });
      return respond(isForm, "Your admin password has been updated. You can now sign in.", 200, "Password updated");
    }
    return respond(isForm, "Unsupported recovery action.", 400);
  } catch (error) {
    console.error("[admin-recovery] SMS recovery failed", { code: error?.code || null, status: error?.status || null, message: String(error?.message || "Unknown error").slice(0, 240) });
    const message = error?.code === 20003 || error?.status === 401
      ? "Twilio authentication failed. Check the Twilio Account SID and Auth Token in Vercel."
      : error?.message || "SMS recovery failed. Check Twilio Verify configuration.";
    return respond(isForm, message, 502, "SMS recovery failed");
  }
}
