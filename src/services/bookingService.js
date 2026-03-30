import { bookings, rooms } from "../utils/dummyData";

// Simulate API Delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class BookingService {
  async createBooking(bookingData) {
    await delay(800);

    // Validate room availability
    const room = rooms.find((r) => r.id === bookingData.roomId);
    if (!room || room.available <= 0) {
      return {
        success: false,
        message: "Room is not available for booking",
      };
    }

    // Calculate number of nights
    const checkIn = new Date(bookingData.checkInDate);
    const checkOut = new Date(bookingData.checkOutDate);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));

    if (nights <= 0) {
      return {
        success: false,
        message: "Check-out date must be after check-in date",
      };
    }

    // Calculate total price
    const totalPrice = room.price * nights;

    const booking = {
      id: bookings.length + 1,
      bookingId: `BK-${Date.now()}`,
      ...bookingData,
      roomCategory: room.category,
      totalPrice,
      nights,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    bookings.push(booking);

    // Reduce room availability
    room.available -= 1;

    return {
      success: true,
      data: booking,
      message: "Booking confirmed successfully",
    };
  }

  async getBookingById(bookingId) {
    await delay(500);

    const booking = bookings.find((b) => b.id === bookingId);
    if (booking) {
      return { success: true, data: booking };
    }

    return { success: false, message: "Booking not found" };
  }

  async getUserBookings(userId) {
    await delay(500);

    const userBookings = bookings.filter((b) => b.userId === userId);
    return { success: true, data: userBookings };
  }

  async cancelBooking(bookingId) {
    await delay(500);

    const booking = bookings.find((b) => b.id === bookingId);
    if (booking) {
      booking.status = "cancelled";

      // Restore room availability
      const room = rooms.find((r) => r.id === booking.roomId);
      if (room) {
        room.available += 1;
      }

      return {
        success: true,
        message: "Booking cancelled successfully",
      };
    }

    return { success: false, message: "Booking not found" };
  }

  async getAllBookings() {
    await delay(500);
    return { success: true, data: bookings };
  }

  async updateRoom(roomId, roomData) {
    await delay(500);

    const room = rooms.find((r) => r.id === roomId);
    if (room) {
      Object.assign(room, roomData);
      return {
        success: true,
        data: room,
        message: "Room updated successfully",
      };
    }

    return { success: false, message: "Room not found" };
  }

  async addRoom(roomData) {
    await delay(500);

    const newRoom = {
      id: Math.max(...rooms.map((r) => r.id), 0) + 1,
      ...roomData,
    };

    rooms.push(newRoom);
    return {
      success: true,
      data: newRoom,
      message: "Room added successfully",
    };
  }

  async deleteRoom(roomId) {
    await delay(500);

    const index = rooms.findIndex((r) => r.id === roomId);
    if (index !== -1) {
      rooms.splice(index, 1);
      return { success: true, message: "Room deleted successfully" };
    }

    return { success: false, message: "Room not found" };
  }

  async getAllRooms() {
    await delay(500);
    return { success: true, data: rooms };
  }
}

export default new BookingService();
