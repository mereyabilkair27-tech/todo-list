function SortBy({
  sortBy,
  sortDirection,
  onSortByChange,
  onSortDirectionChange,
}) {
  return (
    <>
      <div className="filter-control">
        <label htmlFor="sort-by">Sort by</label>

        <select
          id="sort-by"
          value={sortBy}
          onChange={(event) => onSortByChange(event.target.value)}
        >
          <option value="createdAt">Date created</option>
          <option value="title">Title</option>
        </select>
      </div>

      <div className="filter-control">
        <label htmlFor="sort-direction">Order</label>

        <select
          id="sort-direction"
          value={sortDirection}
          onChange={(event) => onSortDirectionChange(event.target.value)}
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>
    </>
  );
}

export default SortBy;
