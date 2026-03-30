import React, { useState } from "react";

function RoomFilter({ onFilter }) {
  const [filters, setFilters] = useState({
    category: "",
    minPrice: "",
    maxPrice: "",
    facilities: [],
    capacity: "",
  });

  const facilityOptions = [
    "AC",
    "TV",
    "WiFi",
    "Mini Bar",
    "Safe",
    "Balcony",
    "Fireplace",
    "Jacuzzi",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value === "" ? "" : value,
    }));
  };

  const handleFacilityChange = (facility) => {
    setFilters((prev) => ({
      ...prev,
      facilities: prev.facilities.includes(facility)
        ? prev.facilities.filter((f) => f !== facility)
        : [...prev.facilities, facility],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter(filters);
  };

  const handleReset = () => {
    setFilters({
      category: "",
      minPrice: "",
      maxPrice: "",
      facilities: [],
      capacity: "",
    });
    onFilter({
      category: "",
      minPrice: "",
      maxPrice: "",
      facilities: [],
      capacity: "",
    });
  };

  return (
    <div className="room-filter-card card">
      <div className="card-body">
        <h5 className="card-title mb-3">Filter Rooms</h5>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="category" className="form-label">
              Room Category
            </label>
            <select
              className="form-select"
              id="category"
              name="category"
              value={filters.category}
              onChange={handleChange}
            >
              <option value="">All Categories</option>
              <option value="Standard">Standard</option>
              <option value="Deluxe">Deluxe</option>
              <option value="Suite">Suite</option>
            </select>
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
            <label htmlFor="capacity" className="form-label">
              Guest Capacity
            </label>
            <select
              className="form-select"
              id="capacity"
              name="capacity"
              value={filters.capacity}
              onChange={handleChange}
            >
              <option value="">All Capacities</option>
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Amenities</label>
            <div className="amenities-checkbox-group">
              {facilityOptions.map((facility) => (
                <div key={facility} className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id={facility}
                    checked={filters.facilities.includes(facility)}
                    onChange={() => handleFacilityChange(facility)}
                  />
                  <label className="form-check-label" htmlFor={facility}>
                    {facility}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="d-grid gap-2">
            <button type="submit" className="btn btn-primary">
              Apply Filters
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={handleReset}
            >
              Reset Filters
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RoomFilter;
