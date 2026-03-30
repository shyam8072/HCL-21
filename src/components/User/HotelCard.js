import React from "react";

function HotelCard({ hotel, onViewDetails }) {
  return (
    <div className="hotel-card card h-100">
      <img
        src={hotel.image}
        className="card-img-top"
        alt={hotel.name}
        style={{ height: "200px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">{hotel.name}</h5>
        <p className="card-text location">
          <i className="bi bi-geo-alt"></i> {hotel.location}
        </p>

        <div className="rating-section mb-2">
          <span className="rating-stars">
            {"⭐".repeat(Math.floor(hotel.rating))}
          </span>
          <span className="rating-value ms-2">
            {hotel.rating} ({hotel.reviews} reviews)
          </span>
        </div>

        <p className="card-text description">{hotel.description}</p>

        <div className="facilities-section mb-3">
          <p className="facilities-title">
            <strong>Facilities:</strong>
          </p>
          <div className="facilities-list">
            {hotel.facilities.slice(0, 3).map((facility, idx) => (
              <span key={idx} className="facility-badge">
                {facility}
              </span>
            ))}
            {hotel.facilities.length > 3 && (
              <span className="facility-badge">
                +{hotel.facilities.length - 3} more
              </span>
            )}
          </div>
        </div>

        <button
          className="btn btn-primary w-100"
          onClick={onViewDetails}
        >
          View Details & Rooms
        </button>
      </div>
    </div>
  );
}

export default HotelCard;
