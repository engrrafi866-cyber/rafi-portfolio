const siteUrl = "https://rafi-portfolio-blush.vercel.app";
const profileImage =
  "https://rafi984.wordpress.com/wp-content/uploads/2026/11/rafi-profile-photo.jpg?w=1024";

export const metadata = {
  title: "CV / Resume",
  description:
    "View the CV of Rafi Ahammed Ullas: Computer Science and Engineering student, Computer Technology diploma background, education, and core skills.",
  alternates: {
    canonical: "/cv-resume/"
  },
  robots: {
    index: false,
    follow: false
  },
  openGraph: {
    type: "profile",
    url: "/cv-resume/",
    siteName: "Rafi Ahammed Ullas | Portfolio",
    title: "Rafi Ahammed Ullas - CV / Resume",
    description:
      "Academic background, core skills, and career objective of Rafi Ahammed Ullas.",
    images: [
      {
        url: profileImage,
        width: 1024,
        height: 1024,
        alt: "Portrait of Rafi Ahammed Ullas"
      }
    ]
  },
  twitter: {
    card: "summary",
    title: "Rafi Ahammed Ullas - CV / Resume",
    description:
      "Academic background, core skills, and career objective of Rafi Ahammed Ullas."
  }
};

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

const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rafi Ahammed Ullas",
  url: `${siteUrl}/cv-resume/`,
  image: profileImage,
  email: "mailto:engrrafi866@gmail.com",
  jobTitle: "Computer Science and Engineering Student",
  description:
    "Computer Science and Engineering student with a Computer Technology diploma background and skills in graphic design, Microsoft Office, office management, and computer operation.",
  sameAs: [
    "https://www.linkedin.com/in/rafi-ahammed-ullas-ab794a434/"
  ],
  knowsAbout: skills,
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "Rajshahi Polytechnic Institute"
    },
    {
      "@type": "EducationalOrganization",
      name: "Joteraghob Bilateral High School"
    }
  ],
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "North Bengal International University"
  }
};

export default function CvResumePage() {
  return (
    <div className="cv-page content-wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />

      <header className="cv-page-intro">
        <p className="eyebrow">PROFESSIONAL PROFILE</p>
        <h1>Curriculum Vitae</h1>
        <p>Academic background, core skills, and career objective.</p>
      </header>

      <div className="cv-actions">
        <a
          className="cv-download-link"
          href="/rafi-ahammed-ullas-cv.txt"
          download
        >
          Download ATS-friendly CV (.txt)
        </a>
        <p className="cv-actions-note">
          You can also print this page and choose “Save as PDF”.
        </p>
      </div>

      <article className="cv-sheet">
        <header className="cv-header">
          <div className="cv-photo-wrap">
            <img
              className="cv-photo"
              src={profileImage}
              alt="Rafi Ahammed Ullas"
            />
          </div>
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

        <section className="cv-objective-top cv-section">
          <h3>Career Objective</h3>
          <p>
            To build a career in an organization that values communication,
            supports professional development, and creates opportunities
            for learning, growth, and meaningful contribution.
          </p>
        </section>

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

          </aside>
        </div>
      </article>
    </div>
  );
}
