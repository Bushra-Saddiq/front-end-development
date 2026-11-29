import Link from "next/link";

// One project card. Used on the home page and the projects page.
export default function ProjectCard({ project }) {
  return (
    <article className="card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <p className="tag">{project.category}</p>
      <Link href={`/projects/${project.slug}`}>See details →</Link>
    </article>
  );
}
