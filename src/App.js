import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import authService from "./services/authService";

// Auth Pages
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";

// User Pages
import Home from "./components/User/Home";
import HotelDetails from "./components/User/HotelDetails";
import Booking from "./components/User/Booking";
import BookingConfirmation from "./components/User/BookingConfirmation";
import MyBookings from "./components/User/MyBookings";

// Admin Pages
import AdminDashboard from "./components/Admin/AdminDashboard";

// Import CSS
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

// ProtectedRoute Component for User Routes
function ProtectedUserRoute({ children }) {
  const user = authService.getCurrentUser();
  if (!user) {
    return <Navigate to="/login" />;
  }
  if (user.role === "admin") {
    return <Navigate to="/admin-dashboard" />;
  }
  return children;
}

// ProtectedRoute Component for Admin Routes
function ProtectedAdminRoute({ children }) {
  const user = authService.getCurrentUser();
  if (!user || user.role !== "admin") {
    return <Navigate to="/login" />;
  }
  return children;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User Routes */}
        <Route
          path="/home"
          element={
            <ProtectedUserRoute>
              <Home />
            </ProtectedUserRoute>
          }
        />
        <Route
          path="/hotel/:hotelId"
          element={
            <ProtectedUserRoute>
              <HotelDetails />
            </ProtectedUserRoute>
          }
        />
        <Route
          path="/booking/:hotelId/:roomId"
          element={
            <ProtectedUserRoute>
              <Booking />
            </ProtectedUserRoute>
          }
        />
        <Route
          path="/booking-confirmation/:bookingId"
          element={
            <ProtectedUserRoute>
              <BookingConfirmation />
            </ProtectedUserRoute>
          }
        />
        <Route
          path="/my-bookings"
          element={
            <ProtectedUserRoute>
              <MyBookings />
            </ProtectedUserRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          }
        />

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
