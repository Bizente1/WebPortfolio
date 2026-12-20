import { useState } from "react";
import ProjectCard from "../ProjectCard/ProjectCard";
import { projectList } from "./projectList";
import "./Projects.css";

function Projects() {
  const [index, setIndex] = useState(0);

  const total = projectList.length;
  const current = projectList[index];

  const goPrev = () => setIndex((index - 1 + total) % total);
  const goNext = () => setIndex((index + 1) % total);

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2>Projects</h2>
        <div className="project-list">
          <button className="arrow" onClick={goPrev} aria-label="Previous project">
            &#10094;
          </button>
          <ProjectCard
            key={current.id}
            title={current.title}
            description={current.description}
          />
          <button className="arrow" onClick={goNext} aria-label="Next project">
            &#10095;
          </button>
        </div>
        <p className="carousel-count">
          {index + 1} / {total}
        </p>
      </div>
    </section>
  );
}

export default Projects;