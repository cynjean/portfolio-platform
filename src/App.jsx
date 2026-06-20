import { useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import ProjectDetails from "./pages/ProjectDetails";
import { starterProjects } from "./data/projects";

function App() {
  const [projects, setProjects] = useState(starterProjects);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (typeof fetch !== "function") {
      return undefined;
    }

    let ignoreFetchResult = false;

    fetch("/projects.json")
      .then((response) => response.json())
      .then((projectData) => {
        if (!ignoreFetchResult) {
          setProjects(projectData);
        }
      })
      .catch(() => {
        // Keep the imported starter projects if the static JSON file cannot load.
        setProjects(starterProjects);
      });

    return () => {
      ignoreFetchResult = true;
    };
  }, []);

  const filteredProjects = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) {
      return projects;
    }

    return projects.filter((project) => {
      return (
        project.title.toLowerCase().includes(search) ||
        project.category.toLowerCase().includes(search) ||
        project.summary.toLowerCase().includes(search)
      );
    });
  }, [projects, searchTerm]);

  function addProject(newProject) {
    setProjects((currentProjects) => [
      {
        id:
          typeof globalThis.crypto?.randomUUID === "function"
            ? globalThis.crypto.randomUUID()
            : `project-${Date.now()}`,
        image: "/project-custom.svg",
        ...newProject
      },
      ...currentProjects
    ]);
  }

  return (
    <div className="app-shell">
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              projects={filteredProjects}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onAddProject={addProject}
            />
          }
        />
        <Route
          path="/projects/:projectId"
          element={<ProjectDetails projects={projects} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
