import Link from "next/link";
import Image from "next/image";
import SocialLinks from "../components/SocialLinks";
import IdentityGallery from "../components/IdentityGallery";
import HoverDetails from "../components/HoverDetails";
import WhatsAppIcon from "../components/WhatsAppIcon";

export const metadata = {
  title: "Rafi Ahammed Ullas | Portfolio",
  description: "Meet Rafi Ahammed Ullas, a Computer Operator and Computer Science and Engineering student in Rajshahi, Bangladesh."
};

const assetPrefix = process.env.GITHUB_PAGES === "true" ? (process.env.PAGES_BASE_PATH || "/rafi-portfolio") : "";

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
  "Python & C (Beginner)",
  "AI-assisted workflows"
];

const projects = [
  {
    type: "Creative work",
    title: "Graphic Design",
    href: "https://www.behance.net/rafi66",
    linkLabel: "View work on Behance",
    description: "Worked on graphic design using Adobe Photoshop and Illustrator and achieved good results."
  },
  {
    type: "Training project · 2026",
    title: "AI Coding in Google Colab",
    href: "https://github.com/engrrafi866-cyber/Project",
    linkLabel: "View project on GitHub",
    description: "Worked on AI coding in Google Colab during a three-month attachment at BDSET, Hi-Tech Park, Rajshahi, and achieved good results."
  },
  {
    type: "Personal project",
    title: "Portfolio website",
    description: "Built a responsive personal site to present my education, practical skills, projects, and professional profile."
  }
];


function CategoryIcon({ icon }) {
  const common = { viewBox: "0 0 24 24", width: 24, height: 24, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: "false" };
  if (icon === "about") return <svg {...common}><circle cx="12" cy="8" r="3" /><path d="M5 20a7 7 0 0 1 14 0" /></svg>;
  if (icon === "education") return <svg {...common}><path d="m3 9 9-5 9 5-9 5-9-5Z" /><path d="M7 12v5c3 2 7 2 10 0v-5M21 10v5" /></svg>;
  if (icon === "skills") return <svg {...common}><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 20h8M12 17v3M7 9h3M14 9h3M7 13h10" /></svg>;
  if (icon === "cv") return <svg {...common}><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v5h5M10 13h5M10 17h5" /></svg>;
  if (icon === "projects") return <svg {...common}><rect x="3" y="3" width="7" height="7" rx="1.2" /><rect x="14" y="3" width="7" height="7" rx="1.2" /><rect x="3" y="14" width="7" height="7" rx="1.2" /><rect x="14" y="14" width="7" height="7" rx="1.2" /></svg>;
  return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
}

function Category({ icon, label, title, teaser, children, className = "" }) {
  return (
    <HoverDetails className={"category-card " + className} name="home-category">
      <summary>
        <span className="category-icon" aria-hidden="true"><CategoryIcon icon={icon} /></span>
        <span className="category-title">{label}</span>
        <span className="category-teaser">{teaser}</span>
      </summary>
      <div className="category-content">
        <h3 className="category-detail-title">{title}</h3>
        <p className="category-detail-intro">{teaser}</p>
        {children}
      </div>
    </HoverDetails>
  );
}

export default function HomePage() {
  return (
    <div className="home-wrap">


      <IdentityGallery>
      <section className="identity-hero" aria-labelledby="identity-title">
        <div className="identity-card">
          <figure className="identity-photo">
            <Image
              src={`${assetPrefix}/cv-profile-photo.jpg`}
              alt="Rafi Ahammed Ullas"
              width={520}
              height={650}
              priority
              quality={88}
            />
          </figure>
          <div className="identity-content">
            <h1 id="identity-title">Rafi Ahammed Ullas</h1>
            <div className="identity-details" aria-label="Profile information">
              <p><span className="identity-detail-icon" aria-hidden="true"><CategoryIcon icon="about" /></span><span>Computer Operator</span></p>
              <p><span className="identity-detail-icon" aria-hidden="true"><CategoryIcon icon="education" /></span><span>CSE Student · Department of CSE</span></p>
              <p><span className="identity-detail-icon" aria-hidden="true"><CategoryIcon icon="skills" /></span><span>North Bengal International University (NBIU)</span></p>
            </div>
            <SocialLinks className="identity-socials" />
            <div className="identity-actions">
              <Link className="button button-primary" href="/cv-resume/">View my CV</Link>
              <a className="button button-secondary" href="mailto:engrrafi866@gmail.com">Email me</a>
            </div>
          </div>
        </div>
      </section>
      </IdentityGallery>

      <section className="section-block portfolio-explorer" aria-label="Portfolio categories">
        <div className="reference-section-heading">
          <p className="section-number">01.</p>
          <h2>Portfolio</h2>
        </div>
        <div className="category-grid category-grid-primary">
          <Category className="category-about" icon="about" label="About" title="The person behind the portfolio" teaser="Background, interests, and working style">
            <p className="category-paragraph">I’m Rafi Ahammed Ullas, a Computer Operator and CSE student interested in technology, creative skills, continuous learning, and discovering new places.</p>
            <p className="category-paragraph">Detail-oriented Computer Operator with a Diploma in Computer Technology, currently pursuing a B.Sc. in Computer Science and Engineering. My work and studies bring together practical computer operations, office tools, technical support, and digital design.</p>
            <ul className="category-highlights" aria-label="Profile highlights">
              <li>Studying at NBIU</li>
              <li>Bangla and English typing</li>
              <li>Open to Computer Operator opportunities</li>
            </ul>
            <Link className="text-link" href="/about/">Read more about me</Link>
          </Category>

          <Category icon="education" label="Education" title="From computer technology to CSE" teaser="Three milestones in my learning journey">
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

          <Category icon="skills" label="Skills" title="Tools and abilities I use" teaser="Computer, office, typing, support, and design">
            <div className="skills-band">
              {skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}
            </div>
            <p className="category-action"><Link className="text-link" href="/skills/">See all skills</Link></p>
          </Category>

          <Category icon="projects" label="Projects" title="Selected work and projects" teaser="Graphic design, Colab AI, and my portfolio">
            <div className="project-grid portfolio-project-grid category-project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <p className="project-meta">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.href ? <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">{project.linkLabel}</a> : null}
                </article>
              ))}
            </div>
            <Link className="button button-secondary" href="/projects/">View all projects</Link>
          </Category>

          <Category icon="cv" label="CV / Resume" title="A concise professional overview" teaser="Education, experience, skills, and references">
            <p className="category-paragraph">Open the full CV for professional experience, education, references, and a print-ready copy.</p>
            <div className="category-actions">
              <Link className="button button-primary" href="/cv-resume/">View my CV</Link>
              <a className="button button-secondary" href={`${assetPrefix}/rafi-ahammed-ullas-cv.pdf`} download="Rafi-Ahammed-Ullas-CV.pdf">Download CV PDF</a>
            </div>
          </Category>

          <Category icon="contact" label="Contact" title="Start a conversation" teaser="WhatsApp, email, and professional contact options">
            <p className="category-paragraph">For work opportunities, creative projects, or a friendly connection, reach out from Rajshahi, Bangladesh.</p>
            <div className="category-actions">
              <a className="button button-primary" href="https://wa.me/8801708341448" target="_blank" rel="noopener noreferrer"><WhatsAppIcon /><span>WhatsApp · 01708341448</span></a>
              <a className="button button-secondary" href="mailto:engrrafi866@gmail.com">Email me</a>
              <Link className="button button-secondary" href="/contact/">Contact details</Link>
            </div>
          </Category>
        </div>
      </section>
    </div>
  );
}
