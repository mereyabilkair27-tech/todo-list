function FilterInput({ filterTerm, onFilterChange }) {
  return (
    <div>
      <label htmlFor="filterInput">Search todos:</label>
      <input
        id="filterInput"
        type="text"
        value={filterTerm}
        onChange={onFilterChange}
        placeholder="Search by title..."
      />
    </div>
  );
}

export default FilterInput;
