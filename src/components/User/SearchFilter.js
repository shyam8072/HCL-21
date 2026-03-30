import React, { useState } from "react";

function SearchFilter({ onSearch }) {
  const [filters, setFilters] = useState({
    location: "",
    minPrice: "",
    maxPrice: "",
    rating: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: name === "rating" ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(filters);
  };

  const handleReset = () => {
    setFilters({
      location: "",
      minPrice: "",
      maxPrice: "",
      rating: 0,
    });
    onSearch({
      location: "",
      minPrice: "",
      maxPrice: "",
      rating: 0,
    });
  };

  return (
    <div className="search-filter-card card">
      <div className="card-body">
        <h5 className="card-title mb-3">Search Filters</h5>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="location" className="form-label">
              Location
            </label>
            <input
              type="text"
              className="form-control"
              id="location"
              name="location"
              value={filters.location}
              onChange={handleChange}
              placeholder="e.g., Chennai"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Price Range</label>
            <div className="row">
              <div className="col-6">
                <input
                  type="number"
                  className="form-control"
                  name="minPrice"
                  value={filters.minPrice}
                  onChange={handleChange}
                  placeholder="Min"
                  min="0"
                />
              </div>
              <div className="col-6">
                <input
                  type="number"
                  className="form-control"
                  name="maxPrice"
                  value={filters.maxPrice}
                  onChange={handleChange}
                  placeholder="Max"
                  min="0"
                />
              </div>
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="rating" className="form-label">
              Minimum Rating
            </label>
            <select
              className="form-select"
              id="rating"
              name="rating"
              value={filters.rating}
              onChange={handleChange}
            >
              <option value="0">All Ratings</option>
              <option value="4">4 Stars & Up</option>
              <option value="4.5">4.5 Stars & Up</option>
              <option value="5">5 Stars</option>
            </select>
          </div>

          <div className="d-grid gap-2">
            <button type="submit" className="btn btn-primary">
              Search Hotels
            </button>
            <button type="button" className="btn btn-outline-secondary" onClick={handleReset}>
              Reset Filters
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SearchFilter;
