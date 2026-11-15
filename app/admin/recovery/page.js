import "../admin.css";

export default function AdminRecoveryPage() {
  return <main className="admin-wrap"><section className="admin-shell">
    <div className="admin-topline"><a href="/admin/" className="admin-back">← Back to admin sign in</a><span className="admin-secure-label">SECURE ADMIN AREA</span></div>
    <header className="admin-heading"><p className="eyebrow">RAFI PORTFOLIO · ACCOUNT RECOVERY</p><h1>Admin password recovery</h1><p>Use your one-time recovery key to set a new dashboard password.</p></header>
    <div className="admin-login-card">
      <div className="admin-login-icon">🔐</div>
      <h2>Reset administrator password</h2>
      <form action="/api/admin/recovery" method="post">
        <label htmlFor="recovery-key">One-time recovery key</label>
        <input id="recovery-key" name="recoveryCode" type="password" autoComplete="off" required />
        <label htmlFor="new-admin-password">New password (12–128 characters)</label>
        <input id="new-admin-password" name="password" type="password" minLength={12} maxLength={128} autoComplete="new-password" required />
        <button className="admin-primary-button" type="submit">Reset password</button>
      </form>
      <p className="admin-help-text">The recovery key works once only. Keep it offline and never share it.</p>
    </div>
  </section></main>;
}
