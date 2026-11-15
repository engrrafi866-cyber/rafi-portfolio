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

export async function POST(request) {
  try {
    const body = await request.json();
    if (typeof body.email !== "string" || body.email.trim().toLowerCase() !== ADMIN_EMAIL) {
      return NextResponse.json({ error: "This email is not authorized for admin access." }, { status: 403 });
    }

    if (body.action === "request-code") {
      const user = process.env.GMAIL_SMTP_USER?.trim();
      const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
      if (!user || user.toLowerCase() !== ADMIN_EMAIL || !appPassword) {
        console.error("[admin-recovery] Gmail SMTP environment is incomplete", {
          hasUser: Boolean(user), userMatches: user?.toLowerCase() === ADMIN_EMAIL, hasAppPassword: Boolean(appPassword)
        });
        return NextResponse.json({ error: "Gmail delivery is not configured. Check GMAIL_SMTP_USER and GMAIL_APP_PASSWORD in Vercel Production Environment Variables, then redeploy." }, { status: 503 });
      }

      const current = await getState();
      if (current.adminRecovery?.sentAt && Date.now() - current.adminRecovery.sentAt < 60_000) {
        return NextResponse.json({ error: "Please wait one minute before requesting another code." }, { status: 429 });
      }

      const code = String(randomInt(100000, 1000000));
      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        connectionTimeout: 12000,
        greetingTimeout: 12000,
        socketTimeout: 20000,
        auth: { user, pass: appPassword }
      });

      try {
        await transporter.sendMail({
          from: '"Rafi Portfolio Admin" <' + user + '>',
          to: ADMIN_EMAIL,
          subject: "Your portfolio admin verification code",
          text: "Your verification code is " + code + ". It expires in 10 minutes. If you did not request this, ignore this email.",
          html: "<p>Your portfolio admin verification code is:</p><p style=\"font-size:28px;font-weight:700;letter-spacing:6px\">" + code + "</p><p>This code expires in 10 minutes. If you did not request this, ignore this email.</p>"
        });
      } catch (mailError) {
        // SMTP diagnostics only. Never log credentials or the one-time code.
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
        return NextResponse.json({ error: message }, { status: 502 });
      }

      await updateState(s => {
        s.adminRecovery = { codeHash: digest(code), expiresAt: Date.now() + 10 * 60_000, sentAt: Date.now(), attempts: 0 };
        return s;
      });
      return NextResponse.json({ ok: true, message: "Verification code sent to your authorized Gmail address. Check Inbox and Spam." });
    }

    if (body.action === "reset-password") {
      const code = String(body.code || "").trim();
      const password = String(body.password || "");
      if (!/^\d{6}$/.test(code)) return NextResponse.json({ error: "Enter the 6-digit verification code." }, { status: 400 });
      if (password.length < 12 || password.length > 128) return NextResponse.json({ error: "Use a password between 12 and 128 characters." }, { status: 400 });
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
      if (invalidCode) return NextResponse.json({ error: "Incorrect verification code." }, { status: 400 });
      return NextResponse.json({ ok: true, message: "Admin password updated. Sign in with your new password." });
    }

    return NextResponse.json({ error: "Unsupported recovery action." }, { status: 400 });
  } catch (error) {
    console.error("[admin-recovery] Request failed", {
      message: String(error?.message || "Unknown error").slice(0, 300),
      code: error?.code || null
    });
    return NextResponse.json({ error: error.message || "Password recovery failed." }, { status: 500 });
  }
}
