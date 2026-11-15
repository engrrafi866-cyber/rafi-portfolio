"use client";
import { useState } from "react";
import "../admin.css";

const ADMIN_EMAIL = "engrrafi866@gmail.com";

export default function AdminRecoveryPage() {
  const [codeSent, setCodeSent] = useState(false);
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function requestCode(e) {
    e.preventDefault();
    setLoading(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/admin/recovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "request-code", email: ADMIN_EMAIL })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not send verification code.");
      setCodeSent(true);
      setNotice("Verification code sent. Check your Gmail inbox and spam folder.");
    } catch (err) {
      setError(err.message || "Could not send verification code.");
    } finally {
      setLoading(false);
    }
  }

  async function resetPassword(e) {
    e.preventDefault();
    setLoading(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/admin/recovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset-password", email: ADMIN_EMAIL, code, password })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not update password.");
      setNotice("Password updated. You can now sign in with your new password.");
      setCode(""); setPassword(""); setCodeSent(false);
    } catch (err) {
      setError(err.message || "Could not update password.");
    } finally {
      setLoading(false);
    }
  }

  return <main className="admin-wrap"><section className="admin-shell">
    <div className="admin-topline"><a href="/admin/" className="admin-back">← Back to admin sign in</a><span className="admin-secure-label">SECURE ADMIN AREA</span></div>
    <header className="admin-heading"><p className="eyebrow">RAFI PORTFOLIO · ACCOUNT RECOVERY</p><h1>Admin password recovery</h1><p>Verify the authorized Gmail address to set or reset the dashboard password.</p></header>
    {error && <p className="admin-alert admin-alert-error" role="alert">{error}</p>}
    {notice && <p className="admin-alert admin-alert-success" role="status">{notice}</p>}
    <div className="admin-login-card">
      <div className="admin-login-icon">🔐</div>
      <h2>{codeSent ? "Verify your Gmail" : "Send verification code"}</h2>
      <p>A one-time code will be sent to the authorized administrator address.</p>
      {!codeSent ? <form onSubmit={requestCode}>
        <label htmlFor="admin-email">Authorized Gmail</label>
        <input id="admin-email" type="email" value={ADMIN_EMAIL} readOnly />
        <button className="admin-primary-button" type="submit" disabled={loading}>{loading ? "Sending…" : "Send verification code"}</button>
      </form> : <form onSubmit={resetPassword}>
        <label htmlFor="recovery-code">6-digit Gmail code</label>
        <input id="recovery-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={e => setCode(e.target.value.replace(/\\D/g, "").slice(0, 6))} required />
        <label htmlFor="new-admin-password">New password (12+ characters)</label>
        <input id="new-admin-password" type="password" autoComplete="new-password" minLength={12} maxLength={128} value={password} onChange={e => setPassword(e.target.value)} required />
        <button className="admin-primary-button" type="submit" disabled={loading || code.length !== 6 || password.length < 12}>{loading ? "Updating…" : "Save new password"}</button>
      </form>}
      <small>Authorized administrator: {ADMIN_EMAIL}</small>
    </div>
  </section></main>;
}
