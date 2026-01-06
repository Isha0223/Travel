import { useState } from "react";
import "./MyPlaces.css";

export default function MyPlaces() {
  const [places, setPlaces] = useState([]);
  const [placeName, setPlaceName] = useState("");

  const addPlace = () => {
    if (!placeName.trim()) return;

    setPlaces([
      ...places,
      { id: Date.now(), name: placeName }
    ]);
    setPlaceName("");
  };

  const deletePlace = (id) => {
    setPlaces(places.filter(p => p.id !== id));
  };

  return (
    <div className="myplaces-page">
      <h2>🏠 Activities</h2>

      {/* ADD PLACE */}
      <div className="add-place">
        <input
          placeholder="Enter Activity"
          value={placeName}
          onChange={(e) => setPlaceName(e.target.value)}
        />
        <button onClick={addPlace}>Add</button>
      </div>

      {/* PLACE LIST */}
      <div className="place-list">
        {places.map(place => (
          <div key={place.id} className="place-card">
            <span>{place.name}</span>
            <button onClick={() => deletePlace(place.id)}>
              ❌
            </button>
          </div>
        ))}

        {places.length === 0 && (
          <p className="empty">No activities added yet</p>
        )}
      </div>
    </div>
  );
}
