import React, { useState, useEffect } from "react";
import hotelService from "../../services/hotelService";
import bookingService from "../../services/bookingService";
import "./Admin.css";

function AdminRooms() {
  const [hotels, setHotels] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedHotelId, setSelectedHotelId] = useState("");
  const [formData, setFormData] = useState({
    hotelId: "",
    category: "Standard",
    price: "",
    capacity: "",
    available: "",
    description: "",
    facilities: "",
    image: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [hotelsResult, roomsResult] = await Promise.all([
        hotelService.getAllHotels(),
        bookingService.getAllRooms(),
      ]);

      if (hotelsResult.success) {
        setHotels(hotelsResult.data);
      }
      if (roomsResult.success) {
        setRooms(roomsResult.data);
      }
    } catch (err) {
      setError("An error occurred while loading data");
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
      hotelId: parseInt(formData.hotelId),
      category: formData.category,
      price: parseFloat(formData.price),
      capacity: parseInt(formData.capacity),
      available: parseInt(formData.available),
      description: formData.description,
      facilities: formData.facilities.split(",").map((f) => f.trim()),
      image: formData.image || "https://via.placeholder.com/300x200?text=Room",
    };

    try {
      let result;
      if (editingId) {
        result = await bookingService.updateRoom(editingId, processedData);
      } else {
        result = await bookingService.addRoom(processedData);
      }

      if (result.success) {
        setShowForm(false);
        setEditingId(null);
        setFormData({
          hotelId: "",
          category: "Standard",
          price: "",
          capacity: "",
          available: "",
          description: "",
          facilities: "",
          image: "",
        });
        fetchData();
        alert(result.message);
      } else {
        alert(result.message || "Operation failed");
      }
    } catch (err) {
      alert("An error occurred while saving room");
    }
  };

  const handleEdit = (room) => {
    setFormData({
      hotelId: room.hotelId.toString(),
      category: room.category,
      price: room.price.toString(),
      capacity: room.capacity.toString(),
      available: room.available.toString(),
      description: room.description,
      facilities: room.facilities.join(", "),
      image: room.image,
    });
    setEditingId(room.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this room?")) {
      try {
        const result = await bookingService.deleteRoom(id);
        if (result.success) {
          fetchData();
          alert(result.message);
        } else {
          alert(result.message || "Deletion failed");
        }
      } catch (err) {
        alert("An error occurred while deleting room");
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      hotelId: "",
      category: "Standard",
      price: "",
      capacity: "",
      available: "",
      description: "",
      facilities: "",
      image: "",
    });
  };

  const filteredRooms = selectedHotelId
    ? rooms.filter((r) => r.hotelId === parseInt(selectedHotelId))
    : rooms;

  const getHotelName = (hotelId) => {
    const hotel = hotels.find((h) => h.id === hotelId);
    return hotel ? hotel.name : "Unknown Hotel";
  };

  if (loading && rooms.length === 0) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading rooms...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 d-flex justify-content-between align-items-center">
        <h2>Room Management</h2>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Cancel" : "+ Add New Room"}
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {showForm && (
        <div className="admin-form-card card mb-4">
          <div className="card-body">
            <h5 className="card-title">
              {editingId ? "Edit Room" : "Add New Room"}
            </h5>

            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="hotelId" className="form-label">
                    Hotel *
                  </label>
                  <select
                    className="form-select"
                    id="hotelId"
                    name="hotelId"
                    value={formData.hotelId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Hotel</option>
                    {hotels.map((hotel) => (
                      <option key={hotel.id} value={hotel.id}>
                        {hotel.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="category" className="form-label">
                    Category *
                  </label>
                  <select
                    className="form-select"
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="Standard">Standard</option>
                    <option value="Deluxe">Deluxe</option>
                    <option value="Suite">Suite</option>
                  </select>
                </div>
              </div>

              <div className="row">
                <div className="col-md-3 mb-3">
                  <label htmlFor="price" className="form-label">
                    Price per Night *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    className="form-control"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    required
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label htmlFor="capacity" className="form-label">
                    Capacity *
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="capacity"
                    name="capacity"
                    value={formData.capacity}
                    onChange={handleChange}
                    min="1"
                    required
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label htmlFor="available" className="form-label">
                    Available Rooms *
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="available"
                    name="available"
                    value={formData.available}
                    onChange={handleChange}
                    min="0"
                    required
                  />
                </div>

                <div className="col-md-3 mb-3">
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
                  rows="2"
                  required
                ></textarea>
              </div>

              <div className="mb-3">
                <label htmlFor="facilities" className="form-label">
                  Amenities (comma separated) *
                </label>
                <textarea
                  className="form-control"
                  id="facilities"
                  name="facilities"
                  value={formData.facilities}
                  onChange={handleChange}
                  rows="2"
                  placeholder="AC, TV, WiFi"
                  required
                ></textarea>
              </div>

              <div className="d-grid gap-2">
                <button type="submit" className="btn btn-success">
                  {editingId ? "Update Room" : "Add Room"}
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

      <div className="mb-3">
        <label htmlFor="filterHotel" className="form-label">
          Filter by Hotel:
        </label>
        <select
          className="form-select"
          id="filterHotel"
          value={selectedHotelId}
          onChange={(e) => setSelectedHotelId(e.target.value)}
        >
          <option value="">All Hotels</option>
          {hotels.map((hotel) => (
            <option key={hotel.id} value={hotel.id}>
              {hotel.name}
            </option>
          ))}
        </select>
      </div>

      <div className="table-responsive">
        <table className="table table-hover admin-table">
          <thead>
            <tr>
              <th>Hotel</th>
              <th>Category</th>
              <th>Price/Night</th>
              <th>Capacity</th>
              <th>Available</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRooms.map((room) => (
              <tr key={room.id}>
                <td>
                  <strong>{getHotelName(room.hotelId)}</strong>
                </td>
                <td>
                  <span className="badge bg-info">{room.category}</span>
                </td>
                <td>₹{room.price}</td>
                <td>{room.capacity}</td>
                <td>
                  <span
                    className={`badge bg-${
                      room.available > 0 ? "success" : "danger"
                    }`}
                  >
                    {room.available}
                  </span>
                </td>
                <td className="text-truncate">{room.description}</td>
                <td>
                  <button
                    className="btn btn-sm btn-info me-2"
                    onClick={() => handleEdit(room)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(room.id)}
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

export default AdminRooms;
