import { NextResponse } from "next/server";
import { createHmac, randomInt, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import nodemailer from "nodemailer";
import { getState, updateState } from "../../../../lib/portfolio-store";

export const runtime = "nodejs";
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
    if (body.email?.trim().toLowerCase() !== ADMIN_EMAIL) {
      return NextResponse.json({ error: "This email is not authorized for admin access." }, { status: 403 });
    }

    if (body.action === "request-code") {
      const user = process.env.GMAIL_SMTP_USER;
      const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
      if (!user || user.toLowerCase() !== ADMIN_EMAIL || !appPassword) {
        return NextResponse.json({ error: "Gmail delivery is not configured yet. Add GMAIL_SMTP_USER and GMAIL_APP_PASSWORD in Vercel Environment Variables." }, { status: 503 });
      }
      const current = await getState();
      if (current.adminRecovery?.sentAt && Date.now() - current.adminRecovery.sentAt < 60_000) {
        return NextResponse.json({ error: "Please wait one minute before requesting another code." }, { status: 429 });
      }
      const code = String(randomInt(100000, 1000000));
      await updateState(s => {
        s.adminRecovery = { codeHash: digest(code), expiresAt: Date.now() + 10 * 60_000, sentAt: Date.now(), attempts: 0 };
        return s;
      });
      try {
        const transporter = nodemailer.createTransport({
          host: "smtp.gmail.com", port: 465, secure: true,
          auth: { user, pass: appPassword }
        });
        await transporter.sendMail({
          from: '"Rafi Portfolio Admin" <' + ADMIN_EMAIL + '>',
          to: ADMIN_EMAIL,
          subject: "Your portfolio admin verification code",
          text: "Your verification code is " + code + ". It expires in 10 minutes. If you did not request this, ignore this email.",
          html: "<p>Your portfolio admin verification code is:</p><p style=\"font-size:28px;font-weight:700;letter-spacing:6px\">" + code + "</p><p>This code expires in 10 minutes. If you did not request this, ignore this email.</p>"
        });
      } catch (mailError) {
        await updateState(s => { s.adminRecovery = null; return s; });
        throw new Error("Gmail could not send the verification email. Check the Gmail App Password and SMTP settings.");
      }
      return NextResponse.json({ ok: true, message: "Verification code sent to your authorized Gmail address." });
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
    return NextResponse.json({ error: error.message || "Password recovery failed." }, { status: 400 });
  }
}
