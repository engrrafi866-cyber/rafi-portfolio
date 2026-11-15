"use client";

import { useCallback, useEffect, useState } from "react";
import "./admin.css";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const ADMIN_EMAIL = "engrrafi866@gmail.com";
const CDN_URL = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js";

function loadSupabase() {
  return new Promise((resolve, reject) => {
    if (window.supabase?.createClient) return resolve(window.supabase);
    const existing = document.querySelector('script[data-supabase-sdk]');
    if (existing) {
      existing.addEventListener("load", () => resolve(window.supabase), { once: true });
      existing.addEventListener("error", reject, { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = CDN_URL;
    script.async = true;
    script.dataset.supabaseSdk = "true";
    script.onload = () => window.supabase?.createClient ? resolve(window.supabase) : reject(new Error("Supabase client failed to load."));
    script.onerror = () => reject(new Error("Could not load the secure sign-in library."));
    document.head.appendChild(script);
  });
}

function formatDate(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Dhaka"
  }).format(new Date(value));
}

export default function AdminPage() {
  const [client, setClient] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [stats, setStats] = useState(null);
  const [comments, setComments] = useState([]);
  const [replies, setReplies] = useState({});
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    let alive = true;
    let authSubscription;
    async function initialize() {
      if (!SUPABASE_URL || !SUPABASE_KEY) {
        setError("Supabase environment variables are not configured in Vercel.");
        setLoading(false);
        return;
      }
      try {
        const sdk = await loadSupabase();
        const supabase = sdk.createClient(SUPABASE_URL, SUPABASE_KEY, {
          auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
        });
        if (!alive) return;
        setClient(supabase);
        const { data } = await supabase.auth.getSession();
        if (alive) setSession(data.session);
        const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
          if (alive) setSession(nextSession);
        });
        authSubscription = listener.subscription;
      } catch (loadError) {
        if (alive) setError(loadError.message || "Could not initialize Supabase.");
      } finally {
        if (alive) setLoading(false);
      }
    }
    initialize();
    return () => {
      alive = false;
      authSubscription?.unsubscribe();
    };
  }, []);

  const loadDashboard = useCallback(async () => {
    if (!client || !session) return;
    setLoading(true);
    setError("");
    try {
      const [{ data: statData, error: statError }, { data: commentData, error: commentError }] = await Promise.all([
        client.rpc("get_portfolio_stats"),
        client.rpc("admin_list_portfolio_comments")
      ]);
      if (statError) throw statError;
      if (commentError) throw commentError;
      setStats(statData);
      setComments(commentData || []);
      setReplies(Object.fromEntries((commentData || []).map((item) => [item.id, item.admin_reply || ""])));
    } catch (loadError) {
      setError(loadError.message || "Could not load dashboard data.");
    } finally {
      setLoading(false);
    }
  }, [client, session]);

  useEffect(() => {
    if (session) loadDashboard();
  }, [session, loadDashboard]);

  async function sendMagicLink(event) {
    event.preventDefault();
    if (!client) return;
    if (email.trim().toLowerCase() !== ADMIN_EMAIL) {
      setError("This email is not on the admin allowlist.");
      return;
    }
    setSending(true);
    setError("");
    setNotice("");
    try {
      const { error: authError } = await client.auth.signInWithOtp({
        email: ADMIN_EMAIL,
        options: { emailRedirectTo: window.location.origin + "/admin/" }
      });
      if (authError) throw authError;
      setNotice("A secure sign-in link has been sent to your admin email. Open it on this device to continue.");
    } catch (authError) {
      setError(authError.message || "Could not send the sign-in link.");
    } finally {
      setSending(false);
    }
  }

  async function updateStatus(commentId, status) {
    if (!client) return;
    setBusyId(commentId);
    setError("");
    try {
      const { error: actionError } = await client.rpc("admin_set_portfolio_comment_status", {
        p_comment_id: commentId,
        p_status: status
      });
      if (actionError) throw actionError;
      await loadDashboard();
      setNotice("Comment status updated.");
    } catch (actionError) {
      setError(actionError.message || "Could not update comment status.");
    } finally {
      setBusyId(null);
    }
  }

  async function saveReply(commentId) {
    if (!client) return;
    setBusyId(commentId);
    setError("");
    try {
      const { error: actionError } = await client.rpc("admin_reply_to_portfolio_comment", {
        p_comment_id: commentId,
        p_reply: replies[commentId] || ""
      });
      if (actionError) throw actionError;
      await loadDashboard();
      setNotice("Your reply has been saved and will appear under the comment when it is approved.");
    } catch (actionError) {
      setError(actionError.message || "Could not save reply.");
    } finally {
      setBusyId(null);
    }
  }

  async function deleteComment(commentId) {
    if (!client || !window.confirm("Delete this comment permanently?")) return;
    setBusyId(commentId);
    setError("");
    try {
      const { error: actionError } = await client.rpc("admin_delete_portfolio_comment", {
        p_comment_id: commentId
      });
      if (actionError) throw actionError;
      await loadDashboard();
      setNotice("Comment deleted.");
    } catch (actionError) {
      setError(actionError.message || "Could not delete comment.");
    } finally {
      setBusyId(null);
    }
  }

  async function signOut() {
    if (!client) return;
    await client.auth.signOut();
    setComments([]);
    setStats(null);
  }

  const isAdmin = session?.user?.email?.toLowerCase() === ADMIN_EMAIL;

  return (
    <main className="admin-wrap">
      <section className="admin-shell">
        <div className="admin-topline">
          <a href="/" className="admin-back">← Back to portfolio</a>
          <span className="admin-secure-label">SECURE ADMIN AREA</span>
        </div>
        <header className="admin-heading">
          <p className="eyebrow">RAFI PORTFOLIO · CONTROL ROOM</p>
          <h1>Admin Dashboard</h1>
          <p>Review visitor feedback, reply to comments, and manage your portfolio community.</p>
        </header>

        {error && <p className="admin-alert admin-alert-error" role="alert">{error}</p>}
        {notice && <p className="admin-alert admin-alert-success" role="status">{notice}</p>}

        {loading && !client ? (
          <div className="admin-card">Preparing secure admin sign-in…</div>
        ) : !session ? (
          <form className="admin-login-card" onSubmit={sendMagicLink}>
            <div className="admin-login-icon">✉</div>
            <h2>Sign in with email</h2>
            <p>A one-time secure link will be sent to the approved administrator address.</p>
            <label htmlFor="admin-email">Admin email</label>
            <input id="admin-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />
            <button className="admin-primary-button" type="submit" disabled={sending || !client}>
              {sending ? "Sending link…" : "Send secure sign-in link"}
            </button>
            <small>Only {ADMIN_EMAIL} is authorized to manage comments.</small>
          </form>
        ) : !isAdmin ? (
          <div className="admin-card">
            <h2>Access denied</h2>
            <p>This account is not authorized to use the portfolio dashboard.</p>
            <button className="admin-secondary-button" onClick={signOut}>Sign out</button>
          </div>
        ) : (
          <>
            <div className="admin-toolbar">
              <div><strong>{session.user.email}</strong><span>Administrator</span></div>
              <div className="admin-toolbar-actions">
                <button className="admin-secondary-button" onClick={loadDashboard} disabled={loading}>↻ Refresh</button>
                <button className="admin-secondary-button" onClick={signOut}>Sign out</button>
              </div>
            </div>

            <section className="admin-stats" aria-label="Portfolio statistics">
              {[
                ["Visitors", stats?.visitors],
                ["Likes", stats?.likes],
                ["Comments", stats?.comments],
                ["Shares", stats?.shares]
              ].map(([label, value]) => (
                <article className="admin-stat-card" key={label}>
                  <span>{label}</span><strong>{value ?? "—"}</strong>
                </article>
              ))}
            </section>

            <section className="admin-comments-section">
              <div className="admin-section-heading">
                <div><p className="eyebrow">COMMUNITY INBOX</p><h2>Comments & replies</h2></div>
                <span>{comments.length} total</span>
              </div>
              {loading ? <p className="admin-empty">Refreshing comments…</p> : comments.length === 0 ? (
                <p className="admin-empty">No comments have been submitted yet.</p>
              ) : (
                <div className="admin-comment-list">
                  {comments.map((comment) => (
                    <article className="admin-comment-card" key={comment.id}>
                      <div className="admin-comment-meta">
                        <div><strong>{comment.display_name || "Visitor"}</strong><span>Comment #{comment.id} · {formatDate(comment.created_at)}</span></div>
                        <span className={"admin-status admin-status-" + comment.status}>{comment.status}</span>
                      </div>
                      <p className="admin-comment-message">{comment.message}</p>
                      <p className="admin-visitor-id">Anonymous visitor ID: {comment.visitor_id || "not recorded"}</p>
                      <label htmlFor={"reply-" + comment.id}>Your reply</label>
                      <textarea id={"reply-" + comment.id} rows={3} maxLength={1000} value={replies[comment.id] || ""} onChange={(event) => setReplies((current) => ({ ...current, [comment.id]: event.target.value }))} placeholder="Write a helpful reply…" />
                      {comment.admin_replied_at && <small className="admin-replied-at">Last replied: {formatDate(comment.admin_replied_at)}</small>}
                      <div className="admin-comment-actions">
                        <button className="admin-primary-button" onClick={() => saveReply(comment.id)} disabled={busyId === comment.id || !(replies[comment.id] || "").trim()}>{busyId === comment.id ? "Saving…" : "Save reply"}</button>
                        {comment.status !== "approved" && <button className="admin-secondary-button" onClick={() => updateStatus(comment.id, "approved")} disabled={busyId === comment.id}>Approve</button>}
                        {comment.status !== "rejected" && <button className="admin-secondary-button" onClick={() => updateStatus(comment.id, "rejected")} disabled={busyId === comment.id}>Reject</button>}
                        <button className="admin-danger-button" onClick={() => deleteComment(comment.id)} disabled={busyId === comment.id}>Delete</button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
            <p className="admin-footnote">Likes and shares are recorded with anonymous browser IDs. They do not reveal a visitor’s real name or identity.</p>
          </>
        )}
      </section>
    </main>
  );
}
