import PageLayout from "../../components/PageLayout";
import Link from "next/link";

export const metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <PageLayout
      eyebrow="WHAT I CAN DO"
      title="Skills"
      intro="A clear overview of the practical and creative skills listed in my CV."
    >
      <div className="two-column-grid">
        <section className="info-card">
          <h2>Creative &amp; digital</h2>
          <div className="skill-item">
            <h3>Graphic Design</h3>
            <p>Visual design is one of the skills listed in my CV. I’m interested in continuing to develop this area and sharing examples of my work as I build them.</p>
          </div>
          <div className="skill-item">
            <h3>Computer Operation</h3>
            <p>Computer operation and day-to-day computer use are part of my technical background.</p>
          </div>
        </section>

        <section className="info-card">
          <h2>Office &amp; administration</h2>
          <div className="skill-item">
            <h3>Microsoft Office</h3>
            <p>A practical computer skill included in my CV.</p>
          </div>
          <div className="skill-item">
            <h3>Office Management</h3>
            <p>An administrative skill included in my CV.</p>
          </div>
        </section>
      </div>

      <section className="prose-section separated-section">
        <h2>Academic foundation</h2>
        <p>My education includes a Diploma in Computer Technology from Rajshahi Polytechnic Institute and Computer Science &amp; Engineering studies at North Bengal International University.</p>
      </section>

      <section className="prose-section">
        <h2>Learning next</h2>
        <p>I’ll add specific software, tools, programming languages, and examples here as I gain experience with them. This keeps the skills list accurate and based on real practice.</p>
      </section>

      <p className="inline-links">
        <Link href="/projects/">See my projects →</Link>
        <span>·</span>
        <Link href="/cv-resume/">View my CV / Resume →</Link>
      </p>
    </PageLayout>
  );
}
