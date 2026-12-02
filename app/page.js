import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Rafi Ahammed Ullas | Portfolio",
  description: "Meet Rafi Ahammed Ullas, a Computer Operator and Computer Science and Engineering student in Rajshahi, Bangladesh."
};

const education = [
  {
    label: "2024 — Present",
    title: "B.Sc. in Computer Science and Engineering",
    institution: "North Bengal International University, Rajshahi",
    note: "28th batch"
  },
  {
    label: "2018–2023",
    title: "Diploma in Computer Technology",
    institution: "Rajshahi Polytechnic Institute",
    note: "CGPA 3.32 / 4.00"
  },
  {
    label: "2016–2018",
    title: "S.S.C. Vocational · Computer & Information Technology",
    institution: "Jotraghab Bilateral High School, Rajshahi",
    note: "GPA 4.93 / 5.00"
  }
];

const skills = [
  "Computer Operation",
  "MS Word · Excel · PowerPoint",
  "Bangla & English typing · 30 WPM",
  "Adobe Photoshop & Illustrator",
  "IT Support",
  "C Language",
  "AI-assisted workflows"
];

const projects = [
  {
    type: "Training project · 2026",
    title: "AI Language in Google Colab",
    description: "Worked on industry-oriented language workflows during a three-month attachment with BDSET at Hi-Tech Park, Rajshahi."
  },
  {
    type: "Personal project",
    title: "Portfolio website",
    description: "Built a responsive personal site to present my education, practical skills, projects, and professional profile."
  }
];

export default function HomePage() {
  return (
    <div className="home-wrap">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Personal portfolio · Rajshahi, Bangladesh</p>
          <h1 id="hero-title">
            <span className="hero-name-line">Rafi Ahammed</span>
            <span className="hero-name-line">Ullas</span>
          </h1>
          <p className="hero-role">Computer Operator <span>·</span> CSE Student</p>
          <p className="hero-description">
            Detail-oriented Computer Operator with a Diploma in Computer Technology, currently pursuing a B.Sc. in Computer Science and Engineering. My work and studies bring together practical computer operations, office tools, technical support, and digital design.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/cv-resume/">View my CV</Link>
            <a className="button button-secondary" href="mailto:engrrafi866@gmail.com">Email me</a>
          </div>
          <ul className="hero-highlights" aria-label="Profile highlights">
            <li>Studying at NBIU</li>
            <li>Bangla and English typing</li>
            <li>Open to Computer Operator opportunities</li>
          </ul>
        </div>
        <figure className="hero-portrait">
          <div className="hero-portrait-frame">
            <Image
              className="hero-profile-photo"
              src="/cv-profile-photo.jpg"
              alt="Rafi Ahammed Ullas"
              width={520}
              height={650}
              priority
              quality={88}
            />
          </div>
          <figcaption>RAFI AHAMMED ULLAS · RAJSHAHI, BANGLADESH</figcaption>
        </figure>
      </section>

      <section className="section-block" id="education" aria-labelledby="education-title">
        <div className="section-heading">
          <div className="section-heading-copy">
            <p className="eyebrow">Education</p>
            <h2 id="education-title">A steady path through computer technology and CSE.</h2>
            <p>My studies combine a practical computer technology background with my current degree in Computer Science and Engineering.</p>
          </div>
          <Link className="text-link" href="/about/">Read my story</Link>
        </div>
        <div className="education-grid">
          {education.map((item) => (
            <article className="education-card" key={item.title}>
              <p className="card-overline">{item.label}</p>
              <h3>{item.title}</h3>
              <p>{item.institution}</p>
              <span className="card-meta">{item.note}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" id="skills" aria-labelledby="skills-title">
        <div className="section-heading">
          <div className="section-heading-copy">
            <p className="eyebrow">Practical skills</p>
            <h2 id="skills-title">Tools I use and continue to develop.</h2>
            <p>A concise picture of the computer, office, typing, and design skills listed in my CV.</p>
          </div>
          <Link className="text-link" href="/skills/">See all skills</Link>
        </div>
        <div className="skills-band">
          {skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}
        </div>
      </section>

      <section className="section-block" id="projects" aria-labelledby="projects-title">
        <div className="section-heading">
          <div className="section-heading-copy">
            <p className="eyebrow">Selected work</p>
            <h2 id="projects-title">A couple of projects from my learning journey.</h2>
            <p>I share work with context about what I did and what I learned.</p>
          </div>
          <Link className="text-link" href="/projects/">Project details</Link>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <p className="project-meta">{project.type}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-band" id="contact" aria-labelledby="contact-title">
        <div>
          <p className="eyebrow">Get in touch</p>
          <h2 id="contact-title">Let’s connect about work, technology, or creative projects.</h2>
          <p>I’m based in Rajshahi, Bangladesh. Reach out by email or visit my professional profiles.</p>
        </div>
        <Link className="button" href="/contact/">Contact details</Link>
      </section>
    </div>
  );
}
