function SearchBox({
  location,
  service,
  setLocation,
  setService,
  sortBy,
  setSortBy,
  availableOnly,
  setAvailableOnly,
  onSearch
}) {
  return (
    <div className="search-panel">
      <div className="form-group">
        <label>Location</label>
        <input
          placeholder="Example: Chennai"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Service</label>
        <select value={service} onChange={(e) => setService(e.target.value)}>
          <option value="">Select Service</option>
          <option value="Electrician">Electrician</option>
          <option value="Plumber">Plumber</option>
          <option value="Cleaning">Cleaning</option>
        </select>
      </div>

      <div className="form-group">
        <label>Sort By</label>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="">Default</option>
          <option value="rating">Highest Rating</option>
          <option value="distance">Nearest Distance</option>
        </select>
      </div>

      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={availableOnly}
          onChange={(e) => setAvailableOnly(e.target.checked)}
        />
        Available Now
      </label>

      <button onClick={onSearch}>Search</button>
    </div>
  );
}

export default SearchBox;