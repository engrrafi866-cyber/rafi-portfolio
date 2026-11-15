import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import QRCode from "qrcode";
import { getState, updateState, isAdminSession } from "../../../../lib/portfolio-store";
import { base32Encode, encryptSecret, decryptSecret, verifyTotp } from "../../../../lib/admin-security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const EMAIL = "engrrafi866@gmail.com";

export async function GET(request) {
  if (!isAdminSession(request)) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  const state = await getState();
  return NextResponse.json({
    totpEnabled: Boolean(state.adminTotpSecret),
    passkeyCount: Array.isArray(state.adminPasskeys) ? state.adminPasskeys.length : 0
  });
}

export async function POST(request) {
  if (!isAdminSession(request)) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  try {
    const { action, code } = await request.json();
    if (action === "setup-totp") {
      const secret = base32Encode(randomBytes(20));
      const uri = "otpauth://totp/" + encodeURIComponent("Rafi Portfolio Admin:" + EMAIL) +
        "?secret=" + secret + "&issuer=" + encodeURIComponent("Rafi Portfolio Admin") + "&algorithm=SHA1&digits=6&period=30";
      const qrDataUrl = await QRCode.toDataURL(uri, { errorCorrectionLevel: "M", width: 260, margin: 2 });
      await updateState(s => { s.adminTotpPending = { secret: encryptSecret(secret), expiresAt: Date.now() + 10 * 60_000 }; return s; });
      return NextResponse.json({ secret, uri, qrDataUrl, expiresInSeconds: 600 });
    }
    if (action === "confirm-totp") {
      let enabled = false;
      await updateState(s => {
        const pending = s.adminTotpPending;
        if (!pending || pending.expiresAt < Date.now()) throw new Error("QR setup expired. Start setup again.");
        const secret = decryptSecret(pending.secret);
        if (!verifyTotp(secret, code)) throw new Error("Incorrect code. Check your authenticator app and try again.");
        s.adminTotpSecret = pending.secret;
        s.adminTotpPending = null;
        enabled = true;
        return s;
      });
      return NextResponse.json({ ok: enabled, totpEnabled: enabled });
    }
    if (action === "disable-totp") {
      await updateState(s => { s.adminTotpSecret = null; s.adminTotpPending = null; return s; });
      return NextResponse.json({ ok: true, totpEnabled: false });
    }
    return NextResponse.json({ error: "Unsupported security action." }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: error.message || "Could not update security settings." }, { status: 400 });
  }
}
