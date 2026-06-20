function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <label className="search-bar">
      <span>Search projects</span>
      <input
        type="search"
        placeholder="Try brand, web, UX..."
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </label>
  );
}

export default SearchBar;
