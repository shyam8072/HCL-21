import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HotelCard from "../User/HotelCard";
import SearchFilter from "../User/SearchFilter";
import hotelService from "../../services/hotelService";
import "./User.css";

function Home() {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    location: "",
    minPrice: "",
    maxPrice: "",
    rating: 0,
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      setLoading(true);
      const result = await hotelService.getAllHotels();
      if (result.success) {
        setHotels(result.data);
        setFilteredHotels(result.data);
      } else {
        setError("Failed to load hotels");
      }
    } catch (err) {
      setError("An error occurred while loading hotels");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (searchFilters) => {
    setFilters(searchFilters);
    setLoading(true);

    try {
      const result = await hotelService.searchHotels(searchFilters);
      if (result.success) {
        setFilteredHotels(result.data);
      } else {
        setError("No hotels found matching your criteria");
      }
    } catch (err) {
      setError("An error occurred while searching hotels");
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (hotelId) => {
    navigate(`/hotel/${hotelId}`);
  };

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Find Your Perfect Hotel</h1>
        <p>Search and book hotels at the best prices</p>
      </div>

      <div className="container mt-5 pb-5">
        <div className="row">
          <div className="col-lg-3">
            <SearchFilter onSearch={handleSearch} />
          </div>

          <div className="col-lg-9">
            {error && <div className="alert alert-danger">{error}</div>}

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Loading hotels...</p>
              </div>
            ) : filteredHotels.length > 0 ? (
              <div className="row">
                {filteredHotels.map((hotel) => (
                  <div key={hotel.id} className="col-md-6 col-lg-4 mb-4">
                    <HotelCard
                      hotel={hotel}
                      onViewDetails={() => handleViewDetails(hotel.id)}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="alert alert-info text-center py-5">
                No hotels found. Try adjusting your search filters.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
