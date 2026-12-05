import PageLayout from "../../components/PageLayout";
import Link from "next/link";

export const metadata = {
  title: "Skills",
  description: "Computer operation, office, typing, design, Python, C, and AI coding skills of Rafi Ahammed Ullas."
};

export default function SkillsPage() {
  return (
    <PageLayout
      eyebrow="Practical skills"
      title="Skills"
      intro="A clear overview of the practical and creative abilities I use and continue to develop."
    >
      <div className="two-column-grid">
        <section className="info-card">
          <p className="card-label">Computer operations</p>
          <h2>Office &amp; administration</h2>
          <div className="skill-item">
            <h3>Computer Operation</h3>
            <p>Day-to-day computer use, office management, and practical IT support.</p>
          </div>
          <div className="skill-item">
            <h3>Microsoft Office</h3>
            <p>Microsoft Word, Excel, and PowerPoint for everyday documents and office tasks.</p>
          </div>
        </section>

        <section className="info-card">
          <p className="card-label">Creative &amp; technical</p>
          <h2>Digital work</h2>
          <div className="skill-item">
            <h3>Graphic Design</h3>
            <p>Adobe Photoshop and Illustrator, with a focus on visual design and print-ready layout.</p>
          </div>
          <div className="skill-item">
            <h3>Programming &amp; AI tools</h3>
            <p>Python: Beginner. C: Beginner. AI coding in Google Colab and practical IT support.</p>
          </div>
        </section>
      </div>

      <section className="prose-section">
        <h2>Typing &amp; languages</h2>
        <p>English typing: 30 WPM. Bangla typing: 30 WPM. I work in both Bangla and English.</p>
      </section>

      <section className="prose-section">
        <h2>Academic foundation</h2>
        <p>My education includes a Diploma in Computer Technology from Rajshahi Polytechnic Institute and current Computer Science &amp; Engineering studies at North Bengal International University.</p>
      </section>

      <section className="prose-section">
        <h2>Learning next</h2>
        <p>I’ll add specific tools and examples as I gain experience with them, keeping this page grounded in skills I can describe accurately.</p>
      </section>

      <p className="inline-links">
        <Link href="/projects/">See my projects</Link>
        <span>·</span>
        <Link href="/cv-resume/">View my CV / Resume</Link>
      </p>
    </PageLayout>
  );
}
