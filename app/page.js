import Link from "next/link";
import SocialLinks from "../components/SocialLinks";
import EngagementDashboard from "../components/EngagementDashboard";

const sections = [
  { number: "01", label: "ABOUT", title: "Who I am", description: "A curious learner interested in technology, creative work, and discovering new experiences.", href: "/about/", action: "Read about me" },
  { number: "02", label: "EDUCATION", title: "My studies", description: "Computer Technology diploma background and current Computer Science & Engineering studies.", href: "/about/", action: "View education" },
  { number: "03", label: "SKILLS", title: "What I do", description: "Graphic Design, Microsoft Office, Office Management, and Computer Operation.", href: "/skills/", action: "See my skills" },
  { number: "04", label: "PROJECTS", title: "My work", description: "A growing portfolio where I’ll share real academic, personal, and creative projects.", href: "/projects/", action: "Explore projects" },
  { number: "05", label: "GALLERY", title: "Places & memories", description: "A collection of photographs and moments from places I have visited.", href: "/gallery/", action: "Visit the gallery" },
  { number: "06", label: "CV / RESUME", title: "My profile", description: "A quick overview of my academic background, skills, and career objective.", href: "/cv-resume/", action: "View CV summary" },
  { number: "07", label: "CONTACT", title: "Let’s connect", description: "Visit my contact page for information about getting in touch.", href: "/contact/", action: "Contact me" }
];

export default function HomePage() {
  return (
    <div className="home-wrap">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">— WELCOME TO MY WEBSITE</p>
          <h1>Hello, I’m<br />Rafi Ahammed Ullas</h1>
          <p className="hero-description">
            CSE student with a Computer Technology background, interested in design,
            digital skills, and new journeys.
          </p>
          <div className="hero-actions">
            <Link className="button button-yellow" href="/about/">About Me</Link>
            <Link className="button button-outline" href="/contact/">Contact</Link>
          </div>
          <SocialLinks className="hero-socials" />
        </div>

        <div className="hero-visual">
          <div className="portrait-frame">
            <img
              src="https://rafi984.wordpress.com/wp-content/uploads/2026/11/rafi-profile-photo.jpg?w=1024"
              alt="Portrait of Rafi Ahammed Ullas"
              width="1024"
              height="1024"
            />
          </div>
          <p className="portrait-caption">TECHNOLOGY · CREATIVE SKILLS · JOURNEYS</p>
        </div>
      </section>

      <div className="section-divider" />

      <EngagementDashboard />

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
    </div>
  );
}
