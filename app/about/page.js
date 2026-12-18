import PageLayout from "../../components/PageLayout";
import Link from "next/link";

export const metadata = {
  title: "About",
  description: "Learn about Rafi Ahammed Ullas, his computer technology background, CSE studies, and interests."
};

export default function AboutPage() {
  return (
    <PageLayout
      eyebrow="About"
      title="A little about me"
      intro="I’m Rafi Ahammed Ullas, a Computer Operator and Computer Science & Engineering student interested in technology, creative skills, continuous learning, and discovering new places."
    >
      <section className="prose-section">
        <h2>My background</h2>
        <p>I completed a Diploma in Computer Technology at Rajshahi Polytechnic Institute and am now pursuing a B.Sc. in Computer Science &amp; Engineering at North Bengal International University. These experiences have shaped my interest in computers and practical digital skills.</p>
      </section>

      <section className="prose-section">
        <h2>What I enjoy</h2>
        <p>I enjoy journeys, discovering new places, and experiences that offer a fresh perspective. I’m also interested in creative digital work and learning more about technology.</p>
      </section>

      <section className="prose-section">
        <h2>How I work</h2>
        <p>I try to understand a task, break it into manageable steps, learn what I need, and reflect on what can be improved. I value curiosity, responsibility, steady learning, and honest descriptions of my work.</p>
      </section>

      <section className="prose-section">
        <h2>What I’m developing</h2>
        <p>My current skills include computer operation, Microsoft Office, bilingual typing, graphic design, and IT support. I want to keep improving these abilities through study, practice, and real projects.</p>
      </section>

      <p className="inline-links">
        <Link href="/skills/">Explore my skills</Link>
        <span>·</span>
        <Link href="/projects/">See my projects</Link>
        <span>·</span>
        <Link href="/cv-resume/">View my CV / Resume</Link>
      </p>
    </PageLayout>
  );
}
