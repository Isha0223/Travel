import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import "./HotelDetails.css";

/* =======================
   HOTEL DATA (INLINE)
======================= */
const hotels = [
  {
    id: 1,
    name: "Ocean View Hotel",
    city: "Goa",
    rating: 4.5,
    price: 4500,
    image:
      "https://images.unsplash.com/photo-1501117716987-c8e1ecb2100c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 2,
    name: "Mountain Home Stay",
    city: "Manali",
    rating: 4.2,
    price: 3200,
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 3,
    name: "Luxury Resort",
    city: "Goa",
    rating: 4.8,
    price: 7800,
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80"
  }
];

export default function HotelDetails() {
  const { id } = useParams();

  /* ✅ CORRECT WAY */
  const hotel = hotels.find(h => h.id === Number(id));

  const [selectedRoom, setSelectedRoom] = useState(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [nights, setNights] = useState(0);
  const [subtotal, setSubtotal] = useState(0);
  const [tax, setTax] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [error, setError] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  /* 🛏️ ROOMS */
  const rooms = hotel
    ? [
        { _id: "r1", name: "Standard Room", price: hotel.price, maxGuests: 2 },
        { _id: "r2", name: "Deluxe Room", price: hotel.price + 1200, maxGuests: 3 },
        { _id: "r3", name: "Suite", price: hotel.price + 2500, maxGuests: 4 }
      ]
    : [];

  /* PRICE CALCULATION */
  useEffect(() => {
    if (!selectedRoom || !checkIn || !checkOut) return;

    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff =
      Math.ceil((end - start) / (1000 * 60 * 60 * 24));

    if (diff <= 0) {
      setError("Checkout must be after check-in");
      return;
    }

    if (guests > selectedRoom.maxGuests) {
      setError(`Max ${selectedRoom.maxGuests} guests allowed`);
      return;
    }

    setError("");
    setNights(diff);

    const sub = diff * selectedRoom.price;
    const taxAmount = Math.round(sub * 0.12);

    setSubtotal(sub);
    setTax(taxAmount);
    setTotalPrice(sub + taxAmount);
  }, [selectedRoom, checkIn, checkOut, guests]);

  if (!hotel) {
    return <h2 style={{ textAlign: "center" }}>Hotel not found</h2>;
  }

  return (
    <div className="hotel-details">

      <img className="hero-image" src={hotel.image} alt={hotel.name} />

      <h2>{hotel.name}</h2>
      <p>📍 {hotel.city}</p>
      <p>⭐ {hotel.rating}</p>

      {/* ROOMS */}
      <h3>Select Room</h3>
      <div className="rooms">
        {rooms.map(room => (
          <div
            key={room._id}
            className={`room-card ${
              selectedRoom?._id === room._id ? "selected" : ""
            }`}
            onClick={() => {
              setSelectedRoom(room);
              setGuests(1);
            }}
          >
            <h4>{room.name}</h4>
            <p>₹{room.price} / night</p>
            <p>👤 Max {room.maxGuests}</p>
          </div>
        ))}
      </div>

      {/* DATES */}
      <h3>Select Dates</h3>
      <div className="dates">
        <input
          type="date"
          min={new Date().toISOString().split("T")[0]}
          onChange={e => setCheckIn(e.target.value)}
        />
        <input
          type="date"
          min={checkIn}
          onChange={e => setCheckOut(e.target.value)}
        />
      </div>

      {/* GUESTS */}
      {selectedRoom && (
        <>
          <h3>Guests</h3>
          <input
            type="number"
            min="1"
            max={selectedRoom.maxGuests}
            value={guests}
            onChange={e => setGuests(+e.target.value)}
          />
          {error && <p className="error">{error}</p>}
        </>
      )}

      {/* PRICE BREAKDOWN */}
      {totalPrice > 0 && !error && (
        <div className="price-box">
          <h3>Price Breakdown</h3>
          <p>{nights} nights × ₹{selectedRoom.price} = ₹{subtotal}</p>
          <p>Tax (12%) = ₹{tax}</p>
          <hr />
          <strong>Total: ₹{totalPrice}</strong>
        </div>
      )}

      <button
        className="book-btn"
        disabled={!totalPrice}
        onClick={() => setShowPopup(true)}
      >
        Book Now
      </button>

      {/* SUCCESS POPUP */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup">
            <h2>🎉 Booking Successful!</h2>
            <p>{hotel.name}</p>
            <p>{checkIn} → {checkOut}</p>
            <p>Total Paid: ₹{totalPrice}</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
