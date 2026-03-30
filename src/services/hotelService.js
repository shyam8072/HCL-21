import { hotels, rooms } from "../utils/dummyData";

// Simulate API Delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class HotelService {
  async getAllHotels() {
    await delay(800);
    return { success: true, data: hotels };
  }

  async getHotelById(id) {
    await delay(500);
    const hotel = hotels.find((h) => h.id === parseInt(id));
    if (hotel) {
      return { success: true, data: hotel };
    }
    return { success: false, message: "Hotel not found" };
  }

  async getHotelRooms(hotelId) {
    await delay(500);
    const hotelRooms = rooms.filter((r) => r.hotelId === parseInt(hotelId));
    if (hotelRooms.length > 0) {
      return { success: true, data: hotelRooms };
    }
    return { success: false, message: "No rooms found for this hotel" };
  }

  async searchHotels(filters) {
    await delay(600);

    let filtered = [...hotels];

    if (filters.location && filters.location.trim() !== "") {
      filtered = filtered.filter((h) =>
        h.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.minPrice || filters.maxPrice) {
      filtered = filtered.filter((hotel) => {
        const hotelRooms = rooms.filter((r) => r.hotelId === hotel.id);
        if (hotelRooms.length === 0) return false;

        const minRoomPrice = Math.min(...hotelRooms.map((r) => r.price));
        const maxRoomPrice = Math.max(...hotelRooms.map((r) => r.price));

        const minPrice = filters.minPrice || 0;
        const maxPrice = filters.maxPrice || Infinity;

        return minRoomPrice <= maxPrice && maxRoomPrice >= minPrice;
      });
    }

    if (filters.rating) {
      filtered = filtered.filter((h) => h.rating >= filters.rating);
    }

    return { success: true, data: filtered };
  }

  async filterRooms(hotelId, filters) {
    await delay(500);

    let filtered = rooms.filter((r) => r.hotelId === parseInt(hotelId));

    if (filters.category && filters.category !== "") {
      filtered = filtered.filter((r) => r.category === filters.category);
    }

    if (filters.minPrice || filters.maxPrice) {
      const minPrice = filters.minPrice || 0;
      const maxPrice = filters.maxPrice || Infinity;
      filtered = filtered.filter(
        (r) => r.price >= minPrice && r.price <= maxPrice
      );
    }

    if (filters.facilities && filters.facilities.length > 0) {
      filtered = filtered.filter((room) =>
        filters.facilities.some((facility) => room.facilities.includes(facility))
      );
    }

    if (filters.capacity) {
      filtered = filtered.filter((r) => r.capacity >= filters.capacity);
    }

    return { success: true, data: filtered };
  }

  async addHotel(hotelData) {
    await delay(500);

    const newHotel = {
      id: hotels.length + 1,
      ...hotelData,
    };

    hotels.push(newHotel);
    return { success: true, data: newHotel, message: "Hotel added successfully" };
  }

  async updateHotel(id, hotelData) {
    await delay(500);

    const index = hotels.findIndex((h) => h.id === id);
    if (index !== -1) {
      hotels[index] = { ...hotels[index], ...hotelData };
      return { success: true, data: hotels[index], message: "Hotel updated successfully" };
    }

    return { success: false, message: "Hotel not found" };
  }

  async deleteHotel(id) {
    await delay(500);

    const index = hotels.findIndex((h) => h.id === id);
    if (index !== -1) {
      hotels.splice(index, 1);
      return { success: true, message: "Hotel deleted successfully" };
    }

    return { success: false, message: "Hotel not found" };
  }
}

export default new HotelService();
