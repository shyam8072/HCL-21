import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import RoomCard from "../User/RoomCard";
import RoomFilter from "../User/RoomFilter";
import hotelService from "../../services/hotelService";
import "./User.css";

function HotelDetails() {
  const { hotelId } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    category: "",
    minPrice: "",
    maxPrice: "",
    facilities: [],
    capacity: "",
  });

  useEffect(() => {
    fetchHotelAndRooms();
  }, [hotelId]);

  const fetchHotelAndRooms = async () => {
    try {
      setLoading(true);
      const hotelResult = await hotelService.getHotelById(hotelId);
      const roomsResult = await hotelService.getHotelRooms(hotelId);

      if (hotelResult.success && roomsResult.success) {
        setHotel(hotelResult.data);
        setRooms(roomsResult.data);
        setFilteredRooms(roomsResult.data);
      } else {
        setError("Failed to load hotel details");
      }
    } catch (err) {
      setError("An error occurred while loading hotel details");
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = async (roomFilters) => {
    setFilters(roomFilters);
    setLoading(true);

    try {
      const result = await hotelService.filterRooms(hotelId, roomFilters);
      if (result.success) {
        setFilteredRooms(result.data);
      } else {
        setError("No rooms found matching your criteria");
      }
    } catch (err) {
      setError("An error occurred while filtering rooms");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectRoom = (room) => {
    navigate(`/booking/${hotel.id}/${room.id}`);
  };

  const handleBack = () => {
    navigate("/home");
  };

  if (loading && !hotel) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading hotel details...</p>
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">{error || "Hotel not found"}</div>
        <button className="btn btn-primary" onClick={handleBack}>
          Back to Hotels
        </button>
      </div>
    );
  }

  return (
    <div className="hotel-details-container">
      <button className="btn btn-outline-secondary mb-3" onClick={handleBack}>
        ← Back to Hotels
      </button>

      <div className="hotel-header card mb-4">
        <img
          src={hotel.image}
          className="card-img-top"
          alt={hotel.name}
          style={{ height: "300px", objectFit: "cover" }}
        />
        <div className="card-body">
          <h1 className="card-title">{hotel.name}</h1>
          <p className="card-text location">
            <i className="bi bi-geo-alt"></i> {hotel.location}
          </p>

          <div className="rating-section mb-3">
            <span className="rating-stars">
              {"⭐".repeat(Math.floor(hotel.rating))}
            </span>
            <span className="rating-value ms-2">
              {hotel.rating} ({hotel.reviews} reviews)
            </span>
          </div>

          <p className="card-text">{hotel.description}</p>

          <div className="details-grid">
            <div>
              <h5>Facilities</h5>
              <div className="facilities-list">
                {hotel.facilities.map((facility, idx) => (
                  <span key={idx} className="facility-badge">
                    {facility}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h5>Amenities</h5>
              <div className="facilities-list">
                {hotel.amenities.map((amenity, idx) => (
                  <span key={idx} className="amenity-badge">
                    {amenity}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rooms-section">
        <h2 className="mb-4">Available Rooms</h2>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="row">
          <div className="col-lg-3">
            <RoomFilter onFilter={handleFilter} />
          </div>

          <div className="col-lg-9">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Loading rooms...</p>
              </div>
            ) : filteredRooms.length > 0 ? (
              <div className="row">
                {filteredRooms.map((room) => (
                  <div key={room.id} className="col-md-6 col-lg-4 mb-4">
                    <RoomCard
                      room={room}
                      hotel={hotel}
                      onSelect={() => handleSelectRoom(room)}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="alert alert-info text-center py-5">
                No rooms found matching your criteria.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelDetails;
