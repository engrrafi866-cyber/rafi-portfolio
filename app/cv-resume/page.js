import "./cv-resume.css";
import PrintCvButton from "../../components/PrintCvButton";

export const metadata = {
  title: "CV / Resume",
  description: "Curriculum Vitae of Rafi Ahammed Ullas."
};

const assetPrefix = process.env.GITHUB_PAGES === "true" ? (process.env.PAGES_BASE_PATH || "/rafi-portfolio") : "";

const skillGroups = [
  { title: "Office & Computer Operations", items: "Computer Operation, Office Management, MS Word, MS Excel, MS PowerPoint" },
  { title: "Typing & Language Proficiency", items: "English Typing (30 WPM), Bangla Typing (30 WPM), Bangla & English" },
  { title: "Graphic Design & Programming", items: "Adobe Photoshop, Adobe Illustrator, Python (Beginner), C Language (Beginner), Google Colab (AI Coding), IT Support" }
];


function CvIcon({ name }) {
  const common = { viewBox: "0 0 24 24", width: 19, height: 19, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: "false" };
  if (name === "phone") return <svg {...common}><path d="M21 16.5v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.7 2 2 0 0 1 5 3.5h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L9 11.1a16 16 0 0 0 4 4l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.6 2.6.7a2 2 0 0 1 2.1 2.4Z" /></svg>;
  if (name === "email") return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
  if (name === "linkedin") return <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="currentColor" /><path d="M7 10v7M7 7.2v.1M11 17v-7m0 3a3 3 0 0 1 6 0v4" fill="none" stroke="#10251d" strokeWidth="2" strokeLinecap="round" /></svg>;
  if (name === "website") return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></svg>;
  if (name === "facebook") return <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path fill="currentColor" d="M13.6 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.4v3h2.8v8z" /></svg>;
  if (name === "behance") return <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><text x="1" y="17.5" fill="currentColor" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="800">Bē</text></svg>;
  if (name === "youtube") return <svg viewBox="0 0 24 24" width="22" height="19" aria-hidden="true"><path fill="#e62117" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12s0 3.8.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12s0-3.8-.5-5.8Z" /><path fill="#fff" d="m9.6 15.5 6.2-3.5-6.2-3.5z" /></svg>;
  return null;
}

export default function CvResumePage() {
  return (
    <main className="content-wrap cv-resume-page">
      <div className="cv-actions">
        <PrintCvButton />
        <a className="button button-primary cv-pdf-download" href={`${assetPrefix}/rafi-ahammed-ullas-cv.pdf`} download="Rafi-Ahammed-Ullas-CV.pdf">Download CV as PDF</a>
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
          <h2>Professional Summary</h2>
          <p>Computer Operator with a Four-Year Diploma in Engineering in Computer Technology (CGPA 3.32/4.00), currently pursuing a B.Sc. in Computer Science and Engineering (CSE). Skilled in computer operation, office management, MS Word, MS Excel, MS PowerPoint, English and Bangla typing at 30 WPM, Adobe Photoshop, Adobe Illustrator, Python (Beginner), C Language (Beginner), Google Colab (AI Coding), and IT Support. Seeking a Computer Operator or IT Support position where I can contribute accurate documentation, efficient office operations, and reliable technical support.</p>
        </section>

        <section className="cv-card">
          <h2>Core Skills</h2>
          <div className="cv-skill-grid">
            {skillGroups.map((group) => (
              <div className="cv-entry" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.items}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="cv-card">
          <h2>Industrial Attachment & Training</h2>
          <div className="cv-entry">
            <h3>Industrial Attachment — AI Project (Google Colab)</h3>
            <p className="cv-meta">2026 · 3 Months · BDSET, Hi-Tech Park, Rajshahi</p>
            <p>Worked on AI coding in Google Colab and achieved good results.</p>
          </div>
          <div className="cv-entry">
            <h3>Professional Training — Graphic Design</h3>
            <p className="cv-meta">2024 · 3 Months · RAJIT</p>
            <p>Completed hands-on training in digital graphic design and print-ready document layout.</p>
          </div>
          <div className="cv-entry">
            <h3>Industrial Attachment — Graphic Design</h3>
            <p className="cv-meta">2023 · 3 Months · ARODESK, Hi-Tech Park, Rajshahi</p>
            <p>Completed industry attachment in graphic design and visual production.</p>
          </div>
        </section>

        <section className="cv-card">
          <h2>Projects</h2>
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

        <section className="cv-card">
          <h2>Education</h2>
          <div className="cv-entry">
            <h3>B.Sc. in Computer Science and Engineering (CSE)</h3>
            <p className="cv-meta">2024 – Present · Batch: 28th</p>
            <p>North Bengal International University, Rajshahi.</p>
          </div>
          <div className="cv-entry">
            <h3>Four-Year Diploma in Engineering — Computer Technology</h3>
            <p className="cv-meta">2023 · Session: 2018–19 · CGPA: 3.32 / 4.00</p>
            <p>Rajshahi Polytechnic Institute, Rajshahi (Bangladesh Technical Education Board, Dhaka).</p>
          </div>
          <div className="cv-entry">
            <h3>Secondary School Certificate (S.S.C. Vocational) — Computer & Information Technology</h3>
            <p className="cv-meta">2018 · Session: 2016 · GPA: 4.93 / 5.00</p>
            <p>Jotraghab Bilateral High School, Rajshahi (Bangladesh Technical Education Board, Dhaka).</p>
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

        <section className="cv-card">
          <h2>References</h2>
          <div className="cv-entry">
            <h3>Abdur Rashid</h3>
            <p className="cv-meta">Ex- Chief Instructor, Rajshahi Polytechnic Institute</p>
            <p>Phone: <a href="tel:+8801552498515">+8801552498515</a></p>
          </div>
          <div className="cv-entry">
            <h3>Fazlul Huq</h3>
            <p className="cv-meta">Instructor, Rajshahi Polytechnic Institute</p>
            <p>Phone: <a href="tel:+8801913540578">+8801913540578</a></p>
          </div>
        </section>
        <footer className="cv-document-footer">Rafi Ahammed Ullas · Curriculum Vitae · 2026</footer>
      </article>
    </main>
  );
}
