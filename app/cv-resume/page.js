import "./cv-resume.css";
import { SocialIcon } from "../../components/SocialLinks";
import cvTables from "./cv-tables.json";
import PrintCvButton from "../../components/PrintCvButton";

export const metadata = {
  title: "CV / Resume",
  description: "Curriculum Vitae of Rafi Ahammed Ullas."
};

const assetPrefix = process.env.GITHUB_PAGES === "true" ? (process.env.PAGES_BASE_PATH || "/rafi-portfolio") : "";

function CvIcon({ name }) {
  const common = { viewBox: "0 0 24 24", width: 19, height: 19, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: "false" };
  if (name === "phone") return <svg {...common}><path d="M21 16.5v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.7 2 2 0 0 1 5 3.5h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L9 11.1a16 16 0 0 0 4 4l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.6 2.6.7a2 2 0 0 1 2.1 2.4Z" /></svg>;
  if (name === "email") return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
  if (name === "website") return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></svg>;
  return <SocialIcon name={name} branded />;
}

function CvTable({ id, title, columns, rows }) {
  return (
    <section className="cv-card" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <table className="cv-table" aria-labelledby={id}>
        <colgroup><col className="cv-table-label" /><col /></colgroup>
        <thead><tr>{columns.map((label) => <th key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>
          {rows.map(({ title, meta, description }) => (
            <tr key={title}>
              <th scope="row">{title}</th>
              <td>
                {meta && <span className="cv-table-meta">{meta}</span>}
                {description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default function CvResumePage() {
  return (
    <div className="content-wrap cv-resume-page">
      <div className="cv-actions">
        <PrintCvButton />
        <a className="button button-secondary cv-pdf-download" href={`${assetPrefix}/rafi-ahammed-ullas-cv.pdf`} download="Rafi-Ahammed-Ullas-CV.pdf">Download CV as PDF</a>
        <div className="cv-ats-options">
          <a className="button button-primary cv-ats-download" href={`${assetPrefix}/rafi-ahammed-ullas-ats-cv.pdf`} download="Rafi-Ahammed-Ullas-ATS-CV.pdf">ATS CV with photo</a>
          <a className="cv-ats-fallback" href={`${assetPrefix}/rafi-ahammed-ullas-ats-cv-no-photo.pdf`} download="Rafi-Ahammed-Ullas-ATS-CV-No-Photo.pdf" aria-label="Download ATS CV without photo">Without photo</a>
        </div>
      </div>
      <article className="cv-resume-document">
        <header className="cv-resume-header">
          <div className="cv-header-layout">
            <div className="cv-header-copy">
              <h1>Rafi Ahammed Ullas</h1>
              <p>Rajshahi, Bangladesh</p>
              <div className="cv-contact-details" aria-label="Contact information">
                <a className="cv-contact-item" href="tel:+8801708341448"><CvIcon name="phone" /><span>+8801708341448</span></a>
                <a className="cv-contact-item" href="mailto:engrrafi866@gmail.com"><CvIcon name="email" /><span>engrrafi866@gmail.com</span></a>
              </div>
              <nav className="cv-social-links" aria-label="Profile links">
                <a className="cv-social-item" href="https://www.linkedin.com/in/rafi-ahammed-ullas-ab794a434/" target="_blank" rel="noopener noreferrer"><CvIcon name="linkedin" /><span>LinkedIn</span></a>
                <a className="cv-social-item" href="https://www.behance.net/rafi66" target="_blank" rel="noopener noreferrer"><CvIcon name="behance" /><span>Behance</span></a>
                <a className="cv-social-item" href={`${assetPrefix}/`} aria-label="Portfolio website"><CvIcon name="website" /><span>Portfolio</span></a>
                <a className="cv-social-item" href="https://www.facebook.com/rafiahammed66" target="_blank" rel="noopener noreferrer"><CvIcon name="facebook" /><span>Facebook</span></a>
                <a className="cv-social-item" href="https://www.youtube.com/@rs-866" target="_blank" rel="noopener noreferrer"><CvIcon name="youtube" /><span>YouTube</span></a>
              </nav>
            </div>
            <img className="cv-profile-photo" src={`${assetPrefix}/cv-profile-photo.jpg`} alt="Rafi Ahammed Ullas — profile photograph" />
          </div>
        </header>

        <section className="cv-card">
          <h2>Career Summary</h2>
          <p>Computer Operator with a Four-Year Diploma in Engineering in Computer Technology (CGPA 3.32/4.00), currently pursuing a B.Sc. in Computer Science and Engineering (CSE). Skilled in computer operation, office management, MS Word, MS Excel, MS PowerPoint, English and Bangla typing at 30 WPM, Adobe Photoshop, Adobe Illustrator, Python (Beginner), C Language (Beginner), Google Colab (AI Coding), and IT Support. Seeking a Computer Operator or IT Support position where I can contribute accurate documentation, efficient office operations, and reliable technical support.</p>
        </section>

        <CvTable id="cv-education" title="Education" columns={["Qualification", "Institution & results"]} rows={cvTables.education} />

        <CvTable id="cv-skills" title="Core Skills" columns={["Category", "Skills"]} rows={cvTables.skills} />

        <CvTable id="cv-training" title="Industrial Attachment & Training" columns={["Training", "Details"]} rows={cvTables.training} />

        <div className="cv-more">
          <div className="cv-more-main">
            <section className="cv-card" aria-labelledby="cv-projects">
              <h2 id="cv-projects">Projects</h2>
              <div className="cv-entry">
                <h3>Graphic Design</h3>
                <p>Selected graphic design work is available in my Behance portfolio: <a href="https://www.behance.net/rafi66" target="_blank" rel="noopener noreferrer">View work on Behance</a>.</p>
              </div>
              <div className="cv-entry">
                <h3>AI Coding in Google Colab</h3>
                <p>Worked on AI coding in Google Colab during a three-month attachment at BDSET, Hi-Tech Park, Rajshahi, and achieved good results. <a href="https://github.com/engrrafi866-cyber/Project" target="_blank" rel="noopener noreferrer">View project on GitHub</a>.</p>
              </div>
              <div className="cv-entry">
                <h3>Personal Portfolio Website</h3>
                <p>Developed and deployed a responsive personal website showcasing skills, academic background, and projects.</p>
              </div>
            </section>

            <section className="cv-card" aria-labelledby="cv-volunteering">
              <h2 id="cv-volunteering">Club Activities &amp; Volunteering</h2>
              <div className="cv-entry">
                <h3>Volunteer — 20th Apex Astro-Olympiad 2025</h3>
                <p className="cv-meta">Member, <a href="https://www.facebook.com/computersocietynbiu" target="_blank" rel="noopener noreferrer">Computer Society - NBIU</a></p>
                <p>Department of Computer Science and Engineering (CSE), North Bengal International University.</p>
                <p>Volunteered through the club at the event hosted by the Bangladesh Astronomical Association.</p>
                <p><a href={`${assetPrefix}/certificates/apex-astro-olympiad-2025.webp`} target="_blank" rel="noopener noreferrer">View Certificate of Excellence in Volunteering</a></p>
              </div>
            </section>
          </div>

          <section className="cv-card" aria-labelledby="cv-references">
            <h2 id="cv-references">References</h2>
            <div className="cv-entry">
              <h3>Abdur Rashid</h3>
              <p className="cv-meta">Ex-Chief Instructor, Rajshahi Polytechnic Institute</p>
              <p className="cv-entry-action">Phone: <a href="tel:+8801552498515">+8801552498515</a></p>
            </div>
            <div className="cv-entry">
              <h3>Fazlul Huq</h3>
              <p className="cv-meta">Instructor, Rajshahi Polytechnic Institute</p>
              <p className="cv-entry-action">Phone: <a href="tel:+8801913540578">+8801913540578</a></p>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
