import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import authService from "../../services/authService";
import hotelService from "../../services/hotelService";
import bookingService from "../../services/bookingService";
import {
  validateBookingDates,
  calculateNights,
  formatDate,
  calculateTotalPrice,
} from "../../utils/validation";
import "./Booking.css";

function Booking() {
  const { hotelId, roomId } = useParams();
  const navigate = useNavigate();

  const [hotel, setHotel] = useState(null);
  const [room, setRoom] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    checkInDate: "",
    checkOutDate: "",
    numberOfGuests: 1,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [nights, setNights] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    fetchBookingData();
    setCurrentUser(authService.getCurrentUser());
  }, []);

  const fetchBookingData = async () => {
    try {
      setLoading(true);
      const [hotelResult, roomResult] = await Promise.all([
        hotelService.getHotelById(hotelId),
        hotelService.getHotelRooms(hotelId),
      ]);

      if (hotelResult.success) {
        setHotel(hotelResult.data);
      }

      if (roomResult.success) {
        const foundRoom = roomResult.data.find((r) => r.id === parseInt(roomId));
        if (foundRoom) {
          setRoom(foundRoom);
          setFormData((prev) => ({
            ...prev,
            name: currentUser?.name || "",
          }));
        } else {
          setError("Room not found");
        }
      }
    } catch (err) {
      setError("An error occurred while loading booking details");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "numberOfGuests" ? parseInt(value) : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  useEffect(() => {
    if (formData.checkInDate && formData.checkOutDate) {
      const validation = validateBookingDates(
        formData.checkInDate,
        formData.checkOutDate
      );
      if (validation.valid) {
        const calculatedNights = calculateNights(
          formData.checkInDate,
          formData.checkOutDate
        );
        setNights(calculatedNights);
        if (room) {
          setTotalPrice(calculateTotalPrice(room.price, calculatedNights));
        }
      }
    }
  }, [formData.checkInDate, formData.checkOutDate, room]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.checkInDate) {
      newErrors.checkInDate = "Check-in date is required";
    }

    if (!formData.checkOutDate) {
      newErrors.checkOutDate = "Check-out date is required";
    } else {
      const validation = validateBookingDates(
        formData.checkInDate,
        formData.checkOutDate
      );
      if (!validation.valid) {
        newErrors.checkOutDate = validation.message;
      }
    }

    if (formData.numberOfGuests < 1 || formData.numberOfGuests > room?.capacity) {
      newErrors.numberOfGuests = `Please enter a valid number of guests (1-${room?.capacity})`;
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);

    try {
      const bookingData = {
        userId: currentUser.id,
        hotelId: parseInt(hotelId),
        roomId: parseInt(roomId),
        hotelName: hotel.name,
        roomCategory: room.category,
        guestName: formData.name,
        checkInDate: formData.checkInDate,
        checkOutDate: formData.checkOutDate,
        numberOfGuests: formData.numberOfGuests,
        totalPrice,
        nights,
      };

      const result = await bookingService.createBooking(bookingData);

      if (result.success) {
        navigate(`/booking-confirmation/${result.data.id}`, {
          state: { booking: result.data },
        });
      } else {
        setError(result.message || "Booking failed. Please try again.");
      }
    } catch (err) {
      setError("An error occurred while creating the booking");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate(`/hotel/${hotelId}`);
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

  if (!hotel || !room) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">{error || "Booking details not found"}</div>
        <button className="btn btn-primary" onClick={handleCancel}>
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="booking-container">
      <div className="container mt-5 pb-5">
        <button className="btn btn-outline-secondary mb-3" onClick={handleCancel}>
          ← Back
        </button>

        <div className="row">
          {/* Left side - Form */}
          <div className="col-lg-8">
            <div className="booking-form-card card">
              <div className="card-body">
                <h2 className="card-title mb-4">Complete Your Booking</h2>

                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                      Guest Name *
                    </label>
                    <input
                      type="text"
                      className={`form-control ${errors.name ? "is-invalid" : ""}`}
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter guest name"
                    />
                    {errors.name && (
                      <div className="invalid-feedback">{errors.name}</div>
                    )}
                  </div>

                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="checkInDate" className="form-label">
                          Check-in Date *
                        </label>
                        <input
                          type="date"
                          className={`form-control ${
                            errors.checkInDate ? "is-invalid" : ""
                          }`}
                          id="checkInDate"
                          name="checkInDate"
                          value={formData.checkInDate}
                          onChange={handleChange}
                          min={formatDate(new Date())}
                        />
                        {errors.checkInDate && (
                          <div className="invalid-feedback">
                            {errors.checkInDate}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="checkOutDate" className="form-label">
                          Check-out Date *
                        </label>
                        <input
                          type="date"
                          className={`form-control ${
                            errors.checkOutDate ? "is-invalid" : ""
                          }`}
                          id="checkOutDate"
                          name="checkOutDate"
                          value={formData.checkOutDate}
                          onChange={handleChange}
                          min={formData.checkInDate || formatDate(new Date())}
                        />
                        {errors.checkOutDate && (
                          <div className="invalid-feedback">
                            {errors.checkOutDate}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="numberOfGuests" className="form-label">
                      Number of Guests *
                    </label>
                    <select
                      className={`form-select ${
                        errors.numberOfGuests ? "is-invalid" : ""
                      }`}
                      id="numberOfGuests"
                      name="numberOfGuests"
                      value={formData.numberOfGuests}
                      onChange={handleChange}
                    >
                      {Array.from({ length: room.capacity }, (_, i) => i + 1).map(
                        (num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? "Guest" : "Guests"}
                          </option>
                        )
                      )}
                    </select>
                    {errors.numberOfGuests && (
                      <div className="invalid-feedback">
                        {errors.numberOfGuests}
                      </div>
                    )}
                  </div>

                  <div className="row">
                    <div className="col-6">
                      <button
                        type="button"
                        className="btn btn-outline-secondary w-100"
                        onClick={handleCancel}
                      >
                        Cancel
                      </button>
                    </div>
                    <div className="col-6">
                      <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={submitting}
                      >
                        {submitting ? (
                          <>
                            <span
                              className="spinner-border spinner-border-sm me-2"
                              role="status"
                              aria-hidden="true"
                            ></span>
                            Confirming...
                          </>
                        ) : (
                          "Confirm Booking"
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Right side - Summary */}
          <div className="col-lg-4">
            <div className="booking-summary-card card">
              <div className="card-body">
                <h5 className="card-title mb-3">Booking Summary</h5>

                <div className="summary-item">
                  <img
                    src={room.image}
                    alt={room.category}
                    className="img-fluid mb-3"
                    style={{ borderRadius: "5px" }}
                  />
                </div>

                <div className="summary-item">
                  <label>Hotel:</label>
                  <p>{hotel.name}</p>
                </div>

                <div className="summary-item">
                  <label>Room Category:</label>
                  <p>{room.category}</p>
                </div>

                <div className="summary-item">
                  <label>Price per Night:</label>
                  <p className="price">₹{room.price}</p>
                </div>

                {nights > 0 && (
                  <>
                    <div className="summary-item">
                      <label>Number of Nights:</label>
                      <p>{nights}</p>
                    </div>

                    <hr />

                    <div className="summary-item total">
                      <label>Total Price:</label>
                      <p className="price-total">₹{totalPrice.toFixed(2)}</p>
                    </div>
                  </>
                )}

                <div className="summary-item">
                  <label>Amenities:</label>
                  <div className="amenities-summary">
                    {room.facilities.map((facility, idx) => (
                      <span key={idx} className="amenity-label">
                        ✓ {facility}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Booking;
