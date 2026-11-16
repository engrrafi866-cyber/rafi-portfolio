"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") === "/admin/media" ? "/admin/media/" : "/admin/media/";

  async function submit(event) {
    event.preventDefault();
    if (busy || !password) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
        cache: "no-store"
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Sign-in failed.");
      setPassword("");
      router.replace(next);
      router.refresh();
    } catch (reason) {
      setError(reason.message || "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="page-shell">
      <section className="media-uploader-card" style={{ maxWidth: 480, margin: "4rem auto" }}>
        <p className="eyebrow">OWNER ACCESS</p>
        <h1>Admin sign in</h1>
        <p>This area is restricted to the site owner. Visitors can continue browsing the public portfolio.</p>
        <form className="media-uploader-form" onSubmit={submit}>
          <label htmlFor="owner-password">Owner password</label>
          <input id="owner-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          <button className="button button-yellow" type="submit" disabled={busy || !password}>{busy ? "Signing in…" : "Sign in securely"}</button>
        </form>
        {error ? <p className="media-uploader-error" role="alert">{error}</p> : null}
      </section>
    </main>
  );
}
