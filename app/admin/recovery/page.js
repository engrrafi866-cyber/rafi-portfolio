import "../admin.css";

export default function AdminRecoveryPage() {
  return <main className="admin-wrap"><section className="admin-shell">
    <div className="admin-topline"><a href="/admin/" className="admin-back">← Back to admin sign in</a><span className="admin-secure-label">SECURE ADMIN AREA</span></div>
    <header className="admin-heading"><p className="eyebrow">RAFI PORTFOLIO · ACCOUNT RECOVERY</p><h1>Admin password recovery</h1><p>Verify your registered mobile number to reset the dashboard password.</p></header>
    <div className="admin-login-card">
      <div className="admin-login-icon">🔐</div>
      <h2>Send SMS verification code</h2>
      <p>A one-time code will be sent to the administrator mobile number configured securely in the server.</p>
      <form action="/api/admin/recovery" method="post">
        <input type="hidden" name="action" value="request-code" />
        <button className="admin-primary-button" id="send-code-btn" type="submit">Send SMS code</button>
      </form>
    </div>
  </section></main>;
}
