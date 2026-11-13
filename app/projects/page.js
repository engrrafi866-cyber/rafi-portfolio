import PageLayout from "../../components/PageLayout";
import Link from "next/link";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <PageLayout
      eyebrow="SELECTED WORK"
      title="Projects"
      intro="A growing collection of academic, personal, and creative work."
    >
      <p className="lead-paragraph">I want this page to show real work and what I learn from it. As I complete projects, I’ll add a clear explanation of the goal, my contribution, the tools used, and the outcome.</p>

      <section className="info-card project-guidelines">
        <h2>What each project will include</h2>
        <ul className="value-list">
          <li><strong>Purpose:</strong> the problem, idea, or learning goal.</li>
          <li><strong>My contribution:</strong> the work I personally completed.</li>
          <li><strong>Tools:</strong> software, technologies, and methods used.</li>
          <li><strong>Outcome:</strong> what was created and what I learned.</li>
        </ul>
      </section>

      <section className="prose-section">
        <h2>More to come</h2>
        <p>This portfolio is being built carefully. I’ll add projects when I can describe my role and results accurately, rather than listing sample or unverified work.</p>
      </section>

      <p className="inline-links">
        <Link href="/skills/">Explore my skills →</Link>
        <span>·</span>
        <Link href="/cv-resume/">View my CV / Resume →</Link>
      </p>
    </PageLayout>
  );
}
