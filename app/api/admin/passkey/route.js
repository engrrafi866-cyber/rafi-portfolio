import { NextResponse } from "next/server";
import {
  generateRegistrationOptions, verifyRegistrationResponse,
  generateAuthenticationOptions, verifyAuthenticationResponse
} from "@simplewebauthn/server";
import { getState, updateState, isAdminSession, createSession } from "../../../../lib/portfolio-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const EMAIL = "engrrafi866@gmail.com";
const RP_NAME = "Rafi Portfolio Admin";
function requestContext(request) {
  const url = new URL(request.url);
  return { rpID: url.hostname, origin: url.origin };
}
function sessionResponse() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set("portfolio_admin", createSession(), {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "strict", path: "/", maxAge: 60 * 60 * 24 * 7
  });
  return response;
}

export async function GET(request) {
  const action = new URL(request.url).searchParams.get("action");
  const { rpID } = requestContext(request);
  try {
    const state = await getState();
    if (action === "register-options") {
      if (!isAdminSession(request)) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
      const options = await generateRegistrationOptions({
        rpName: RP_NAME, rpID, userName: EMAIL, userDisplayName: "Portfolio Administrator",
        userID: new TextEncoder().encode(EMAIL), attestationType: "none",
        excludeCredentials: (state.adminPasskeys || []).map(key => ({ id: key.id, transports: key.transports })),
        authenticatorSelection: { residentKey: "required", userVerification: "required" },
        timeout: 60000
      });
      await updateState(s => { s.adminPasskeyRegistration = { challenge: options.challenge, expiresAt: Date.now() + 5 * 60_000 }; return s; });
      return NextResponse.json(options);
    }
    if (action === "auth-options") {
      if (!Array.isArray(state.adminPasskeys) || !state.adminPasskeys.length) {
        return NextResponse.json({ error: "No passkey has been registered yet. Sign in with your password and add a passkey first." }, { status: 400 });
      }
      const options = await generateAuthenticationOptions({
        rpID, allowCredentials: state.adminPasskeys.map(key => ({ id: key.id, transports: key.transports })),
        userVerification: "required", timeout: 60000
      });
      await updateState(s => { s.adminPasskeyAuthentication = { challenge: options.challenge, expiresAt: Date.now() + 5 * 60_000 }; return s; });
      return NextResponse.json(options);
    }
    return NextResponse.json({ error: "Unsupported passkey action." }, { status: 400 });
  } catch (error) {
    console.error("[admin-passkey] options failed", error);
    return NextResponse.json({ error: "Could not start passkey operation." }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { rpID, origin } = requestContext(request);
    if (body.action === "register-verify") {
      if (!isAdminSession(request)) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
      const state = await getState();
      const pending = state.adminPasskeyRegistration;
      if (!pending || pending.expiresAt < Date.now()) return NextResponse.json({ error: "Passkey setup expired. Start again." }, { status: 400 });
      const verification = await verifyRegistrationResponse({
        response: body.response, expectedChallenge: pending.challenge,
        expectedOrigin: origin, expectedRPID: rpID, requireUserVerification: true
      });
      if (!verification.verified || !verification.registrationInfo) return NextResponse.json({ error: "Passkey verification failed." }, { status: 400 });
      const credential = verification.registrationInfo.credential;
      await updateState(s => {
        s.adminPasskeys = s.adminPasskeys || [];
        if (!s.adminPasskeys.some(item => item.id === credential.id)) {
          s.adminPasskeys.push({
            id: credential.id,
            publicKey: Buffer.from(credential.publicKey).toString("base64url"),
            counter: credential.counter,
            transports: body.response?.response?.transports || []
          });
        }
        s.adminPasskeyRegistration = null;
        return s;
      });
      return NextResponse.json({ ok: true, passkeyCount: (state.adminPasskeys || []).length + 1 });
    }
    if (body.action === "auth-verify") {
      const state = await getState();
      const pending = state.adminPasskeyAuthentication;
      if (!pending || pending.expiresAt < Date.now()) return NextResponse.json({ error: "Passkey sign-in expired. Try again." }, { status: 400 });
      const key = (state.adminPasskeys || []).find(item => item.id === body.response?.id);
      if (!key) return NextResponse.json({ error: "This passkey is not registered for this admin account." }, { status: 401 });
      const verification = await verifyAuthenticationResponse({
        response: body.response, expectedChallenge: pending.challenge,
        expectedOrigin: origin, expectedRPID: rpID, requireUserVerification: true,
        credential: {
          id: key.id, publicKey: Buffer.from(key.publicKey, "base64url"),
          counter: key.counter, transports: key.transports
        }
      });
      if (!verification.verified) return NextResponse.json({ error: "Passkey sign-in could not be verified." }, { status: 401 });
      await updateState(s => {
        const found = (s.adminPasskeys || []).find(item => item.id === key.id);
        if (found) found.counter = verification.authenticationInfo.newCounter;
        s.adminPasskeyAuthentication = null;
        return s;
      });
      return sessionResponse();
    }
    return NextResponse.json({ error: "Unsupported passkey action." }, { status: 400 });
  } catch (error) {
    console.error("[admin-passkey] verification failed", {
      name: error?.name, message: String(error?.message || "Verification error").slice(0, 250)
    });
    return NextResponse.json({ error: "Passkey verification failed. Please retry or use another sign-in method." }, { status: 400 });
  }
}
