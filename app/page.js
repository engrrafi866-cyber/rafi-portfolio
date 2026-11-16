import Link from "next/link";
import SocialLinks from "../components/SocialLinks";

const sections = [
  {
    number: "01",
    label: "PROJECTS",
    title: "Selected work",
    description: "Explore practical, academic, and creative work as the portfolio grows.",
    href: "/projects/",
    action: "Explore projects"
  },
  {
    number: "02",
    label: "SKILLS",
    title: "Tools and skills",
    description: "A concise overview of technical, digital, and creative skills.",
    href: "/skills/",
    action: "View skills"
  },
  {
    number: "03",
    label: "ABOUT",
    title: "A little about me",
    description: "Read a short introduction and learn about my interests and learning journey.",
    href: "/about/",
    action: "Read more"
  },
  {
    number: "04",
    label: "CONTACT",
    title: "Get in touch",
    description: "Use the contact page or public professional profiles to connect.",
    href: "/contact/",
    action: "Contact"
  }
];

export default function HomePage() {
  return (
    <div className="home-wrap">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">— PERSONAL PORTFOLIO</p>
          <h1 className="hero-title-one-line">Hello, I’m Rafi</h1>
          <p className="hero-description">
            A Computer Science & Engineering student exploring technology,
            digital creativity, and practical problem-solving.
          </p>
          <div className="hero-actions">
            <Link className="button button-yellow" href="/projects/">View Projects</Link>
            <Link className="button button-outline" href="/contact/">Get in touch</Link>
          </div>
        </div>
        <div className="hero-visual" aria-label="Portfolio introduction">
          <div className="portrait-frame">
            <img
              className="hero-profile-photo"
              src="/cv-profile-photo.jpg"
              alt="Rafi Ahammed Ullas"
              width="520"
              height="650"
              fetchPriority="high"
            />
          </div>
          <p className="portrait-caption">TECHNOLOGY · DIGITAL SKILLS · CREATIVE WORK</p>
        </div>
      </section>

      <div className="section-divider" />

      <section className="overview">
        <div className="section-heading">
          <p className="eyebrow">EXPLORE</p>
          <h2>What you’ll find here</h2>
          <p>Projects, skills, a short introduction, and ways to connect.</p>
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

      <section className="home-social-section" aria-labelledby="home-social-heading">
        <div className="section-heading">
          <p className="eyebrow">ELSEWHERE ONLINE</p>
          <h2>Professional profiles</h2>
          <p>Find my public work and profiles through these links.</p>
        </div>
        <SocialLinks className="home-social-links" />
      </section>

      <section
        className="activity-dashboard"
        id="portfolio-activity"
        data-analytics-dashboard
        aria-labelledby="activity-heading"
      >
        <div className="activity-heading">
          <p className="eyebrow">PORTFOLIO ACTIVITY</p>
          <h2>Support this portfolio</h2>
          <p>If you find the portfolio useful, leave a like or share the website.</p>
        </div>

        <div className="activity-stats" aria-label="Portfolio activity statistics">
          <div><span>Visitors</span><strong data-stat-value="visitors">—</strong></div>
          <div><span>Likes</span><strong data-stat-value="likes">—</strong></div>
          <div><span>Shares</span><strong data-stat-value="shares">—</strong></div>
          <div><span>Comments</span><strong data-stat-value="comments">—</strong></div>
        </div>

        <div className="activity-actions">
          <button className="activity-button activity-like" type="button" data-action="like" aria-pressed="false">
            <span data-like-label>♡ Like</span>
          </button>
          <button className="activity-button activity-share" type="button" data-action="share">
            ↗ Share
          </button>
          <Link className="activity-button" href="/contact/">Get in touch</Link>
        </div>
        <p className="activity-status" data-analytics-status role="status" aria-live="polite">
          Connecting activity…
        </p>

        <div className="activity-comments" aria-labelledby="comment-heading">
          <div className="activity-comments-intro">
            <p className="eyebrow">LEAVE A MESSAGE</p>
            <h3 id="comment-heading">Have a thought to share?</h3>
            <p className="activity-description">
              Send a private message. I’ll receive an email notification and can reply to your email address.
              Your email address will never be shown publicly.
            </p>
            <div className="comment-privacy-note">
              <span aria-hidden="true">🔒</span>
              <span>Your name, email and message are kept private and used only to respond to you.</span>
            </div>
          </div>

          <form className="activity-comment-form" data-comment-form>
            <label htmlFor="comment-name">Your name</label>
            <input id="comment-name" name="name" type="text" autoComplete="name" maxLength={60} required placeholder="Enter your name" />

            <label htmlFor="comment-email">Your email address</label>
            <input id="comment-email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@example.com" />
            <p className="comment-field-hint">I’ll use this only to reply to your message.</p>

            <label htmlFor="comment-message">Your message</label>
            <textarea id="comment-message" name="message" minLength={3} maxLength={1200} required placeholder="Write your message here…" />

            <label className="activity-honeypot" aria-hidden="true" htmlFor="comment-website">Leave this field empty</label>
            <input className="activity-honeypot" id="comment-website" name="website" type="text" tabIndex={-1} autoComplete="off" />

            <button className="activity-button activity-submit" type="submit" data-comment-submit>
              Send message <span aria-hidden="true">→</span>
            </button>
            <p className="comment-form-status" data-comment-status role="status" aria-live="polite">
              Messages are sent privately. Please don’t include passwords or sensitive information.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
