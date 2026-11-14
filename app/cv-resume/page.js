export const metadata = { title: "CV / Resume" };

const education = [
  {
    institution: "North Bengal International University",
    qualification: "Computer Science and Engineering (CSE)",
    detail: "Batch 28 · Current studies"
  },
  {
    institution: "Rajshahi Polytechnic Institute, Rajshahi",
    qualification: "Diploma Certificate · Computer Technology",
    detail: "2023 · CGPA: 3.32 / 4.00",
    board: "Technical Education Board, Dhaka"
  },
  {
    institution: "Joteraghob Bilateral High School, Rajshahi",
    qualification: "Secondary School Certificate (SSC) · Computer",
    detail: "2018 · GPA: 4.93 / 5.00",
    board: "Technical Education Board, Dhaka"
  }
];

const skills = [
  "Graphic Design",
  "Microsoft Office",
  "Office Management",
  "Computer Operation"
];

export default function CvResumePage() {
  return (
    <div className="cv-page content-wrap">
      <header className="cv-page-intro">
        <p className="eyebrow">PROFESSIONAL PROFILE</p>
        <h1>Curriculum Vitae</h1>
        <p>Academic background, core skills, and career objective.</p>
      </header>

      <article className="cv-sheet">
        <header className="cv-header">
          <div className="cv-name-block">
            <p className="cv-kicker">CURRICULUM VITAE</p>
            <h2>Rafi Ahammed Ullas</h2>
            <p className="cv-role">Computer Science &amp; Engineering Student</p>
          </div>
          <address className="cv-contact">
            <a href="mailto:engrrafi866@gmail.com">engrrafi866@gmail.com</a>
            <a
              href="https://www.linkedin.com/in/rafi-ahammed-ullas-ab794a434/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn Profile
            </a>
          </address>
        </header>

        <section className="cv-summary cv-section">
          <h3>Professional Summary</h3>
          <p>
            Computer Science and Engineering student with a Diploma Certificate
            in Computer Technology and skills in graphic design, office
            applications, office management, and computer operation. Interested
            in continuous learning and developing practical technical and
            creative skills.
          </p>
        </section>

        <div className="cv-columns">
          <div className="cv-main-column">
            <section className="cv-section">
              <h3>Education</h3>
              <ol className="cv-education">
                {education.map((item) => (
                  <li key={item.institution}>
                    <h4>{item.institution}</h4>
                    <p className="cv-qualification">{item.qualification}</p>
                    <p className="cv-detail">{item.detail}</p>
                    {item.board ? <p className="cv-detail">{item.board}</p> : null}
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside className="cv-side-column">
            <section className="cv-section">
              <h3>Core Skills</h3>
              <ul className="cv-skills">
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </section>

            <section className="cv-section cv-objective">
              <h3>Career Objective</h3>
              <p>
                To build a career in an organization that values communication,
                supports professional development, and creates opportunities
                for learning, growth, and meaningful contribution.
              </p>
            </section>
          </aside>
        </div>
      </article>
    </div>
  );
}
