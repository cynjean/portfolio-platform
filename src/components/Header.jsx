import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="site-header">
      <Link className="brand" to="/">
        Studio Atlas
      </Link>
      <nav aria-label="Primary navigation">
        <a href="#projects">Projects</a>
        <a href="#add-project">Add Project</a>
      </nav>
    </header>
  );
}

export default Header;
