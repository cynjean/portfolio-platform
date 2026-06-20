import ProjectForm from "../components/ProjectForm";
import ProjectGrid from "../components/ProjectGrid";
import SearchBar from "../components/SearchBar";

function Home({ projects, searchTerm, onSearchChange, onAddProject }) {
  return (
    <main>
      <section className="hero">
        <div>
          <p className="section-label">Portfolio Platform</p>
          <h1>Creative work with clear stories, sharp visuals, and measurable results.</h1>
        </div>
        <p>
          Studio Atlas partners with teams to launch brand systems, digital products, and campaign
          experiences that feel thoughtful from the first click.
        </p>
      </section>

      <section className="toolbar" aria-label="Project tools">
        <div>
          <p className="section-label">Selected Projects</p>
          <h2>Explore the Work</h2>
        </div>
        <SearchBar searchTerm={searchTerm} onSearchChange={onSearchChange} />
      </section>

      <ProjectGrid projects={projects} />
      <ProjectForm onAddProject={onAddProject} />
    </main>
  );
}

export default Home;
