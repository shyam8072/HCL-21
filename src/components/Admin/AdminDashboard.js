import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../../services/authService";
import AdminHotels from "../Admin/AdminHotels";
import AdminRooms from "../Admin/AdminRooms";
import "./Admin.css";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("hotels");
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (!user || user.role !== "admin") {
      navigate("/login");
    } else {
      setCurrentUser(user);
    }
  }, []);

  const handleLogout = () => {
    authService.logout();
    navigate("/login");
  };

  if (!currentUser) {
    return null;
  }

  return (
    <div className="admin-dashboard">
      <nav className="navbar navbar-expand-lg navbar-dark admin-navbar">
        <div className="container-fluid">
          <span className="navbar-brand">Admin Dashboard</span>
          <div className="d-flex align-items-center">
            <span className="user-info me-3">
              Welcome, <strong>{currentUser.name}</strong>
            </span>
            <button
              className="btn btn-outline-light btn-sm"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="admin-container">
        <div className="sidebar">
          <ul className="nav nav-pills flex-column">
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === "hotels" ? "active" : ""}`}
                onClick={() => setActiveTab("hotels")}
              >
                <i className="bi bi-building"></i> Hotel Management
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === "rooms" ? "active" : ""}`}
                onClick={() => setActiveTab("rooms")}
              >
                <i className="bi bi-door-closed"></i> Room Management
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === "bookings" ? "active" : ""}`}
                onClick={() => setActiveTab("bookings")}
              >
                <i className="bi bi-calendar-check"></i> Bookings
              </button>
            </li>
          </ul>
        </div>

        <div className="main-content">
          {activeTab === "hotels" && <AdminHotels />}
          {activeTab === "rooms" && <AdminRooms />}
          {activeTab === "bookings" && <AdminBookings />}
        </div>
      </div>
    </div>
  );
}

function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      // Load bookings - in real app would be from API
      // For now using local state
      setTimeout(() => {
        setBookings([]);
        setLoading(false);
      }, 800);
    } catch (err) {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading bookings...</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-4">All Bookings</h2>
      {bookings.length === 0 ? (
        <div className="alert alert-info">No bookings available yet.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Guest</th>
                <th>Hotel</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.bookingId}</td>
                  <td>{booking.guestName}</td>
                  <td>{booking.hotelName}</td>
                  <td>
                    {new Date(booking.checkInDate).toLocaleDateString()}
                  </td>
                  <td>
                    {new Date(booking.checkOutDate).toLocaleDateString()}
                  </td>
                  <td>₹{booking.totalPrice}</td>
                  <td>
                    <span
                      className={`badge bg-${
                        booking.status === "confirmed" ? "success" : "danger"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
