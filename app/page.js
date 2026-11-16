import Link from "next/link";
import SocialLinks from "../components/SocialLinks";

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
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">— WELCOME TO MY WEBSITE</p>
          <h1 className="hero-title-one-line">Hello, I’m Rafi Ahammed Ullas</h1>
          <p className="hero-description">
            CSE student with a Computer Technology background, interested in design, digital skills, and new journeys.
          </p>
          <div className="hero-actions">
            <Link className="button button-yellow" href="/about/">About Me</Link>
            <Link className="button button-outline" href="/contact/">Contact</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-frame">
            <img
              className="hero-profile-photo"
              src="/cv-profile-photo.jpg?v=20261116"
              alt="Portrait of Rafi Ahammed Ullas"
              width="240"
              height="320"
              fetchPriority="high"
              decoding="async"
            />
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

      <section className="home-social-section" aria-labelledby="home-social-heading">
        <div className="section-heading">
          <p className="eyebrow">STAY CONNECTED</p>
          <h2 id="home-social-heading">Find me online</h2>
          <p>Follow my public profiles or contact me through the links below.</p>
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
          <h2 id="activity-heading">Support my portfolio</h2>
          <p>If you find this portfolio useful, leave a like or share the website.</p>
        </div>

        <div className="activity-stats" aria-label="Portfolio activity statistics">
          <div><span>Visitors</span><strong data-stat-value="visitors">—</strong></div>
          <div><span>Likes</span><strong data-stat-value="likes">—</strong></div>
          <div><span>Shares</span><strong data-stat-value="shares">—</strong></div>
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
      </section>
    </div>
  );
}
