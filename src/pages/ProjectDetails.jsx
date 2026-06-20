import { Link, useParams } from "react-router-dom";

function ProjectDetails({ projects }) {
  const { projectId } = useParams();
  const project = projects.find((currentProject) => currentProject.id === projectId);

  if (!project) {
    return (
      <main className="details-page">
        <Link to="/">Back to projects</Link>
        <h1>Project not found</h1>
        <p>This project may have been removed or the link may be incorrect.</p>
      </main>
    );
  }

  return (
    <main className="details-page">
      <Link to="/">Back to projects</Link>
      <img src={project.image} alt="" />
      <p className="project-meta">
        {project.category} / {project.year}
      </p>
      <h1>{project.title}</h1>
      <p className="details-summary">{project.summary}</p>
      <p>{project.details}</p>
    </main>
  );
}

export default ProjectDetails;
