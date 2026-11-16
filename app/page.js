import Link from "next/link";
import Image from "next/image";
import SocialLinks from "../components/SocialLinks";

const sections = [
  { number: "01", label: "PROJECTS", title: "Selected work", description: "Explore practical, academic, and creative work as the portfolio grows.", href: "/projects/", action: "Explore projects" },
  { number: "02", label: "SKILLS", title: "Tools and skills", description: "A concise overview of technical, digital, and creative skills.", href: "/skills/", action: "View skills" },
  { number: "03", label: "ABOUT", title: "A little about me", description: "Read a short introduction and learn about my interests and learning journey.", href: "/about/", action: "Read more" }
];

export default function HomePage() {
  return (
    <div className="home-wrap">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">— PERSONAL PORTFOLIO</p>
          <h1 className="hero-title-one-line">Hello, I’m Rafi</h1>
          <p className="hero-description">A Computer Science & Engineering student exploring technology, digital creativity, and practical problem-solving.</p>
          <div className="hero-actions">
            <Link className="button button-yellow" href="/projects/">View Projects</Link>
            <Link className="button button-outline" href="/about/">About Me</Link>
          </div>
        </div>
        <div className="hero-visual" aria-label="Portfolio introduction">
          <div className="portrait-frame">
            <Image className="hero-profile-photo" src="/cv-profile-photo.jpg" alt="Rafi Ahammed Ullas" width={520} height={650} priority quality={78} sizes="(max-width: 700px) 58vw, 260px" />
          </div>
          <p className="portrait-caption">TECHNOLOGY · DIGITAL SKILLS · CREATIVE WORK</p>
        </div>
      </section>
      <div className="section-divider" />
      <section className="overview">
        <div className="section-heading">
          <p className="eyebrow">EXPLORE</p>
          <h2>What you’ll find here</h2>
          <p>Projects, skills, and a short introduction.</p>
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
      <section className="home-social-section" aria-labelledby="portfolio-qr-heading">
        <div className="section-heading">
          <p className="eyebrow">SCAN TO VISIT</p>
          <h2 id="portfolio-qr-heading">Portfolio QR code</h2>
          <p>Scan this code to open the portfolio website.</p>
        </div>
        <div style={{ display: "flex", justifyContent: "center", padding: "1rem" }}>
          <a href="/portfolio-qr.svg" target="_blank" rel="noopener noreferrer" aria-label="Open portfolio QR code">
            <Image src="/portfolio-qr.svg" alt="QR code linking to the portfolio website" width={240} height={240} />
          </a>
        </div>
      </section>
    </div>
  );
}
