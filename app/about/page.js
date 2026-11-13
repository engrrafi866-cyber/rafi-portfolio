import PageLayout from "../../components/PageLayout";
import Link from "next/link";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <PageLayout
      eyebrow="GET TO KNOW ME"
      title="About"
      intro="I’m Rafi Ahammed Ullas. I’m interested in technology, creative skills, continuous learning, and journeys that introduce new places and experiences."
    >
      <section className="prose-section">
        <h2>My background</h2>
        <p>My academic background includes a Diploma in Computer Technology from Rajshahi Polytechnic Institute and Computer Science &amp; Engineering studies at North Bengal International University. These experiences have helped shape my interest in computers and practical digital skills.</p>
      </section>

      <section className="prose-section">
        <h2>What I enjoy</h2>
        <p>I enjoy journeys, discovering new places, and experiencing things that offer a fresh perspective. I’m also interested in creative digital work and continuing to learn about technology.</p>
      </section>

      <section className="prose-section">
        <h2>Skills I’m developing</h2>
        <p>My CV lists graphic design, Microsoft Office, office management, and computer operation. I want to keep developing these abilities through study, practice, and real projects.</p>
      </section>

      <section className="prose-section">
        <h2>What matters to me</h2>
        <ul className="value-list">
          <li><strong>Curiosity</strong> — staying open to new ideas and experiences.</li>
          <li><strong>Learning</strong> — improving step by step.</li>
          <li><strong>Creativity</strong> — exploring different ways to express ideas.</li>
          <li><strong>Responsibility</strong> — being thoughtful and honest about my work.</li>
          <li><strong>Growth</strong> — learning from experience and feedback.</li>
        </ul>
      </section>

      <section className="prose-section">
        <h2>My approach</h2>
        <p>I try to understand a task, break it into manageable steps, learn what I need, and reflect on what can be improved. This approach helps me grow in both personal and professional areas.</p>
      </section>

      <p className="inline-links">
        <Link href="/skills/">Explore my skills →</Link>
        <span>·</span>
        <Link href="/projects/">See my projects →</Link>
        <span>·</span>
        <Link href="/cv-resume/">View my CV / Resume →</Link>
      </p>
    </PageLayout>
  );
}
