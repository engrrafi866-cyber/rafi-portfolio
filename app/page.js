import Link from "next/link";
import Image from "next/image";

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
          <div className="hero-visual-main">
            <div className="portrait-frame">
              <Image className="hero-profile-photo" src="/cv-profile-photo.jpg" alt="Rafi Ahammed Ullas" width={520} height={650} priority quality={88} sizes="(max-width: 700px) 58vw, 240px" />
            </div>
            <p className="portrait-caption">TECHNOLOGY · DIGITAL SKILLS · CREATIVE WORK</p>
          </div>
        </div>
      </section>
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
    </div>
  );
}
