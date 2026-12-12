function FilterInput({ filterTerm, onFilterChange }) {
  return (
    <div className="filter-control">
      <label htmlFor="task-search">Search tasks</label>

      <input
        id="task-search"
        type="search"
        value={filterTerm}
        onChange={(event) => onFilterChange(event.target.value)}
        placeholder="Search..."
      />
    </div>
  );
}

export default FilterInput;
