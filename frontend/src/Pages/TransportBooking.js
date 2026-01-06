import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../Services/api";
import "./TransportBooking.css";

// Dummy data for simulation
const DUMMY_DATA = [
  { id: 1, from: "Bangalore", to: "Hubli", price: 850, time: "10:00 AM", available: "12 Seats", type: "train" },
  { id: 2, from: "Bangalore", to: "Hubli", price: 1200, time: "09:00 PM", available: "5 Seats", type: "train" },
  { id: 3, from: "Delhi", to: "Mumbai", price: 1250, time: "04:30 PM", available: "Available", type: "train" },
  { id: 4, from: "Chennai", to: "Bangalore", price: 500, time: "06:00 AM", available: "Full", type: "bus" },
];

export default function TransportBooking() {
  const { type } = useParams(); // 'train', 'bus', etc.
  const navigate = useNavigate();

  const [step, setStep] = useState("form");
  const [searchParams, setSearchParams] = useState({ from: "", to: "", date: "" });
  const [results, setResults] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [passenger, setPassenger] = useState({ name: "", age: "", gender: "Male" });

  /* ================= SEARCH LOGIC ================= */
  const handleSearch = () => {
    // Filter dummy data based on user input and transport type
    const filtered = DUMMY_DATA.filter(
      (item) =>
        item.from.toLowerCase() === searchParams.from.toLowerCase() &&
        item.to.toLowerCase() === searchParams.to.toLowerCase() &&
        item.type === type
    );
    setResults(filtered);
    setStep("results");
  };

  /* ================= BOOKING LOGIC ================= */
  const handleBook = (trip) => {
    setSelectedTrip(trip);
    setStep("passenger");
  };

  const handleConfirmBooking = async () => {
    try {
      await API.post("/bookings", {
        type,
        trip: selectedTrip,
        passenger
      });
      alert("Booking Successful 🎉");
      navigate("/");
    } catch (err) {
      alert("Booking failed (API Error)");
    }
  };

  return (
    <div className="transport-booking-page">
      <h2 style={{ textTransform: 'uppercase' }}>{type} Booking</h2>

      {/* ================= STEP 1: SEARCH FORM ================= */}
      {step === "form" && (
        <div className="booking-form">
          <input 
            placeholder="From (e.g. Bangalore)" 
            value={searchParams.from}
            onChange={(e) => setSearchParams({...searchParams, from: e.target.value})}
          />
          <input 
            placeholder="To (e.g. Hubli)" 
            value={searchParams.to}
            onChange={(e) => setSearchParams({...searchParams, to: e.target.value})}
          />
          <input 
            type="date" 
            onChange={(e) => setSearchParams({...searchParams, date: e.target.value})}
          />

          <select>
            <option>General</option>
            <option>Sleeper</option>
            <option>AC</option>
          </select>

          <button onClick={handleSearch}>Search {type}</button>
        </div>
      )}

      {/* ================= STEP 2: DYNAMIC RESULTS ================= */}
      {step === "results" && (
        <div className="results-page">
          <h3>Available {type}s for {searchParams.from} → {searchParams.to}</h3>

          {results.length > 0 ? (
            results.map((trip) => (
              <div key={trip.id} className="result-card" style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '10px', borderRadius: '8px' }}>
                <div style={{ flex: 1 }}>
                  <strong>{trip.from} → {trip.to}</strong>
                  <p>🕒 Time: {trip.time}</p>
                  <p>💰 Price: ₹{trip.price}</p>
                  <p style={{ color: trip.available === 'Full' ? 'red' : 'green' }}>
                    Status: {trip.available}
                  </p>
                </div>
                <button 
                  disabled={trip.available === 'Full'}
                  onClick={() => handleBook(trip)}
                >
                  {trip.available === 'Full' ? "Sold Out" : "Book Now"}
                </button>
              </div>
            ))
          ) : (
            <p>No {type}s found for this route. Try Bangalore to Hubli.</p>
          )}

          <button className="back-btn" onClick={() => setStep("form")}>← Back to Search</button>
        </div>
      )}

      {/* ================= STEP 3: PASSENGER DETAILS ================= */}
      {step === "passenger" && (
        <div className="booking-form">
          <h3>Passenger Details</h3>
          <div style={{ background: '#f0f0f0', padding: '10px', marginBottom: '15px', borderRadius: '5px' }}>
            <strong>Selected:</strong> {selectedTrip.from} to {selectedTrip.to} ({selectedTrip.time})
          </div>
          
          <input
            placeholder="Full Name"
            value={passenger.name}
            onChange={(e) => setPassenger({ ...passenger, name: e.target.value })}
          />
          <input
            placeholder="Age"
            type="number"
            value={passenger.age}
            onChange={(e) => setPassenger({ ...passenger, age: e.target.value })}
          />
          <select
            value={passenger.gender}
            onChange={(e) => setPassenger({ ...passenger, gender: e.target.value })}
          >
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <button onClick={handleConfirmBooking}>Confirm & Pay ₹{selectedTrip.price}</button>
          <button className="back-btn" onClick={() => setStep("results")}>← Back</button>
        </div>
      )}
    </div>
  );
}