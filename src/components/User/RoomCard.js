import React from "react";

function RoomCard({ room, hotel, onSelect }) {
  return (
    <div className="room-card card h-100">
      <img
        src={room.image}
        className="card-img-top"
        alt={room.category}
        style={{ height: "200px", objectFit: "cover" }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{room.category} Room</h5>

        <p className="card-text small">
          <i className="bi bi-people"></i> Capacity: {room.capacity}{" "}
          {room.capacity === 1 ? "Guest" : "Guests"}
        </p>

        <p className="card-text small">{room.description}</p>

        <div className="amenities-section mb-3">
          <p className="mb-2">
            <strong>Room Amenities:</strong>
          </p>
          <div className="amenities-list">
            {room.facilities.map((facility, idx) => (
              <span key={idx} className="amenity-badge-sm">
                {facility}
              </span>
            ))}
          </div>
        </div>

        <div className="availability-section mb-3">
          {room.available > 0 ? (
            <span className="badge bg-success">
              {room.available} Available
            </span>
          ) : (
            <span className="badge bg-danger">Not Available</span>
          )}
        </div>

        <div className="price-section mt-auto">
          <p className="price-per-night">From ₹{room.price} per night</p>
          <button
            className="btn btn-primary w-100"
            onClick={onSelect}
            disabled={room.available <= 0}
          >
            {room.available > 0 ? "Book Now" : "Not Available"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RoomCard;
