import "./cv-resume.css";
import PrintCvButton from "../../components/PrintCvButton";
import SocialLinks from "../../components/SocialLinks";

export const metadata = {
  title: "CV / Resume — Rafi Ahammed Ullas",
  description: "Curriculum Vitae of Rafi Ahammed Ullas."
};

const skillGroups = [
  { title: "Office & Computer Operations", items: "Computer Operation, Office Management, MS Word, MS Excel, MS PowerPoint" },
  { title: "Typing & Language Proficiency", items: "English Typing (30 WPM), Bangla Typing (30 WPM), Bangla & English" },
  { title: "Graphic Design & Technical Skills", items: "Adobe Photoshop, Adobe Illustrator, IT Support, C Language, AI-Assisted Web Development" }
];

export default function CvResumePage() {
  return (
    <main className="content-wrap cv-resume-page">
      <div className="cv-actions"><PrintCvButton /></div>
      <article className="cv-resume-document">
        <header className="cv-resume-header">
          <div className="cv-header-layout">
            <div className="cv-header-copy">
              <h1>Rafi Ahammed Ullas</h1>
              <p>Rajshahi, Bangladesh</p>
              <div className="cv-header-link-icons" aria-label="Contact and profile links">
                <a className="cv-header-icon-link" href="tel:+8801708341448" aria-label="Call" title="Call"><span aria-hidden="true">☎</span></a>
                <a className="cv-header-icon-link" href="/" aria-label="Portfolio website" title="Portfolio website"><span aria-hidden="true">⌂</span></a>
                <SocialLinks className="cv-social-links" />
              </div>
            </div>
            <img className="cv-profile-photo" src="/cv-profile-photo.jpg" alt="Rafi Ahammed Ullas — profile photograph" />
          </div>
        </header>

        <section className="cv-card">
          <h2>Professional Summary</h2>
          <p>Detail-oriented Computer Operator holding a Diploma in Computer Technology and pursuing a B.Sc. in Computer Science and Engineering (CSE). Skilled in bilingual typing (30 WPM in English and Bangla), MS Office (Word, Excel, PowerPoint), Adobe Photoshop, Illustrator, IT support, and AI-assisted workflows. Seeking a Computer Operator role to ensure accurate documentation and efficient daily operations.</p>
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
            <p>Worked on industry-oriented AI language workflows in Google Colab.</p>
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
            <h3>AI Language in Colab</h3>
            <p>Built and tested an AI language project in Google Colab to process and evaluate language-based workflows.</p>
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

        <section className="cv-card">
          <h2>References</h2>
          <div className="cv-reference-grid">
            <div>
              <h3>Abdur Rashid</h3>
              <p>Chief Instructor, Rajshahi Mohila Polytechnic Institute</p>
              <p className="cv-reference-phone"><a className="cv-reference-icon-link" href="tel:+8801552498515" aria-label="Call Abdur Rashid" title="Call"><span aria-hidden="true">☎</span></a></p>
            </div>
            <div>
              <h3>Fazlul Huq</h3>
              <p>Instructor, Rajshahi Polytechnic Institute</p>
              <p className="cv-reference-phone"><a className="cv-reference-icon-link" href="tel:+8801913540578" aria-label="Call Fazlul Huq" title="Call"><span aria-hidden="true">☎</span></a></p>
            </div>
          </div>
        </section>
        <footer className="cv-document-footer">Rafi Ahammed Ullas · Curriculum Vitae · 2026</footer>
      </article>
    </main>
  );
}
