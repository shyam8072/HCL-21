import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../../services/authService";
import bookingService from "../../services/bookingService";
import "./Booking.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const currentUser = authService.getCurrentUser();
      const result = await bookingService.getUserBookings(currentUser.id);
      if (result.success) {
        setBookings(result.data);
      } else {
        setError("Failed to load bookings");
      }
    } catch (err) {
      setError("An error occurred while loading bookings");
    } finally {
      setLoading(false);
    }
  };

  const getFilteredBookings = () => {
    if (filter === "all") return bookings;
    return bookings.filter((b) => b.status === filter);
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      try {
        const result = await bookingService.cancelBooking(bookingId);
        if (result.success) {
          fetchBookings();
          alert("Booking cancelled successfully");
        } else {
          alert(result.message || "Failed to cancel booking");
        }
      } catch (err) {
        alert("An error occurred while cancelling the booking");
      }
    }
  };

  const filteredBookings = getFilteredBookings();

  return (
    <div className="my-bookings-container">
      <div className="container mt-5 pb-5">
        <div className="mb-4">
          <h1>My Bookings</h1>
          <p className="text-muted">View and manage your hotel reservations</p>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="filter-buttons mb-4">
          <button
            className={`btn ${filter === "all" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setFilter("all")}
          >
            All Bookings ({bookings.length})
          </button>
          <button
            className={`btn ${filter === "confirmed" ? "btn-success" : "btn-outline-success"}`}
            onClick={() => setFilter("confirmed")}
          >
            Confirmed (
            {bookings.filter((b) => b.status === "confirmed").length})
          </button>
          <button
            className={`btn ${filter === "cancelled" ? "btn-danger" : "btn-outline-danger"}`}
            onClick={() => setFilter("cancelled")}
          >
            Cancelled (
            {bookings.filter((b) => b.status === "cancelled").length})
          </button>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2">Loading bookings...</p>
          </div>
        ) : filteredBookings.length > 0 ? (
          <div className="bookings-list">
            {filteredBookings.map((booking) => (
              <div key={booking.id} className="booking-item card mb-3">
                <div className="card-body">
                  <div className="row align-items-center">
                    <div className="col-md-6">
                      <h5 className="card-title">{booking.hotelName}</h5>
                      <p className="card-text mb-2">
                        <strong>Room:</strong> {booking.roomCategory}
                      </p>
                      <p className="card-text mb-2">
                        <strong>Guest:</strong> {booking.guestName}
                      </p>
                      <p className="card-text mb-2">
                        <strong>Check-in:</strong>{" "}
                        {new Date(booking.checkInDate).toLocaleDateString()}
                      </p>
                      <p className="card-text mb-0">
                        <strong>Check-out:</strong>{" "}
                        {new Date(booking.checkOutDate).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="col-md-3">
                      <div className="booking-info">
                        <p className="mb-2">
                          <strong>Booking ID:</strong>
                          <br />
                          <code>{booking.bookingId}</code>
                        </p>
                        <p className="mb-0">
                          <strong>Total Price:</strong>
                          <br />
                          <span className="price">₹{booking.totalPrice.toFixed(2)}</span>
                        </p>
                      </div>
                    </div>

                    <div className="col-md-3 text-end">
                      <span
                        className={`badge bg-${
                          booking.status === "confirmed" ? "success" : "danger"
                        } mb-3`}
                      >
                        {booking.status.toUpperCase()}
                      </span>
                      <br />
                      {booking.status === "confirmed" && (
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleCancelBooking(booking.id)}
                        >
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="alert alert-info text-center py-5">
            <p>No bookings found in this category.</p>
            <button
              className="btn btn-primary mt-3"
              onClick={() => navigate("/home")}
            >
              Browse Hotels
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBookings;
