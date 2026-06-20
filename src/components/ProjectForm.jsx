import { useState } from "react";

const initialForm = {
  title: "",
  category: "",
  year: "",
  summary: "",
  details: ""
};

function ProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState(initialForm);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    onAddProject({
      title: formData.title,
      category: formData.category,
      year: formData.year || "2026",
      summary: formData.summary,
      details: formData.details || formData.summary
    });

    setFormData(initialForm);
  }

  return (
    <form className="project-form" id="add-project" onSubmit={handleSubmit}>
      <div>
        <p className="section-label">New Work</p>
        <h2>Add a Project</h2>
      </div>

      <div className="form-grid">
        <label>
          Project title
          <input
            required
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Project name"
          />
        </label>
        <label>
          Category
          <input
            required
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Branding, Web, UX..."
          />
        </label>
        <label>
          Year
          <input
            name="year"
            value={formData.year}
            onChange={handleChange}
            placeholder="2026"
          />
        </label>
        <label>
          Short summary
          <input
            required
            name="summary"
            value={formData.summary}
            onChange={handleChange}
            placeholder="One-sentence project description"
          />
        </label>
        <label className="full-width">
          Project details
          <textarea
            name="details"
            value={formData.details}
            onChange={handleChange}
            placeholder="Add more context about the client, goals, and outcome."
            rows="4"
          />
        </label>
      </div>

      <button type="submit">Add Project</button>
    </form>
  );
}

export default ProjectForm;
