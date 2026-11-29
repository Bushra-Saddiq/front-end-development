"use client"; // This page needs useState for the filter, so it runs in the browser.

import { useState } from "react";
import projects from "../../data/projects";
import ProjectCard from "../../components/ProjectCard";

const filters = ["All", "React Apps", "Design", "Web"];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  let shown = projects;
  if (filter === "React Apps") {
    shown = projects.filter((project) => project.category === "React App");
  } else if (filter === "Design") {
    shown = projects.filter((project) => project.category === "Design");
  } else if (filter === "Web") {
    shown = projects.filter((project) => project.category === "Web");
  }

  return (
    <>
      <h1>My projects</h1>
      <div className="filters">
        {filters.map((name) => (
          <button
            key={name}
            onClick={() => setFilter(name)}
            className={filter === name ? "active" : ""}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="grid">
        {shown.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
