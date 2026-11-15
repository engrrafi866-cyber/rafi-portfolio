import { NextResponse } from "next/server";
import { createHmac, randomInt, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import nodemailer from "nodemailer";
import { getState, updateState } from "../../../../lib/portfolio-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const ADMIN_EMAIL = "engrrafi866@gmail.com";
const digest = value => createHmac("sha256", process.env.PORTFOLIO_SESSION_SECRET || "").update(value).digest("hex");
const safeEqual = (a, b) => {
  const x = Buffer.from(String(a || ""), "hex");
  const y = Buffer.from(String(b || ""), "hex");
  return x.length === y.length && x.length > 0 && timingSafeEqual(x, y);
};
const passwordHash = password => {
  const salt = randomBytes(16).toString("hex");
  return salt + ":" + scryptSync(password, salt, 64).toString("hex");
};
const html = (title, message, form = "") => new NextResponse(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><body style="margin:0;background:#0b1220;color:#eef2ff;font:16px system-ui;min-height:100vh;display:grid;place-items:center"><main style="width:min(92vw,520px);padding:32px;box-sizing:border-box;background:#141e31;border:1px solid #334155;border-radius:18px"><p style="color:#93c5fd;font-size:12px;letter-spacing:2px">RAFI PORTFOLIO · ADMIN RECOVERY</p><h1>${title}</h1><p>${message}</p>${form}<p><a style="color:#93c5fd" href="/admin/recovery/">Back to recovery</a> · <a style="color:#93c5fd" href="/admin/">Admin sign in</a></p></main></body></html>`, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
const resetForm = `<form method="post" action="/api/admin/recovery"><input type="hidden" name="action" value="reset-password"><input type="hidden" name="email" value="${ADMIN_EMAIL}"><label>6-digit Gmail code<br><input name="code" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required style="display:block;width:100%;padding:12px;margin:8px 0 16px;box-sizing:border-box"></label><label>New password (12+ characters)<br><input name="password" type="password" minlength="12" maxlength="128" required style="display:block;width:100%;padding:12px;margin:8px 0 16px;box-sizing:border-box"></label><button type="submit" style="padding:12px 18px;border:0;border-radius:8px;background:#60a5fa;color:#08111f;font-weight:700">Save new password</button></form>`;

export async function POST(request) {
  const isForm = (request.headers.get("content-type") || "").includes("application/x-www-form-urlencoded") || (request.headers.get("content-type") || "").includes("multipart/form-data");
  const respond = (message, status = 200, title = "Admin password recovery", form = "") =>
    isForm ? html(title, message, form) : NextResponse.json(status >= 400 ? { error: message } : { ok: true, message }, { status });
  try {
    const body = isForm ? Object.fromEntries(await request.formData()) : await request.json();
    if (typeof body.email !== "string" || body.email.trim().toLowerCase() !== ADMIN_EMAIL) {
      return respond("This email is not authorized for admin access.", 403, "Request not authorized");
    }

    if (body.action === "request-code") {
      const user = process.env.GMAIL_SMTP_USER?.trim();
      const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
      if (!user || user.toLowerCase() !== ADMIN_EMAIL || !appPassword) {
        console.error("[admin-recovery] Gmail SMTP environment is incomplete", {
          hasUser: Boolean(user), userMatches: user?.toLowerCase() === ADMIN_EMAIL, hasAppPassword: Boolean(appPassword)
        });
        return respond("Gmail delivery is not configured. Check GMAIL_SMTP_USER and GMAIL_APP_PASSWORD in Vercel Production Environment Variables, then redeploy.", 503);
      }

      const current = await getState();
      if (current.adminRecovery?.sentAt && Date.now() - current.adminRecovery.sentAt < 60_000) {
        return respond("Please wait one minute before requesting another code.", 429);
      }

      const code = String(randomInt(100000, 1000000));
      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com", port: 465, secure: true,
        connectionTimeout: 12000, greetingTimeout: 12000, socketTimeout: 20000,
        auth: { user, pass: appPassword }
      });
      try {
        await transporter.sendMail({
          from: '"Rafi Portfolio Admin" <' + user + '>',
          to: ADMIN_EMAIL,
          subject: "Your portfolio admin verification code",
          text: "Your verification code is " + code + ". It expires in 10 minutes. If you did not request this, ignore this email.",
          html: "<p>Your portfolio admin verification code is:</p><p style=\\"font-size:28px;font-weight:700;letter-spacing:6px\\">" + code + "</p><p>This code expires in 10 minutes. If you did not request this, ignore this email.</p>"
        });
      } catch (mailError) {
        console.error("[admin-recovery] Gmail SMTP send failed", {
          code: mailError?.code || "UNKNOWN",
          responseCode: mailError?.responseCode || null,
          command: mailError?.command || null,
          response: String(mailError?.response || mailError?.message || "SMTP error").slice(0, 300)
        });
        const smtpCode = mailError?.code;
        const message = smtpCode === "EAUTH" || mailError?.responseCode === 535
          ? "Gmail rejected the App Password. Create a fresh Google App Password and replace GMAIL_APP_PASSWORD in Vercel, then redeploy."
          : smtpCode === "ETIMEDOUT" || smtpCode === "ECONNECTION"
            ? "Vercel could not connect to Gmail SMTP. Please retry shortly; if it continues, check the SMTP service."
            : "Gmail did not accept the email request. Check the App Password and Gmail account security settings, then retry.";
        return respond(message, 502, "Gmail could not send the code");
      }

      await updateState(s => {
        s.adminRecovery = { codeHash: digest(code), expiresAt: Date.now() + 10 * 60_000, sentAt: Date.now(), attempts: 0 };
        return s;
      });
      return isForm
        ? html("Verification email sent", "A verification code was sent to the authorized Gmail address. Check your Inbox and Spam. The code expires in 10 minutes.", resetForm)
        : NextResponse.json({ ok: true, message: "Verification code sent to your authorized Gmail address. Check Inbox and Spam." });
    }

    if (body.action === "reset-password") {
      const code = String(body.code || "").trim();
      const password = String(body.password || "");
      if (!/^\d{6}$/.test(code)) return respond("Enter the 6-digit verification code.", 400);
      if (password.length < 12 || password.length > 128) return respond("Use a password between 12 and 128 characters.", 400);
      let invalidCode = false;
      await updateState(s => {
        const recovery = s.adminRecovery;
        if (!recovery || recovery.expiresAt < Date.now() || recovery.attempts >= 5) throw new Error("The code expired or is no longer valid. Request a new code.");
        if (!safeEqual(recovery.codeHash, digest(code))) {
          recovery.attempts += 1;
          invalidCode = true;
          return s;
        }
        s.adminPasswordHash = passwordHash(password);
        s.adminRecovery = null;
        return s;
      });
      if (invalidCode) return respond("Incorrect verification code.", 400);
      return respond("Your admin password has been updated. You can now sign in.", 200, "Password updated");
    }

    return respond("Unsupported recovery action.", 400);
  } catch (error) {
    console.error("[admin-recovery] Request failed", {
      message: String(error?.message || "Unknown error").slice(0, 300),
      code: error?.code || null
    });
    return respond(error.message || "Password recovery failed.", 500, "Password recovery failed");
  }
}
