import { Link } from "react-router-dom";

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <img src={project.image} alt="" />
      <div className="project-card-content">
        <p className="project-meta">
          {project.category} / {project.year}
        </p>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <Link to={`/projects/${project.id}`}>View details</Link>
      </div>
    </article>
  );
}

export default ProjectCard;
