import React from "react";
import { Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { CurrencyProvider } from "./context/CurrencyContext";
import { LanguageProvider } from "./context/LanguageContext";

import Navbar from "./Components/Navbar";
import HomeSettings from "./Components/HomeSettings";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Profile from "./Pages/Profile";
import TripBuilder from "./Pages/TripBuilder";
import MyBookings from "./Pages/MyBookings";
import HotelsPage from "./Pages/HotelsPage";
import HotelDetails from "./Pages/HotelDetails";
import MyPlaces from "./Pages/MyPlaces";
import TransportHome from "./Pages/TransportHome";
import TransportBooking from "./Pages/TransportBooking";

export default function App() {
  return (
    <CurrencyProvider>
      <LanguageProvider>

        {/* ✅ NAVBAR ALWAYS */}
        <Navbar />

        {/* ✅ MAIN CONTENT */}
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} /> {/* Footer INSIDE Home */}
            <Route path="/homesettings" element={<HomeSettings />} />
            <Route path="/trip-builder" element={<TripBuilder />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/bookings" element={<MyBookings />} />
            <Route path="/hotels" element={<HotelsPage />} />
            <Route path="/hotels/:id" element={<HotelDetails />} />
            <Route path="/my-places" element={<MyPlaces />} />
            <Route path="/tranport-home" element={<TransportHome />} />
            <Route path="/transport/book/:type" element={<TransportBooking />} />
          </Routes>
        </div>

        {/* ❌ NO FOOTER HERE */}

      </LanguageProvider>
    </CurrencyProvider>
  );
}
