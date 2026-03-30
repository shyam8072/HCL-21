import React, { useState, useEffect } from "react";
import hotelService from "../../services/hotelService";
import "./Admin.css";

function AdminHotels() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    rating: "",
    reviews: "",
    description: "",
    facilities: "",
    amenities: "",
    image: "",
  });

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      setLoading(true);
      const result = await hotelService.getAllHotels();
      if (result.success) {
        setHotels(result.data);
      } else {
        setError("Failed to load hotels");
      }
    } catch (err) {
      setError("An error occurred while loading hotels");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const processedData = {
      name: formData.name,
      location: formData.location,
      rating: parseFloat(formData.rating),
      reviews: parseInt(formData.reviews),
      description: formData.description,
      facilities: formData.facilities.split(",").map((f) => f.trim()),
      amenities: formData.amenities.split(",").map((a) => a.trim()),
      image: formData.image || "https://via.placeholder.com/400x250?text=Hotel",
    };

    try {
      let result;
      if (editingId) {
        result = await hotelService.updateHotel(editingId, processedData);
      } else {
        result = await hotelService.addHotel(processedData);
      }

      if (result.success) {
        setShowForm(false);
        setEditingId(null);
        setFormData({
          name: "",
          location: "",
          rating: "",
          reviews: "",
          description: "",
          facilities: "",
          amenities: "",
          image: "",
        });
        fetchHotels();
        alert(result.message);
      } else {
        alert(result.message || "Operation failed");
      }
    } catch (err) {
      alert("An error occurred while saving hotel");
    }
  };

  const handleEdit = (hotel) => {
    setFormData({
      name: hotel.name,
      location: hotel.location,
      rating: hotel.rating.toString(),
      reviews: hotel.reviews.toString(),
      description: hotel.description,
      facilities: hotel.facilities.join(", "),
      amenities: hotel.amenities.join(", "),
      image: hotel.image,
    });
    setEditingId(hotel.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this hotel?")) {
      try {
        const result = await hotelService.deleteHotel(id);
        if (result.success) {
          fetchHotels();
          alert(result.message);
        } else {
          alert(result.message || "Deletion failed");
        }
      } catch (err) {
        alert("An error occurred while deleting hotel");
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      name: "",
      location: "",
      rating: "",
      reviews: "",
      description: "",
      facilities: "",
      amenities: "",
      image: "",
    });
  };

  if (loading && hotels.length === 0) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading hotels...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 d-flex justify-content-between align-items-center">
        <h2>Hotel Management</h2>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Cancel" : "+ Add New Hotel"}
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {showForm && (
        <div className="admin-form-card card mb-4">
          <div className="card-body">
            <h5 className="card-title">
              {editingId ? "Edit Hotel" : "Add New Hotel"}
            </h5>

            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="name" className="form-label">
                    Hotel Name *
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="location" className="form-label">
                    Location *
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-3 mb-3">
                  <label htmlFor="rating" className="form-label">
                    Rating *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    className="form-control"
                    id="rating"
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                    min="0"
                    max="5"
                    required
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label htmlFor="reviews" className="form-label">
                    Reviews Count *
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="reviews"
                    name="reviews"
                    value={formData.reviews}
                    onChange={handleChange}
                    min="0"
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="image" className="form-label">
                    Image URL
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="image"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="description" className="form-label">
                  Description *
                </label>
                <textarea
                  className="form-control"
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  required
                ></textarea>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="facilities" className="form-label">
                    Facilities (comma separated) *
                  </label>
                  <textarea
                    className="form-control"
                    id="facilities"
                    name="facilities"
                    value={formData.facilities}
                    onChange={handleChange}
                    rows="2"
                    placeholder="WiFi, Parking, Pool"
                    required
                  ></textarea>
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="amenities" className="form-label">
                    Amenities (comma separated) *
                  </label>
                  <textarea
                    className="form-control"
                    id="amenities"
                    name="amenities"
                    value={formData.amenities}
                    onChange={handleChange}
                    rows="2"
                    placeholder="AC, TV, Safe"
                    required
                  ></textarea>
                </div>
              </div>

              <div className="d-grid gap-2">
                <button type="submit" className="btn btn-success">
                  {editingId ? "Update Hotel" : "Add Hotel"}
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="table-responsive">
        <table className="table table-hover admin-table">
          <thead>
            <tr>
              <th>Hotel Name</th>
              <th>Location</th>
              <th>Rating</th>
              <th>Reviews</th>
              <th>Facilities</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {hotels.map((hotel) => (
              <tr key={hotel.id}>
                <td>
                  <strong>{hotel.name}</strong>
                </td>
                <td>{hotel.location}</td>
                <td>
                  <span className="badge bg-warning text-dark">
                    {hotel.rating}⭐
                  </span>
                </td>
                <td>{hotel.reviews}</td>
                <td className="text-truncate">
                  {hotel.facilities.slice(0, 3).join(", ")}
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-info me-2"
                    onClick={() => handleEdit(hotel)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(hotel.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminHotels;
