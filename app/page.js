import Link from "next/link";
import SocialLinks from "../components/SocialLinks";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

const sections = [
  { number: "01", label: "ABOUT", title: "Who I am", description: "A curious learner interested in technology, creative work, and discovering new experiences.", href: "/about/", action: "Read about me" },
  { number: "02", label: "EDUCATION", title: "My studies", description: "Computer Technology diploma background and current Computer Science & Engineering studies.", href: "/about/", action: "View education" },
  { number: "03", label: "SKILLS", title: "What I do", description: "Graphic Design, Microsoft Office, Office Management, and Computer Operation.", href: "/skills/", action: "See my skills" },
  { number: "04", label: "PROJECTS", title: "My work", description: "A growing portfolio where I’ll share real academic, personal, and creative projects.", href: "/projects/", action: "Explore projects" },
  { number: "05", label: "CV / RESUME", title: "My profile", description: "A quick overview of my academic background, skills, and career objective.", href: "/cv-resume/", action: "View CV summary" },
  { number: "06", label: "CONTACT", title: "Let’s connect", description: "Visit my contact page to find out how to get in touch.", href: "/contact/", action: "Contact me" }
];

export default function HomePage() {
  return (
    <div className="home-wrap">
      <section className="home-top-clock" aria-label="Bangladesh date and time">
        <div className="home-top-clock-item">
          <span className="activity-label">TODAY · BANGLADESH</span>
          <strong data-bangladesh-date>Loading date…</strong>
        </div>
        <div className="home-top-clock-item">
          <span className="activity-label">LIVE TIME · UTC+06:00</span>
          <time data-bangladesh-clock>--:--:--</time>
        </div>
      </section>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">— WELCOME TO MY WEBSITE</p>
          <h1>Hello, I’m<br />Rafi Ahammed Ullas</h1>
          <p className="hero-description">CSE student with a Computer Technology background, interested in design, digital skills, and new journeys.</p>
          <div className="hero-actions">
            <Link className="button button-yellow" href="/about/">About Me</Link>
            <Link className="button button-outline" href="/contact/">Contact</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-frame">
            <img src="https://rafi984.wordpress.com/wp-content/uploads/2026/11/rafi-profile-photo.jpg?w=1024" alt="Portrait of Rafi Ahammed Ullas" width="1024" height="1024" />
          </div>
          <p className="portrait-caption">TECHNOLOGY · CREATIVE SKILLS · JOURNEYS</p>
        </div>
      </section>
      <div className="section-divider" />
      <section className="overview">
        <div className="section-heading">
          <p className="eyebrow">A QUICK OVERVIEW</p>
          <h2>Explore my profile</h2>
          <p>A short introduction to each part of my journey—open any section to learn more.</p>
        </div>
        <div className="overview-grid">
          {sections.map((section) => (
            <article className="overview-card" key={section.number}>
              <p className="card-label">{section.number} · {section.label}</p>
              <h3>{section.title}</h3>
              <p>{section.description}</p>
              <Link href={section.href}>{section.action} <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </section>
      <div className="section-divider" />
      <section className="overview home-social-section" aria-labelledby="home-social-heading">
        <div className="section-heading">
          <p className="eyebrow">STAY CONNECTED</p>
          <h2 id="home-social-heading">Find me on social media</h2>
          <p>Follow my profiles or contact me through the links below.</p>
        </div>
        <SocialLinks className="home-social-links" />
      </section>
      <div className="section-divider" />
      <section
        className="activity-dashboard"
        id="portfolio-activity"
        data-analytics-dashboard
        data-supabase-url={supabaseUrl}
        data-supabase-key={supabaseKey}
        data-configured={supabaseUrl && supabaseKey ? "true" : "false"}
        aria-labelledby="activity-heading"
      >
        <div className="activity-heading">
          <p className="eyebrow">COMMUNITY ACTIVITY</p>
          <h2 id="activity-heading">Your thoughts matter</h2>
          <p>Like, share, or leave a comment. Comments are reviewed before appearing publicly.</p>
        </div>
        <div className="activity-stats" aria-label="Portfolio activity statistics">
          <div><span>Visitors</span><strong data-stat-value="visitors">—</strong></div>
          <div><span>Likes</span><strong data-stat-value="likes">—</strong></div>
          <div><span>Comments</span><strong data-stat-value="comments">—</strong></div>
          <div><span>Shares</span><strong data-stat-value="shares">—</strong></div>
        </div>
        <div className="activity-actions">
          <button className="activity-button activity-like" type="button" data-action="like" aria-pressed="false">
            <span data-like-label>♡ Like</span>
          </button>
          <button className="activity-button activity-share" type="button" data-action="share">↗ Share</button>
          <a className="activity-button activity-comment-link" href="#activity-comments">Comment ↓</a>
        </div>
        <p className="activity-status" data-analytics-status role="status" aria-live="polite">Connecting activity…</p>
        <div className="activity-comments" id="activity-comments">
          <div>
            <p className="activity-label">JOIN THE CONVERSATION</p>
            <h3>Leave a comment</h3>
            <p className="activity-description">Please keep comments respectful. Your comment will be visible after review.</p>
          </div>
          <form className="activity-comment-form" data-comment-form>
            <label htmlFor="activity-name">Name <span>(optional)</span></label>
            <input id="activity-name" name="name" type="text" maxLength={40} placeholder="Your name" autoComplete="name" />
            <label htmlFor="activity-message">Comment</label>
            <textarea id="activity-message" name="message" rows={4} minLength={2} maxLength={500} required placeholder="Write your comment…"></textarea>
            <div className="activity-honeypot" aria-hidden="true">
              <label htmlFor="activity-website">Website</label>
              <input id="activity-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <button className="activity-button activity-submit" type="submit">Post Comment</button>
          </form>
          <div className="activity-comment-list" data-comment-list aria-live="polite">
            <p className="activity-comment-empty">Loading comments…</p>
          </div>
        </div>
      </section>
    </div>
  );
}
