import "../admin.css";

const ADMIN_EMAIL = "engrrafi866@gmail.com";

export default function AdminRecoveryPage() {
  return <main className="admin-wrap"><section className="admin-shell">
    <div className="admin-topline"><a href="/admin/" className="admin-back">← Back to admin sign in</a><span className="admin-secure-label">SECURE ADMIN AREA</span></div>
    <header className="admin-heading"><p className="eyebrow">RAFI PORTFOLIO · ACCOUNT RECOVERY</p><h1>Admin password recovery</h1><p>Verify the authorized Gmail address to set or reset the dashboard password.</p></header>
    <div className="admin-login-card">
      <div className="admin-login-icon">🔐</div>
      <h2>Send verification code</h2>
      <p>A one-time code will be sent to the authorized administrator address.</p>
      <form action="/api/admin/recovery" method="post">
        <input type="hidden" name="action" value="request-code" />
        <label htmlFor="admin-email">Authorized Gmail</label>
        <input id="admin-email" name="email" type="email" value={ADMIN_EMAIL} readOnly />
        <button className="admin-primary-button" id="send-code-btn" type="submit">Send verification code</button>
      </form>
      <small>Authorized administrator: {ADMIN_EMAIL}</small>
    </div>
  </section></main>;
}
