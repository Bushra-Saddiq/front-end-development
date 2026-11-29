import Link from "next/link";
import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <>
      <section className="hero">
        <p className="eyebrow">Hello, I am</p>
        <h1>Bushra</h1>
        <h2>Graphic Designer &amp; Front-End Developer</h2>
        <p>I design brands and build websites — clean, simple, and made to be used.</p>
        <div className="buttons">
          <Link href="/projects" className="button">
            See my projects
          </Link>
          <Link href="/contact" className="button button-outline">
            Contact me
          </Link>
        </div>
      </section>

      <section>
        <h2>Featured projects</h2>
        <div className="grid">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="now">
        <h2>What I am doing now</h2>
        <p>
          I am building my personal brand identity and studying front-end
          development in Praxis Batch 01.
        </p>
      </section>
    </>
  );
}
