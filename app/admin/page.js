"use client";
import { useEffect, useState } from "react";
import "./admin.css";

const ADMIN_EMAIL = "engrrafi866@gmail.com";
const date = v => v ? new Intl.DateTimeFormat("en-BD", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dhaka" }).format(new Date(v)) : "—";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [signed, setSigned] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [data, setData] = useState(null);
  const [replies, setReplies] = useState({});
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [recoveryCode, setRecoveryCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [totpCode, setTotpCode] = useState("");
  const [security, setSecurity] = useState({ totpEnabled: false, passkeyCount: 0 });
  const [totpSetup, setTotpSetup] = useState(null);
  const [totpSetupCode, setTotpSetupCode] = useState("");
  const [securityBusy, setSecurityBusy] = useState(false);

  async function load() {
    setLoading(true); setError("");
    try {
      const r = await fetch("/api/admin/data", { cache: "no-store" });
      if (r.status === 401) { setSigned(false); return; }
      const d = await r.json();
      if (!r.ok) throw Error(d.error);
      setData(d); setReplies(Object.fromEntries(d.comments.map(c => [c.id, c.admin_reply || ""]))); setSigned(true);
      const sr = await fetch("/api/admin/security", { cache: "no-store" });
      if (sr.ok) setSecurity(await sr.json());
    } catch (e) { setError(e.message || "Could not load dashboard."); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function login(e) {
    e.preventDefault(); setLoading(true); setError(""); setNotice("");
    try {
      const r = await fetch("/api/admin/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const d = await r.json(); if (!r.ok) throw Error(d.error);
      setPassword(""); await load();
    } catch (e) { setError(e.message || "Sign-in failed."); }
    finally { setLoading(false); }
  }
  async function loginWithTotp(e) {
    e.preventDefault(); setLoading(true); setError(""); setNotice("");
    try {
      const r = await fetch("/api/admin/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ method: "totp", code: totpCode }) });
      const d = await r.json(); if (!r.ok) throw Error(d.error);
      setTotpCode(""); await load();
    } catch (e) { setError(e.message || "Authenticator sign-in failed."); }
    finally { setLoading(false); }
  }
  async function loginWithPasskey() {
    setLoading(true); setError(""); setNotice("");
    try {
      const { startAuthentication } = await import("@simplewebauthn/browser");
      const optionsResponse = await fetch("/api/admin/passkey?action=auth-options", { cache: "no-store" });
      const options = await optionsResponse.json(); if (!optionsResponse.ok) throw Error(options.error);
      const credential = await startAuthentication({ optionsJSON: options });
      const r = await fetch("/api/admin/passkey", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "auth-verify", response: credential }) });
      const d = await r.json(); if (!r.ok) throw Error(d.error);
      await load();
    } catch (e) { setError(e.message || "Passkey sign-in failed."); }
    finally { setLoading(false); }
  }
  async function setupTotp() {
    setSecurityBusy(true); setError(""); setNotice("");
    try {
      const r = await fetch("/api/admin/security", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "setup-totp" }) });
      const d = await r.json(); if (!r.ok) throw Error(d.error);
      setTotpSetup(d); setNotice("Scan this QR code with your authenticator app, then enter its 6-digit code to confirm.");
    } catch (e) { setError(e.message || "Could not start authenticator setup."); }
    finally { setSecurityBusy(false); }
  }
  async function confirmTotp(e) {
    e.preventDefault(); setSecurityBusy(true); setError(""); setNotice("");
    try {
      const r = await fetch("/api/admin/security", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "confirm-totp", code: totpSetupCode }) });
      const d = await r.json(); if (!r.ok) throw Error(d.error);
      setTotpSetup(null); setTotpSetupCode(""); setSecurity(d); setNotice("Authenticator app login enabled.");
    } catch (e) { setError(e.message || "Could not confirm authenticator app."); }
    finally { setSecurityBusy(false); }
  }
  async function addPasskey() {
    setSecurityBusy(true); setError(""); setNotice("");
    try {
      const { startRegistration } = await import("@simplewebauthn/browser");
      const optionsResponse = await fetch("/api/admin/passkey?action=register-options", { cache: "no-store" });
      const options = await optionsResponse.json(); if (!optionsResponse.ok) throw Error(options.error);
      const credential = await startRegistration({ optionsJSON: options });
      const r = await fetch("/api/admin/passkey", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "register-verify", response: credential }) });
      const d = await r.json(); if (!r.ok) throw Error(d.error);
      await load(); setNotice("Passkey added. You can now sign in with this device.");
    } catch (e) { setError(e.message || "Could not add passkey."); }
    finally { setSecurityBusy(false); }
  }
  async function requestCode(e) {
    e.preventDefault(); setLoading(true); setError(""); setNotice("");
    try {
      const r = await fetch("/api/admin/recovery", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "request-code", email: ADMIN_EMAIL }) });
      const d = await r.json(); if (!r.ok) throw Error(d.error);
      setCodeSent(true); setNotice("Verification code sent. Check your Gmail inbox and spam folder.");
    } catch (e) { setError(e.message || "Could not send verification code."); }
    finally { setLoading(false); }
  }
  async function resetPassword(e) {
    e.preventDefault(); setLoading(true); setError(""); setNotice("");
    try {
      const r = await fetch("/api/admin/recovery", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "reset-password", email: ADMIN_EMAIL, code: recoveryCode, password: newPassword }) });
      const d = await r.json(); if (!r.ok) throw Error(d.error);
      setPassword(""); setNewPassword(""); setRecoveryCode(""); setRecoveryMode(false); setCodeSent(false); setNotice("Password updated. Sign in using your new password.");
    } catch (e) { setError(e.message || "Could not update password."); }
    finally { setLoading(false); }
  }
  async function action(body) {
    setError(""); setNotice("");
    try {
      const r = await fetch("/api/admin/data", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const d = await r.json(); if (!r.ok) throw Error(d.error);
      setNotice("Saved successfully."); await load();
    } catch (e) { setError(e.message || "Could not save changes."); }
  }
  async function logout() {
    await fetch("/api/admin/auth", { method: "DELETE" }); setSigned(false); setData(null);
  }

  return <main className="admin-wrap"><section className="admin-shell">
    <div className="admin-topline"><a href="/" className="admin-back">← Back to portfolio</a><span className="admin-secure-label">SECURE ADMIN AREA</span></div>
    <header className="admin-heading"><p className="eyebrow">RAFI PORTFOLIO · CONTROL ROOM</p><h1>Admin Dashboard</h1><p>Manage portfolio statistics and visitor comments.</p></header>
    {error && <p className="admin-alert admin-alert-error" role="alert">{error}</p>}
    {notice && <p className="admin-alert admin-alert-success" role="status">{notice}</p>}
    {!signed ? <div className="admin-login-card">
      <div className="admin-login-icon">🔒</div>
      {!recoveryMode ? <>
        <h2>Administrator sign in</h2><p>Enter your private dashboard password.</p>
        <form onSubmit={login}><label htmlFor="admin-password">Admin password</label><input id="admin-password" type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" required minLength={1} />
          <button className="admin-primary-button" type="submit" disabled={loading}>{loading ? "Signing in…" : "Sign in with password"}</button></form>
        <div className="admin-security-divider">OR SIGN IN WITH AUTHENTICATOR</div>
        <form onSubmit={loginWithTotp}><label htmlFor="admin-totp-login">6-digit authenticator code</label><input id="admin-totp-login" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={totpCode} onChange={e => setTotpCode(e.target.value.replace(/\\D/g, "").slice(0, 6))} placeholder="000000" required />
          <button className="admin-primary-button" type="submit" disabled={loading || totpCode.length !== 6}>{loading ? "Verifying…" : "Sign in with code"}</button></form>
        <button className="admin-secondary-button" type="button" onClick={loginWithPasskey} disabled={loading}>Sign in with passkey</button>
        <a className="admin-secondary-button" href="/admin/recovery/" style={{ display: "block", textAlign: "center", textDecoration: "none" }}>Set up / forgot password?</a>
      </> : <>
        <h2>{codeSent ? "Verify your Gmail" : "Set or reset password"}</h2>
        <p>A verification code will be sent to the authorized administrator Gmail address.</p>
        {!codeSent ? <form onSubmit={requestCode}><label htmlFor="admin-email">Authorized Gmail</label><input id="admin-email" type="email" value={ADMIN_EMAIL} readOnly /><button className="admin-primary-button" type="submit" disabled={loading}>{loading ? "Sending…" : "Send verification code"}</button></form> :
          <form onSubmit={resetPassword}><label htmlFor="recovery-code">6-digit Gmail code</label><input id="recovery-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={recoveryCode} onChange={e => setRecoveryCode(e.target.value.replace(/\D/g, "").slice(0, 6))} required />
            <label htmlFor="new-admin-password">New password (12+ characters)</label><input id="new-admin-password" type="password" autoComplete="new-password" minLength={12} maxLength={128} value={newPassword} onChange={e => setNewPassword(e.target.value)} required />
            <button className="admin-primary-button" type="submit" disabled={loading || recoveryCode.length !== 6 || newPassword.length < 12}>{loading ? "Updating…" : "Save new password"}</button></form>}
        <button className="admin-secondary-button" type="button" onClick={() => { setRecoveryMode(false); setCodeSent(false); setError(""); setNotice(""); }}>Back to sign in</button>
      </>}
      <small>Authorized administrator: {ADMIN_EMAIL}</small>
    </div> : <>
      <div className="admin-toolbar"><div><strong>{ADMIN_EMAIL}</strong><span>Administrator</span></div><div className="admin-toolbar-actions"><button className="admin-secondary-button" onClick={load} disabled={loading}>↻ Refresh</button><button className="admin-secondary-button" onClick={logout}>Sign out</button></div></div>
      <section className="admin-login-card" style={{ marginBottom: 24 }}>
        <h2>Login security</h2>
        <p>Password, authenticator code and passkey are independent sign-in options. Set them up here; your password remains available.</p>
        <p>Authenticator app: <strong>{security.totpEnabled ? "Enabled" : "Not set up"}</strong> · Passkeys: <strong>{security.passkeyCount}</strong></p>
        {!security.totpEnabled && !totpSetup && <button className="admin-primary-button" type="button" onClick={setupTotp} disabled={securityBusy}>Set up authenticator app (QR)</button>}
        {totpSetup && <div style={{ marginTop: 16 }}>
          <p>Scan this QR code in your authenticator app:</p>
          <img src={totpSetup.qrDataUrl} alt="Authenticator setup QR code" width="260" height="260" style={{ display: "block", maxWidth: "100%", background: "#fff", padding: 10, borderRadius: 12 }} />
          <p>Manual setup key: <strong style={{ overflowWrap: "anywhere" }}>{totpSetup.secret}</strong></p>
          <form onSubmit={confirmTotp}><label htmlFor="totp-confirm-code">Enter the current 6-digit code to enable it</label><input id="totp-confirm-code" inputMode="numeric" maxLength={6} value={totpSetupCode} onChange={e => setTotpSetupCode(e.target.value.replace(/\\D/g, "").slice(0, 6))} required />
            <button className="admin-primary-button" type="submit" disabled={securityBusy || totpSetupCode.length !== 6}>Confirm authenticator</button></form>
        </div>}
        <button className="admin-secondary-button" type="button" onClick={addPasskey} disabled={securityBusy}>Add passkey to this device</button>
      </section>
      <section className="admin-stats" aria-label="Portfolio statistics">{[["Visitors", data?.stats.visitors], ["Likes", data?.stats.likes], ["Comments", data?.stats.comments], ["Shares", data?.stats.shares]].map(([label, value]) => <article className="admin-stat-card" key={label}><span>{label}</span><strong>{value ?? "—"}</strong></article>)}</section>
      <section className="admin-comments-section"><div className="admin-section-heading"><div><p className="eyebrow">COMMUNITY INBOX</p><h2>Comments & replies</h2></div><span>{data?.comments.length || 0} total</span></div>
        {loading ? <p className="admin-empty">Loading…</p> : !data?.comments.length ? <p className="admin-empty">No comments yet.</p> : <div className="admin-comment-list">{data.comments.map(c => <article className="admin-comment-card" key={c.id}><div className="admin-comment-meta"><div><strong>{c.display_name || "Visitor"}</strong><span>Comment #{c.id} · {date(c.created_at)}</span></div><span className={"admin-status admin-status-" + c.status}>{c.status}</span></div><p className="admin-comment-message">{c.message}</p><label htmlFor={"reply-" + c.id}>Your reply</label><textarea id={"reply-" + c.id} rows={3} maxLength={1000} value={replies[c.id] || ""} onChange={e => setReplies(v => ({ ...v, [c.id]: e.target.value }))} /><div className="admin-comment-actions"><button className="admin-primary-button" onClick={() => action({ action: "reply", id: c.id, reply: replies[c.id] || "" })}>Save reply</button>{c.status !== "approved" && <button className="admin-secondary-button" onClick={() => action({ action: "status", id: c.id, status: "approved" })}>Approve</button>}{c.status !== "rejected" && <button className="admin-secondary-button" onClick={() => action({ action: "status", id: c.id, status: "rejected" })}>Reject</button>}<button className="admin-secondary-button" onClick={() => { if (window.confirm("Delete this comment permanently?")) action({ action: "delete", id: c.id }); }}>Delete</button></div></article>)}</div>}
      </section>
    </>}
  </section></main>;
}
