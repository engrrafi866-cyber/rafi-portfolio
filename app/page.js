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

function Category({ label, title, teaser, children }) {
  return (
    <details className="category-card" name="home-category">
      <summary>
        <span className="category-kicker">{label}</span>
        <span className="category-title">{title}</span>
        <span className="category-teaser">{teaser}</span>
      </summary>
      <div className="category-content">{children}</div>
    </details>
  );
}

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

      <section className="section-block portfolio-explorer" aria-labelledby="explore-title">
        <div className="section-heading">
          <div className="section-heading-copy">
            <p className="eyebrow">Explore by category</p>
            <h2 id="explore-title">A little at a time, in the order you choose.</h2>
            <p>Open one topic to see its details. The other categories stay tucked away until you choose them.</p>
          </div>
        </div>

        <div className="category-grid">
          <Category label="About" title="The person behind the portfolio" teaser="Background, interests, and working style">
            <p className="category-paragraph">I’m Rafi Ahammed Ullas, a Computer Operator and CSE student interested in technology, creative skills, continuous learning, and discovering new places.</p>
            <Link className="text-link" href="/about/">Read more about me</Link>
          </Category>

          <Category label="Education" title="From computer technology to CSE" teaser="Three milestones in my learning journey">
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
          </Category>

          <Category label="Skills" title="Tools and abilities I use" teaser="Computer, office, typing, support, and design">
            <div className="skills-band">
              {skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}
            </div>
            <p className="category-action"><Link className="text-link" href="/skills/">See all skills</Link></p>
          </Category>

          <Category label="Projects" title="Work from learning and practice" teaser="A small selection of personal and training projects">
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <p className="project-meta">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </article>
              ))}
            </div>
            <p className="category-action"><Link className="text-link" href="/projects/">Explore project details</Link></p>
          </Category>

          <Category label="CV / Resume" title="A concise professional overview" teaser="Education, experience, skills, and references">
            <p className="category-paragraph">Open the full CV for professional experience, education, references, and a print-ready copy.</p>
            <Link className="button button-primary" href="/cv-resume/">View my CV</Link>
          </Category>

          <Category label="Contact" title="Start a conversation" teaser="Email and professional contact options">
            <p className="category-paragraph">For work opportunities, creative projects, or a friendly connection, reach out from Rajshahi, Bangladesh.</p>
            <div className="category-actions">
              <a className="button button-primary" href="mailto:engrrafi866@gmail.com">Email me</a>
              <Link className="button button-secondary" href="/contact/">Contact details</Link>
            </div>
          </Category>
        </div>
      </section>
    </div>
  );
}
