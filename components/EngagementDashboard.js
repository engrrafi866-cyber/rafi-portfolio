const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const configured = Boolean(supabaseUrl && supabaseAnonKey);

export default function EngagementDashboard() {
  return (
    <section
      className="activity-section"
      aria-labelledby="activity-title"
      data-analytics-dashboard
      data-supabase-url={supabaseUrl}
      data-supabase-key={supabaseAnonKey}
      data-configured={configured ? "true" : "false"}
    >
      <div className="section-heading">
        <p className="eyebrow">LIVE WEBSITE ACTIVITY</p>
        <h2 id="activity-title">Portfolio community</h2>
        <p>Live visitor counts and community reactions, designed for desktop and mobile.</p>
      </div>

      <div className="activity-panel">
        <div className="activity-stats-grid">
          <article className="activity-stat-card">
            <span className="activity-stat-label">UNIQUE VISITORS</span>
            <strong data-stat-value="visitors">—</strong>
            <span className="activity-stat-note">One browser per visitor ID</span>
          </article>
          <article className="activity-stat-card">
            <span className="activity-stat-label">LIKES</span>
            <strong data-stat-value="likes">—</strong>
            <span className="activity-stat-note">Unique browser likes</span>
          </article>
          <article className="activity-stat-card">
            <span className="activity-stat-label">COMMENTS</span>
            <strong data-stat-value="comments">—</strong>
            <span className="activity-stat-note">Comments submitted</span>
          </article>
          <article className="activity-stat-card">
            <span className="activity-stat-label">SHARES</span>
            <strong data-stat-value="shares">—</strong>
            <span className="activity-stat-note">Successful share actions only</span>
          </article>
        </div>

        <div className="activity-action-row">
          <div>
            <h3>Enjoying the portfolio?</h3>
            <p>Your feedback helps this website grow.</p>
          </div>
          <div className="activity-buttons">
            <button className="activity-button activity-like-button" type="button" data-action="like" disabled={!configured} aria-pressed="false">
              <span data-like-label>♡ Like</span>
              <strong data-stat-value="likes">—</strong>
            </button>
            <button className="activity-button activity-share-button" type="button" data-action="share">
              <span>Share website</span>
              <strong data-stat-value="shares">—</strong>
            </button>
          </div>
        </div>

        <div className="activity-comments-layout">
          <form className="activity-comment-form" data-comment-form>
            <p className="activity-form-kicker">LEAVE A MESSAGE</p>
            <h3>Write a comment</h3>
            <label htmlFor="activity-comment-name">Name (optional)</label>
            <input id="activity-comment-name" name="name" type="text" maxLength="40" placeholder="Your name" disabled={!configured} />
            <label htmlFor="activity-comment-message">Comment</label>
            <textarea id="activity-comment-message" name="message" rows="4" maxLength="500" placeholder="Write something kind or helpful..." required disabled={!configured}></textarea>
            <input className="activity-honeypot" type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
            <button className="activity-submit-button" type="submit" disabled={!configured}>Submit comment</button>
          </form>

          <div className="activity-comments-feed">
            <p className="activity-form-kicker">COMMUNITY NOTES</p>
            <h3>Recent comments</h3>
            <div className="activity-comment-list" data-comment-list>
              <p className="activity-comment-empty">Approved comments will appear here.</p>
            </div>
            <p className="activity-moderation-note">Comments are checked before they appear publicly. Share counts record successful share-button actions, not forwarded messages.</p>
          </div>
        </div>

        <p className="activity-status" data-analytics-status aria-live="polite">
          {configured
            ? "Connecting to live website statistics..."
            : "Live counters need a database connection before real numbers can appear."}
        </p>
      </div>
    </section>
  );
}
