import ProjectCard from "./ProjectCard";

function ProjectGrid({ projects }) {
  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <h2>No projects found</h2>
        <p>Try a different search term or add a new project below.</p>
      </div>
    );
  }

  return (
    <section className="project-grid" id="projects" aria-label="Project list">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </section>
  );
}

export default ProjectGrid;
