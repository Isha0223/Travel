import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Hotels.css";
/* =======================
   HOTEL DATA (30 ITEMS)
======================= */
const hotels = [
  {
    id: 1,
    name: "Ocean View Hotel",
    city: "Goa",
    price: 4500,
    rating: 4.5,
    type: "Hotel",
    image: "https://images.unsplash.com/photo-1501117716987-c8e1ecb2100c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Mountain Home Stay",
    city: "Manali",
    price: 3200,
    rating: 4.2,
    type: "Home",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Luxury Resort",
    city: "Goa",
    price: 7800,
    rating: 4.8,
    type: "Resort",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "City Comfort Inn",
    city: "Delhi",
    price: 3900,
    rating: 4.1,
    type: "Hotel",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Hilltop Cottage",
    city: "Ooty",
    price: 2800,
    rating: 4.3,
    type: "Home",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Royal Palace Resort",
    city: "Udaipur",
    price: 8200,
    rating: 4.9,
    type: "Resort",
    image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    name: "Beachside Stay",
    city: "Kovalam",
    price: 3600,
    rating: 4.4,
    type: "Home",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8,
    name: "Skyline Hotel",
    city: "Mumbai",
    price: 5600,
    rating: 4.6,
    type: "Hotel",
    image: "https://images.unsplash.com/photo-1506059612708-99d6c258160e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 9,
    name: "Forest Retreat",
    city: "Coorg",
    price: 4200,
    rating: 4.5,
    type: "Resort",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 10,
    name: "Desert View Camp",
    city: "Jaisalmer",
    price: 3000,
    rating: 4.0,
    type: "Home",
    image: "https://images.unsplash.com/photo-1519821172141-b5d8f6c28c7a?auto=format&fit=crop&w=800&q=80"
  },

  /* ----------- MORE (20) ----------- */

  {
    id: 11,
    name: "Lake View Resort",
    city: "Nainital",
    price: 5200,
    rating: 4.6,
    type: "Resort",
    image: "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 12,
    name: "Green Valley Stay",
    city: "Wayanad",
    price: 2900,
    rating: 4.3,
    type: "Home",
    image: "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 13,
    name: "Urban Nest Hotel",
    city: "Bangalore",
    price: 4100,
    rating: 4.2,
    type: "Hotel",
    image: "https://images.unsplash.com/photo-1551776235-dde6d4829808?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 14,
    name: "Sunset Cliff Resort",
    city: "Varkala",
    price: 6400,
    rating: 4.7,
    type: "Resort",
    image: "https://images.unsplash.com/photo-1541976076758-347942db1970?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 15,
    name: "Heritage Haveli",
    city: "Jaipur",
    price: 4800,
    rating: 4.4,
    type: "Hotel",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 16,
    name: "Riverfront Homestay",
    city: "Rishikesh",
    price: 2600,
    rating: 4.1,
    type: "Home",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 17,
    name: "Snow Peak Lodge",
    city: "Shimla",
    price: 3700,
    rating: 4.3,
    type: "Hotel",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 18,
    name: "Palm Grove Resort",
    city: "Alleppey",
    price: 7200,
    rating: 4.8,
    type: "Resort",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 19,
    name: "Quiet Countryside Stay",
    city: "Madikeri",
    price: 3100,
    rating: 4.2,
    type: "Home",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 20,
    name: "Business Class Hotel",
    city: "Hyderabad",
    price: 4600,
    rating: 4.4,
    type: "Hotel",
    image: "https://images.unsplash.com/photo-1521783593447-5702b9bfd267?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 21,
    name: "Island Breeze Resort",
    city: "Andaman",
    price: 8800,
    rating: 4.9,
    type: "Resort",
    image: "https://images.unsplash.com/photo-1500534314209-a26db0f5b2f3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 22,
    name: "Coffee Estate Stay",
    city: "Chikmagalur",
    price: 3400,
    rating: 4.5,
    type: "Home",
    image: "https://images.unsplash.com/photo-1464890100898-a385f744067f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 23,
    name: "Airport View Hotel",
    city: "Chennai",
    price: 4300,
    rating: 4.1,
    type: "Hotel",
    image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 24,
    name: "Eco Jungle Resort",
    city: "Thekkady",
    price: 6100,
    rating: 4.6,
    type: "Resort",
    image: "https://images.unsplash.com/photo-1512915922686-57c11dde9c6c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 25,
    name: "Budget City Stay",
    city: "Pune",
    price: 2200,
    rating: 4.0,
    type: "Home",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 26,
    name: "Luxury Business Suites",
    city: "Gurgaon",
    price: 6800,
    rating: 4.7,
    type: "Hotel",
    image: "https://images.unsplash.com/photo-1559599238-9a5a0b92b85a?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 27,
    name: "Cliffside Homestay",
    city: "Lonavala",
    price: 3500,
    rating: 4.4,
    type: "Home",
    image: "https://images.unsplash.com/photo-1475855581690-80accde3ae2b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 28,
    name: "Golden Sands Resort",
    city: "Puri",
    price: 5900,
    rating: 4.5,
    type: "Resort",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 29,
    name: "Central Plaza Hotel",
    city: "Kolkata",
    price: 4700,
    rating: 4.3,
    type: "Hotel",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 30,
    name: "Serene Farm Stay",
    city: "Nashik",
    price: 2700,
    rating: 4.2,
    type: "Home",
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80"
  }
];

/* =======================
   COMPONENT
======================= */
const cities = [
  "",
  "Goa",
  "Manali",
  "Delhi",
  "Mumbai",
  "Udaipur",
  "Ooty",
  "Coorg",
  "Jaisalmer",
];

/* =======================
   COMPONENT
======================= */
export default function HotelsPage() {
  const navigate = useNavigate();
  const [city, setCity] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const hotelsPerPage = 6;

  const filteredHotels = hotels.filter(
    (h) => city === "" || h.city === city
  );

  const indexOfLast = currentPage * hotelsPerPage;
  const indexOfFirst = indexOfLast - hotelsPerPage;
  const currentHotels = filteredHotels.slice(
    indexOfFirst,
    indexOfLast
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [city]);

  return (
    <div className="hotels-page">
      <h2>Hotels & Home Stays</h2>

      {/* ✅ CITY DROPDOWN */}
      <div className="city-dropdown">
        <select value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="">All Cities</option>
          {cities
            .filter((c) => c)
            .map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
        </select>
      </div>

      {/* HOTEL GRID */}
      <div className="hotel-grid">
        {currentHotels.map((hotel) => (
          <div
            key={hotel.id}
            className="hotel-card"
            onClick={() => navigate(`/hotels/${hotel.id}`)}
          >
          <img
  src={hotel.image}
  alt={hotel.name}
  onError={(e) => {
    e.target.outerHTML = `
      <div style="
        width:100%;
        height:200px;
        background:#e5e7eb;
        display:flex;
        align-items:center;
        justify-content:center;
        font-size:32px;
        font-weight:600;
        color:#6b7280;">
        ${hotel.name.charAt(0)}
      </div>
    `;
  }}
/>

            <h3>{hotel.name}</h3>
            <p>{hotel.city}</p>
            <p>⭐ {hotel.rating}</p>
            <p className="price">₹{hotel.price} / night</p>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      {filteredHotels.length > hotelsPerPage && (
        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            Prev
          </button>

          <span>Page {currentPage}</span>

          <button
            disabled={indexOfLast >= filteredHotels.length}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}