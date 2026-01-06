import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import HomeSettings from "./HomeSettings";
import CurrencySelector from "./CurrencySelector";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [openDrawer, setOpenDrawer] = useState(false);
  const [openCurrency, setOpenCurrency] = useState(false);
  const [showTransport, setShowTransport] = useState(false);

  const transportRef = useRef(null);

  const isBookingPage = location.pathname.startsWith("/transport/");

  useEffect(() => {
    function handleOutsideClick(e) {
      if (
        transportRef.current &&
        !transportRef.current.contains(e.target)
      ) {
        setShowTransport(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    return () =>
      document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleTransportClick = () => {
    if (isBookingPage) return;
    setShowTransport(prev => !prev);
  };

  const handleSelect = (type) => {
    setShowTransport(false);
    navigate(`/transport/book/${type}`);
  };

  return (
    <>
      <header className="navbar">
        {/* 🔹 LEFT */}
        <div className="nav-left">
          <span className="nav-logo">🌍 Trip Planner</span>

          <span className="nav-link" onClick={() => navigate("/hotels")}>
             Hotels & Home
          </span>

          <span
            ref={transportRef}
            className={`nav-link transport-wrapper ${
              isBookingPage ? "disabled" : ""
            }`}
            onClick={handleTransportClick}
          >
            Transport ▾

            {showTransport && !isBookingPage && (
              <div className="transport-dropdown">
                <span onClick={() => handleSelect("flight")}>✈ Flights</span>
                <span onClick={() => handleSelect("train")}>🚆 Trains</span>
                <span onClick={() => handleSelect("bus")}>🚌 Buses</span>
                <span onClick={() => handleSelect("cab")}>🚕 Cabs</span>
              </div>
            )}
          </span>
        </div>

        {/* 🔹 RIGHT */}
        <div className="nav-right">
          <span
            className="nav-pill"
            onClick={() => navigate("/my-places")}
          >
            Activities
          </span>

          {/* 🌍 CURRENCY BUTTON */}
          <span
            className="nav-pill"
            onClick={(e) => {
              e.stopPropagation();
              setOpenCurrency(true);
            }}
            style={{ cursor: "pointer" }}
          >
            🇺🇸 Rs.
          </span>

          <span className="nav-link" onClick={() => navigate("/login")}>
            Sign in
          </span>

          <span
            className="nav-outline"
            onClick={() => navigate("/register")}
          >
            Create account
          </span>

          <span className="hamburger" onClick={() => setOpenDrawer(true)}>
            ☰
          </span>
        </div>
      </header>

      {/* 🔹 SETTINGS DRAWER */}
      {openDrawer && (
        <div
          className="drawer-overlay"
          onClick={() => setOpenDrawer(false)}
        >
          <div className="drawer" onClick={(e) => e.stopPropagation()}>
            <HomeSettings />
          </div>
        </div>
      )}

      {/* 🔹 CURRENCY DRAWER (❗ NO OUTSIDE CLOSE) */}
      {openCurrency && (
        <div className="drawer-overlay">
          <div
            className="drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <CurrencySelector
              onClose={() => setOpenCurrency(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}
