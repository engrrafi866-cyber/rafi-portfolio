import PageLayout from "../../components/PageLayout";
import Link from "next/link";

export const metadata = {
  title: "Projects",
  description: "Selected academic, training, and personal work by Rafi Ahammed Ullas."
};

const projects = [
  {
    type: "Creative work",
    title: "Graphic Design",
    organization: "Adobe Photoshop & Illustrator",
    href: "https://www.behance.net/rafi66",
    linkLabel: "View work on Behance",
    description: "Worked on graphic design using Adobe Photoshop and Illustrator and achieved good results."
  },
  {
    type: "Industrial attachment · 2026",
    title: "AI Coding in Google Colab",
    organization: "BDSET · Hi-Tech Park, Rajshahi",
    href: "https://github.com/engrrafi866-cyber/Project",
    linkLabel: "View project on GitHub",
    description: "Worked on AI coding in Google Colab during a three-month attachment and achieved good results."
  },
  {
    type: "Personal project",
    title: "Portfolio website",
    organization: "Design, content, and front-end development",
    description: "Developed a responsive personal website to present my education, skills, projects, and professional information."
  }
];

export default function ProjectsPage() {
  return (
    <PageLayout
      eyebrow="Selected work"
      title="Projects"
      intro="A small collection of academic, personal, and creative work. I add projects with context about what I did and learned."
    >
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <p className="project-meta">{project.type}</p>
            <h2>{project.title}</h2>
            <p className="project-organization">{project.organization}</p>
            <p>{project.description}</p>
            {project.href ? <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">{project.linkLabel}</a> : null}
          </article>
        ))}
      </div>
      <section className="prose-section">
        <h2>How I describe my work</h2>
        <p>I aim to explain the purpose, my contribution, the tools used, and the outcome accurately. I’ll add more work as I complete projects I can describe clearly.</p>
      </section>
      <p className="inline-links">
        <Link href="/skills/">Explore my skills</Link>
        <span>·</span>
        <Link href="/cv-resume/">View my CV / Resume</Link>
      </p>
    </PageLayout>
  );
}
