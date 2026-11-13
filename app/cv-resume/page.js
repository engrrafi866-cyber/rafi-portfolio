import PageLayout from "../../components/PageLayout";

export const metadata = { title: "CV / Resume" };

export default function CvResumePage() {
  return (
    <PageLayout
      eyebrow="ACADEMIC PROFILE"
      title="CV / Resume"
      intro="Rafi Ahammed Ullas · Computer Science &amp; Engineering"
    >
      <section className="prose-section">
        <h2>Career objective</h2>
        <p>To build a career in an organization that values communication, supports professional development, and creates opportunities for learning, growth, and contribution.</p>
      </section>

      <section className="prose-section">
        <h2>Education</h2>
        <div className="education-list">
          <article className="education-item">
            <h3>North Bengal International University</h3>
            <p>Computer Science and Engineering (CSE) · Batch 28</p>
          </article>
          <article className="education-item">
            <h3>Rajshahi Polytechnic Institute, Rajshahi</h3>
            <p>Diploma Certificate · Computer · 2023</p>
            <p>CGPA: 3.32 out of 4.00</p>
            <p>Board: Technical Education Board, Dhaka</p>
          </article>
          <article className="education-item">
            <h3>Joteraghob Bilateral High School, Rajshahi</h3>
            <p>Secondary School Certificate (SSC) · Computer · 2018</p>
            <p>GPA: 4.93 out of 5.00</p>
            <p>Board: Technical Education Board, Dhaka</p>
          </article>
        </div>
      </section>

      <section className="prose-section">
        <h2>Skills</h2>
        <ul className="value-list">
          <li>Graphic Design</li>
          <li>Microsoft Office</li>
          <li>Office Management</li>
          <li>Computer Operator</li>
        </ul>
      </section>

      <section className="prose-section">
        <h2>Experience and projects</h2>
        <p>Work experience and project details were not included in the CV provided. This section can be updated with verified employment, internships, academic projects, volunteer activities, or personal projects.</p>
      </section>

      <section className="prose-section">
        <h2>Additional information</h2>
        <p>Further details such as courses, certifications, and project examples can be added when available.</p>
      </section>

      <p className="privacy-note">For privacy, this online version leaves out personal identity details, private contact information, and third-party reference contacts from the original document.</p>
    </PageLayout>
  );
}
