import Link from "next/link";
import { notFound } from "next/navigation";
import projects from "../../../data/projects";

// Tells Next.js which pages to build — one page per project.
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params; // In Next.js, params is a promise, so we wait for it.
  const project = projects.find((item) => item.slug === slug);
  return { title: project ? `${project.title} — Bushra` : "Project — Bushra" };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params; // In Next.js, params is a promise, so we wait for it.
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Link href="/projects">← Back to projects</Link>
      <h1>{project.title}</h1>
      <p className="tag">{project.category}</p>
      <p>{project.description}</p>

      <h2>What it does</h2>
      <p>{project.details}</p>

      <h2>Concepts it shows</h2>
      <ul>
        {project.concepts.map((concept) => (
          <li key={concept}>{concept}</li>
        ))}
      </ul>

      {project.github ? (
        <p>
          <a href={project.github}>See the code on GitHub →</a>
        </p>
      ) : (
        <p>
          <em>In progress — no code link yet.</em>
        </p>
      )}
    </>
  );
}
