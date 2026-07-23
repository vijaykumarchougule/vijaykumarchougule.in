import SectionHeader from "../components/ui/SectionHeader";
import { projects } from "../data/projects";

function Projects() {
  return (
    <section id="projects" className="section section-padding">
      <SectionHeader
        eyebrow="Work"
        title="Project highlights"
      />

      <div className="project-grid">
        {projects.map((project) => (
          <div className="project-card card" key={project.title}>
            <p>{project.category}</p>
            <h3>{project.title}</h3>
            <span>{project.description}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
