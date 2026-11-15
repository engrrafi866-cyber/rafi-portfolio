import { NextResponse } from "next/server";
import { createHash, randomInt, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import tls from "node:tls";
import { getState, updateState } from "../../../../lib/portfolio-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const digest = value => createHash("sha256").update(String(value)).digest();
const passwordHash = password => {
  const salt = randomBytes(16).toString("hex");
  return salt + ":" + scryptSync(password, salt, 64).toString("hex");
};
function normalizePhone(value) {
  const digits = Array.from(String(value || "")).filter(c => c >= "0" && c <= "9").join("");
  if (digits.startsWith("880")) return "+" + digits;
  if (digits.startsWith("0")) return "+88" + digits;
  return digits ? "+" + digits : "";
}
async function sendGmailOtp(to, code) {
  const user = process.env.GMAIL_SMTP_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) throw new Error("Gmail SMTP is not configured.");
  const socket = tls.connect({ host: "smtp.gmail.com", port: 465, servername: "smtp.gmail.com" });
  socket.setTimeout(15000, () => socket.destroy(new Error("Gmail SMTP timeout")));
  let buffer = "";
  const waiters = [];
  socket.on("data", chunk => {
    buffer += chunk.toString("utf8");
    for (let i = waiters.length - 1; i >= 0; i--) {
      const waiter = waiters[i];
      const lines = buffer.split("\r\n").filter(Boolean);
      const finalLine = [...lines].reverse().find(line => /^\d{3} /.test(line));
      if (finalLine) {
        waiters.splice(i, 1);
        waiter.resolve({ text: buffer, code: Number(finalLine.slice(0, 3)) });
      }
    }
  });
  socket.on("error", error => { while (waiters.length) waiters.shift().reject(error); });
  const response = () => new Promise((resolve, reject) => {
    const lines = buffer.split("\r\n").filter(Boolean);
    const finalLine = [...lines].reverse().find(line => /^\d{3} /.test(line));
    if (finalLine) { const text = buffer; buffer = ""; resolve({ text, code: Number(finalLine.slice(0, 3)) }); }
    else waiters.push({ resolve: result => { buffer = ""; resolve(result); }, reject });
  });
  const expect = async allowed => {
    const result = await response();
    if (!allowed.includes(result.code)) throw new Error("Gmail SMTP rejected a command (" + result.code + ").");
    return result;
  };
  const command = async (line, allowed = [250]) => { socket.write(line + "\r\n"); return expect(allowed); };
  try {
    await new Promise((resolve, reject) => { socket.once("secureConnect", resolve); socket.once("error", reject); });
    await expect([220]);
    await command("EHLO portfolio.local", [250]);
    await command("AUTH LOGIN", [334]);
    await command(Buffer.from(user).toString("base64"), [334]);
    await command(Buffer.from(pass.replace(/\s/g, "")).toString("base64"), [235]);
    await command("MAIL FROM:<" + user + ">", [250]);
    await command("RCPT TO:<" + to + ">", [250, 251]);
    await command("DATA", [354]);
    const subject = "Your Rafi Portfolio admin verification code";
    const body = [
      "Your administrator verification code is: " + code,
      "",
      "This code expires in 5 minutes and can be used once.",
      "If you did not request this code, you can ignore this email."
    ].join("\r\n");
    const message = [
      "From: Rafi Portfolio Admin <" + user + ">",
      "To: <" + to + ">",
      "Subject: " + subject,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      "",
      body
    ].join("\r\n").replace(/\n\./g, "\n..");
    socket.write(message + "\r\n.\r\n");
    await expect([250]);
    await command("QUIT", [221]);
  } finally {
    socket.end();
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const action = String(body.action || "");
    const submittedPhone = normalizePhone(body.phone);
    const configuredPhone = normalizePhone(process.env.PORTFOLIO_ADMIN_PHONE);
    if (!configuredPhone || !submittedPhone || submittedPhone !== configuredPhone) {
      return NextResponse.json({ error: "Registered administrator phone number not recognized." }, { status: 401 });
    }
    const email = String(process.env.PORTFOLIO_ADMIN_EMAIL || process.env.GMAIL_SMTP_USER || "").trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Administrator Gmail address is not configured." }, { status: 503 });
    }

    if (action === "request-code") {
      const current = await getState();
      const lastSent = Date.parse(current.adminOtp?.sentAt || "");
      if (Number.isFinite(lastSent) && Date.now() - lastSent < 60_000) {
        return NextResponse.json({ error: "Please wait one minute before requesting another code." }, { status: 429 });
      }
      const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
      const expiresAt = new Date(Date.now() + 5 * 60_000).toISOString();
      await updateState(state => {
        state.adminOtp = { codeHash: digest(code).toString("hex"), expiresAt, sentAt: new Date().toISOString(), attempts: 0, used: false };
        return state;
      });
      try {
        await sendGmailOtp(email, code);
      } catch (error) {
        await updateState(state => { state.adminOtp = null; return state; });
        console.error("[admin-recovery] email delivery failed", { message: String(error?.message || "Unknown error").slice(0, 160) });
        return NextResponse.json({ error: "Could not send Gmail OTP. Check the Gmail App Password and SMTP settings in Vercel." }, { status: 502 });
      }
      return NextResponse.json({ ok: true, message: "OTP sent to administrator Gmail." });
    }

    if (action === "reset-password") {
      const code = String(body.code || "").trim();
      const password = String(body.password || "");
      if (!/^\d{6}$/.test(code)) return NextResponse.json({ error: "Enter the 6-digit OTP." }, { status: 400 });
      if (password.length < 12 || password.length > 128) return NextResponse.json({ error: "Use a password between 12 and 128 characters." }, { status: 400 });
      let outcome = "invalid";
      await updateState(state => {
        const otp = state.adminOtp;
        if (!otp || otp.used || Date.parse(otp.expiresAt) <= Date.now()) { outcome = "expired"; return state; }
        if ((otp.attempts || 0) >= 5) { outcome = "locked"; return state; }
        const supplied = digest(code);
        const expected = Buffer.from(otp.codeHash || "", "hex");
        if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
          otp.attempts = (otp.attempts || 0) + 1;
          outcome = "invalid";
          return state;
        }
        state.adminPasswordHash = passwordHash(password);
        otp.used = true;
        otp.codeHash = "";
        state.adminOtp = null;
        state.adminRecoveryCodeUsed = true;
        state.adminRecoveryCodeUsedAt = new Date().toISOString();
        outcome = "ok";
        return state;
      });
      if (outcome !== "ok") {
        const status = outcome === "expired" ? 410 : outcome === "locked" ? 429 : 401;
        const error = outcome === "expired" ? "OTP expired. Request a new code." : outcome === "locked" ? "Too many attempts. Request a new OTP later." : "Incorrect OTP.";
        return NextResponse.json({ error }, { status });
      }
      return NextResponse.json({ ok: true, message: "Password updated. Sign in with your new password." });
    }
    return NextResponse.json({ error: "Unsupported recovery action." }, { status: 400 });
  } catch (error) {
    console.error("[admin-recovery] request failed", { message: String(error?.message || "Unknown error").slice(0, 160) });
    return NextResponse.json({ error: "Recovery request failed. Please retry." }, { status: 500 });
  }
}
