/* eslint-disable no-unused-vars */
import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import vacations from "../data/vacations";
import { CurrencyContext } from "../context/CurrencyContext";
import Footer from "../Components/Footer";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  const [dests, setDests] = useState([]);

  // Currency context (safe fallback)
  const currencyContext = useContext(CurrencyContext);
  const currency = currencyContext?.currency || "₹";
  const convert = currencyContext?.convert || ((p) => p);

  useEffect(() => {
    // TEMP DATA (backend not ready)
    setDests([
      { _id: 1, name: "Goa", country: "India", image: "/images/goa.jpg" },
      { _id: 2, name: "Manali", country: "India", image: "/images/manali.jpg" },
      { _id: 3, name: "Kerala", country: "India", image: "/images/kerala.jpg" },
      { _id: 4, name: "Bangalore", country: "India", image: "/images/bangalore.jpg" },
      { _id: 5, name: "Pune", country: "India", image: "/images/pune.jpg" },
      { _id: 6, name: "Mumbai", country: "India", image: "/images/mumbai.jpg" },
    ]);
  }, []);

  return (
    <>
      {/* HERO */}
      <section
        className="hero"
        style={{ backgroundImage: "url('/images/hero-travel.jpg')" }}
      >
        <div className="hero-overlay">
          <h1>Plan Your Perfect Trip 🌍</h1>
          <p>Travel smarter with global prices</p>
        </div>
      </section>
{/* VACATIONS */}
<section className="home-section">
  <h2 className="section-title">Vacation Trips</h2>

  <div id="vacationCarousel" className="carousel slide" data-bs-ride="carousel">
    <div className="carousel-inner">

      {/* SLIDE 1 */}
      <div className="carousel-item active">
        <div className="carousel-row">
          {vacations.slice(0, 3).map((trip) => (
            <div key={trip.id} className="carousel-col">
              <div className="carousel-card">
                <img
                  src={trip.image}
                  className="carousel-image"
                  alt={trip.title}
                />
                <div className="carousel-body">
                  <h3>{trip.title}</h3>
                  <p>{trip.location}</p>
                  <span className="price-text">₹ {trip.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SLIDE 2 */}
      <div className="carousel-item">
        <div className="carousel-row">
          {vacations.slice(3, 6).map((trip) => (
            <div key={trip.id} className="carousel-col">
              <div className="carousel-card">
                <img
                  src={trip.image}
                  className="carousel-image"
                  alt={trip.title}
                />
                <div className="carousel-body">
                  <h3>{trip.title}</h3>
                  <p>{trip.location}</p>
                  <span className="price-text">₹ {trip.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>

    <button
      className="carousel-control-prev"
      type="button"
      data-bs-target="#vacationCarousel"
      data-bs-slide="prev"
    >
      <span className="carousel-control-prev-icon" />
    </button>

    <button
      className="carousel-control-next"
      type="button"
      data-bs-target="#vacationCarousel"
      data-bs-slide="next"
    >
      <span className="carousel-control-next-icon" />
    </button>
  </div>
</section>


      <Footer />
    </>
  );
}
