import { useEffect, useState } from "react";

export default function AdminHotels() {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/hotels")
      .then(res => res.json())
      .then(setHotels);
  }, []);

  const remove = async (id) => {
    await fetch(`http://localhost:5000/api/admin/hotels/${id}`, {
      method: "DELETE"
    });
    setHotels(hotels.filter(h => h._id !== id));
  };

  return (
    <>
      <h2>Admin Hotels</h2>
      {hotels.map(h => (
        <div key={h._id}>
          <span>{h.name}</span>
          <button onClick={() => remove(h._id)}>Delete</button>
        </div>
      ))}
    </>
  );
}
