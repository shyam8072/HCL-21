import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import bookingService from "../../services/bookingService";
import "./Booking.css";

function BookingConfirmation() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [booking, setBooking] = useState(location.state?.booking || null);
  const [loading, setLoading] = useState(!booking);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!booking) {
      fetchBooking();
    }
  }, []);

  const fetchBooking = async () => {
    try {
      setLoading(true);
      const result = await bookingService.getBookingById(parseInt(bookingId));
      if (result.success) {
        setBooking(result.data);
      } else {
        setError("Booking not found");
      }
    } catch (err) {
      setError("An error occurred while loading booking details");
    } finally {
      setLoading(false);
    }
  };

  const handleBackHome = () => {
    navigate("/home");
  };

  const handleViewBookings = () => {
    navigate("/my-bookings");
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading booking details...</p>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">{error || "Booking not found"}</div>
        <button className="btn btn-primary" onClick={handleBackHome}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="confirmation-container">
      <div className="container mt-5 pb-5">
        <div className="confirmation-card">
          <div className="confirmation-header">
            <div className="success-icon">
              <i className="bi bi-check-circle"></i>
            </div>
            <h1>Booking Confirmed!</h1>
            <p>Your reservation has been successfully booked.</p>
          </div>

          <div className="confirmation-body">
            <div className="confirmation-details">
              <div className="detail-group">
                <h5>Booking Reference</h5>
                <p className="booking-id">{booking.bookingId}</p>
                <small className="text-muted">
                  Please save this reference number for your records
                </small>
              </div>

              <div className="detail-group">
                <h5>Guest Information</h5>
                <div className="detail-row">
                  <span className="label">Name:</span>
                  <span className="value">{booking.guestName}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Email:</span>
                  <span className="value">
                    {booking.userEmail || "Not provided"}
                  </span>
                </div>
              </div>

              <div className="detail-group">
                <h5>Hotel & Room Details</h5>
                <div className="detail-row">
                  <span className="label">Hotel:</span>
                  <span className="value">{booking.hotelName}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Room Category:</span>
                  <span className="value">{booking.roomCategory}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Guests:</span>
                  <span className="value">{booking.numberOfGuests}</span>
                </div>
              </div>

              <div className="detail-group">
                <h5>Stay Details</h5>
                <div className="detail-row">
                  <span className="label">Check-in:</span>
                  <span className="value">
                    {new Date(booking.checkInDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="label">Check-out:</span>
                  <span className="value">
                    {new Date(booking.checkOutDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="label">Number of Nights:</span>
                  <span className="value">{booking.nights}</span>
                </div>
              </div>

              <div className="detail-group">
                <h5>Price Summary</h5>
                <div className="detail-row">
                  <span className="label">Price per Night:</span>
                  <span className="value">₹{booking.totalPrice / booking.nights}</span>
                </div>
                <div className="detail-row total">
                  <span className="label">Total Amount:</span>
                  <span className="value price-highlight">
                    ₹{booking.totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="detail-group">
                <h5>Booking Status</h5>
                <div className="status-badge">
                  <span className={`badge bg-${
                    booking.status === "confirmed" ? "success" : "warning"
                  }`}>
                    {booking.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            <div className="confirmation-info">
              <div className="info-box">
                <h6>What's Next?</h6>
                <ul>
                  <li>You will receive a confirmation email shortly</li>
                  <li>Please arrive 30 minutes before your check-in time</li>
                  <li>Your cancellation policy is available in your booking details</li>
                  <li>For any queries, contact our support team</li>
                </ul>
              </div>

              <div className="info-box">
                <h6>Contact Information</h6>
                <p>
                  <i className="bi bi-telephone"></i> +1-800-HOTEL-BOOK
                </p>
                <p>
                  <i className="bi bi-envelope"></i> support@hotelbook.com
                </p>
              </div>
            </div>
          </div>

          <div className="confirmation-actions">
            <button
              className="btn btn-primary"
              onClick={handleViewBookings}
            >
              View My Bookings
            </button>
            <button
              className="btn btn-outline-secondary"
              onClick={handleBackHome}
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingConfirmation;
