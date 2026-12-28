import ProjectCard from "../ProjectCard/ProjectCard";
import Sections from "../Parts/Sections";
import Carousel from "../Parts/Carousel";
import { projectList } from "./projectList";
import SectionScrollArrows from "../Parts/SectionScrollArrow"

function Projects() {
  return (
    <Sections id="projects">
      <div className="mx-auto mb-s flex w-[min(80vw,56rem,calc(60dvh*5/7))] flex-wrap items-baseline gap-x-m gap-y-xs text-[#f1ece4] drop-shadow-md">
        <h2>Projects</h2>
        <p className="text-fluid--1 text-[#f1ece4]/75">A small collection of my standout projects</p>
      </div>
      <Carousel aspect={5 / 7} itemLabel="project">
        {projectList.map((project) => (
          <ProjectCard key={project.id} title={project.title} description={project.description} className="h-full" />
        ))}
      </Carousel>
    <SectionScrollArrows scrollTo={"#experience"} label={"Experience"}/>
    </Sections>
  );
}

export default Projects;
