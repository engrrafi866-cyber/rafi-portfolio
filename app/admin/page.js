"use client";
import { useEffect, useState } from "react";
import "./admin.css";


const date = v => v ? new Intl.DateTimeFormat("en-BD", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dhaka" }).format(new Date(v)) : "—";

export default function AdminPage() {
  const [phone, setPhone] = useState("");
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

  async function load() {
    setLoading(true); setError("");
    try {
      const r = await fetch("/api/admin/data", { cache: "no-store" });
      if (r.status === 401) { setSigned(false); return; }
      const d = await r.json();
      if (!r.ok) throw Error(d.error);
      setData(d); setReplies(Object.fromEntries(d.comments.map(c => [c.id, c.admin_reply || ""]))); setSigned(true);
    } catch (e) { setError(e.message || "Could not load dashboard."); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function login(e) {
    e.preventDefault(); setLoading(true); setError(""); setNotice("");
    try {
      const r = await fetch("/api/admin/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ phone, password }) });
      const d = await r.json(); if (!r.ok) throw Error(d.error);
      setPassword(""); await load();
    } catch (e) { setError(e.message || "Sign-in failed."); }
    finally { setLoading(false); }
  }
  async function requestCode(e) {
    e.preventDefault(); setLoading(true); setError(""); setNotice("");
    try {
      const r = await fetch("/api/admin/recovery", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "request-code", phone }) });
      const d = await r.json(); if (!r.ok) throw Error(d.error);
      setCodeSent(true); setNotice("A 6-digit verification code was sent to your registered Gmail inbox.");
    } catch (e) { setError(e.message || "Could not send verification code."); }
    finally { setLoading(false); }
  }
  async function resetPassword(e) {
    e.preventDefault(); setLoading(true); setError(""); setNotice("");
    try {
      const r = await fetch("/api/admin/recovery", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "reset-password", phone, code: recoveryCode, password: newPassword }) });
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
        <h2>Administrator sign in</h2><p>Enter your registered mobile number and private dashboard password.</p>
        <form onSubmit={login}><label htmlFor="admin-phone">Mobile number</label><input id="admin-phone" type="tel" inputMode="tel" autoComplete="username" value={phone} onChange={e => setPhone(e.target.value)} required /><label htmlFor="admin-password">Admin password</label><input id="admin-password" type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" required minLength={1} />
          <button className="admin-primary-button" type="submit" disabled={loading || !phone.trim()}>{loading ? "Signing in…" : "Sign in"}</button></form>
        <button className="admin-secondary-button" type="button" onClick={() => { setRecoveryMode(true); setCodeSent(false); setError(""); setNotice(""); }} style={{ display: "block", width: "100%" }}>Forgot password? Get Gmail OTP</button>
      </> : <>
        <h2>{codeSent ? "Verify your Gmail OTP" : "Reset password"}</h2>
        <p>A one-time 6-digit code will be sent to the administrator Gmail address on file.</p>
        {!codeSent ? <form onSubmit={requestCode}><label htmlFor="recovery-phone">Registered mobile number</label><input id="recovery-phone" type="tel" inputMode="tel" value={phone} onChange={e => setPhone(e.target.value)} required /><button className="admin-primary-button" type="submit" disabled={loading || !phone.trim()}>{loading ? "Sending…" : "Send Gmail OTP"}</button></form> :
          <form onSubmit={resetPassword}><label htmlFor="recovery-code">6-digit Gmail OTP</label><input id="recovery-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={recoveryCode} onChange={e => setRecoveryCode(e.target.value.replace(/\D/g, "").slice(0, 6))} required />
            <label htmlFor="new-admin-password">New password (12+ characters)</label><input id="new-admin-password" type="password" autoComplete="new-password" minLength={12} maxLength={128} value={newPassword} onChange={e => setNewPassword(e.target.value)} required />
            <button className="admin-primary-button" type="submit" disabled={loading || recoveryCode.length !== 6 || newPassword.length < 12}>{loading ? "Updating…" : "Save new password"}</button></form>}
        <button className="admin-secondary-button" type="button" onClick={() => { setRecoveryMode(false); setCodeSent(false); setError(""); setNotice(""); }}>Back to sign in</button>
      </>}

    </div> : <>
      <div className="admin-toolbar"><div><strong>Administrator</strong><span>Signed in securely</span></div><div className="admin-toolbar-actions"><button className="admin-secondary-button" onClick={load} disabled={loading}>↻ Refresh</button><button className="admin-secondary-button" onClick={logout}>Sign out</button></div></div>
      <section className="admin-stats" aria-label="Portfolio statistics">{[["Visitors", data?.stats.visitors], ["Likes", data?.stats.likes], ["Comments", data?.stats.comments], ["Shares", data?.stats.shares]].map(([label, value]) => <article className="admin-stat-card" key={label}><span>{label}</span><strong>{value ?? "—"}</strong></article>)}</section>
      <section className="admin-comments-section"><div className="admin-section-heading"><div><p className="eyebrow">COMMUNITY INBOX</p><h2>Comments & replies</h2></div><span>{data?.comments.length || 0} total</span></div>
        {loading ? <p className="admin-empty">Loading…</p> : !data?.comments.length ? <p className="admin-empty">No comments yet.</p> : <div className="admin-comment-list">{data.comments.map(c => <article className="admin-comment-card" key={c.id}><div className="admin-comment-meta"><div><strong>{c.display_name || "Visitor"}</strong><span>Comment #{c.id} · {date(c.created_at)}</span></div><span className={"admin-status admin-status-" + c.status}>{c.status}</span></div><p className="admin-comment-message">{c.message}</p><label htmlFor={"reply-" + c.id}>Your reply</label><textarea id={"reply-" + c.id} rows={3} maxLength={1000} value={replies[c.id] || ""} onChange={e => setReplies(v => ({ ...v, [c.id]: e.target.value }))} /><div className="admin-comment-actions"><button className="admin-primary-button" onClick={() => action({ action: "reply", id: c.id, reply: replies[c.id] || "" })}>Save reply</button>{c.status !== "approved" && <button className="admin-secondary-button" onClick={() => action({ action: "status", id: c.id, status: "approved" })}>Approve</button>}{c.status !== "rejected" && <button className="admin-secondary-button" onClick={() => action({ action: "status", id: c.id, status: "rejected" })}>Reject</button>}<button className="admin-secondary-button" onClick={() => { if (window.confirm("Delete this comment permanently?")) action({ action: "delete", id: c.id }); }}>Delete</button></div></article>)}</div>}
      </section>
    </>}
  </section></main>;
}
