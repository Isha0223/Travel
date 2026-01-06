import React from "react";
import "./hotelstay.css";

const stays = [
  {
    id: 1,
    type: "Hotel",
    name: "Grand Palace Hotel",
    location: "Mumbai, India",
    price: 4200,
    rating: 4.5,
    image: "/images/hotel1.jpg",
    description: "Luxury hotel with sea view, pool & fine dining."
  },
  {
    id: 2,
    type: "Home Stay",
    name: "Green Valley Homestay",
    location: "Coorg, India",
    price: 2500,
    rating: 4.7,
    image: "/images/homestay1.jpg",
    description: "Peaceful homestay surrounded by nature."
  },
  {
    id: 3,
    type: "Resort",
    name: "Blue Lagoon Resort",
    location: "Goa, India",
    price: 6000,
    rating: 4.6,
    image: "/images/resort1.jpg",
    description: "Beachside resort with spa & water sports."
  },
  {
    id: 4,
    type: "Villa",
    name: "Hilltop Private Villa",
    location: "Manali, India",
    price: 7200,
    rating: 4.8,
    image: "/images/villa1.jpg",
    description: "Private villa with mountain views & fireplace."
  }
];

export default function HotelsHomeStay() {
  return (
    <div className="stay-page">
      <h2 className="page-title">🏨 Hotels & Home Stay</h2>

      <div className="stay-grid">
        {stays.map(stay => (
          <div key={stay.id} className="stay-card">
            <img src={stay.image} alt={stay.name} />

            <div className="stay-info">
              <span className="stay-type">{stay.type}</span>
              <h3>{stay.name}</h3>
              <p className="location">{stay.location}</p>
              <p className="desc">{stay.description}</p>

              <div className="stay-footer">
                <span className="price">₹ {stay.price}/night</span>
                <span className="rating">⭐ {stay.rating}</span>
              </div>

              <button className="book-btn">Book Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
