import Link from "next/link";
import Image from "next/image";

const sections = [
  { number: "01", label: "ABOUT", title: "About Me", description: "My background, interests, education journey, and personal approach.", href: "/about/", action: "Explore About" },
  { number: "02", label: "SKILLS", title: "Skills", description: "Creative, technical, computer, and office administration skills.", href: "/skills/", action: "Explore Skills" },
  { number: "03", label: "PROJECTS", title: "Projects", description: "Academic, personal, and creative work with details as projects grow.", href: "/projects/", action: "Explore Projects" },
  { number: "04", label: "GALLERY", title: "Gallery", description: "Travel photographs, places, and personal memories.", href: "/gallery/", action: "View Gallery" },
  { number: "05", label: "CV / RESUME", title: "CV & Resume", description: "Academic background, qualifications, and professional profile.", href: "/cv-resume/", action: "View CV" },
  { number: "06", label: "CONTACT", title: "Contact", description: "Public professional and social profiles.", href: "/contact/", action: "Get in Touch" },
  { number: "07", label: "SCHOOL SYSTEM", title: "School Management System", description: "A planned platform for students, teachers, attendance, fees, exams, and administration.", href: "/school-management/", action: "View Plan" }
];

export default function HomePage() {
  return (
    <div className="home-wrap">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">— OFFICIAL PORTFOLIO & DIGITAL PROJECTS</p>
          <h1 className="hero-title-one-line">Rafi Ahammed Ullas</h1>
          <p className="hero-description">Computer Science & Engineering student exploring technology, digital creativity, and practical problem-solving.</p>
          <div className="hero-actions">
            <Link className="button button-yellow" href="#site-sections">Explore Website</Link>
            <Link className="button button-outline" href="/contact/">Contact</Link>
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
      <section className="overview" id="site-sections">
        <div className="section-heading">
          <p className="eyebrow">RAFI AHAMMED ULLAS</p>
          <h2>Website Menu</h2>
          <p>আমার ওয়েবসাইটের সব প্রধান বিভাগ এক জায়গায় সাজানো হয়েছে। উপরের নামযুক্ত মেনু থেকেও যেকোনো পেজে যেতে পারবেন।</p>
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
