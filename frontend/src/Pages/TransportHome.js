import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function TransportHome() {
  const navigate = useNavigate();
  const [ setSelectedTransport] = useState(null);

  const transports = [
    { type: "flight", label: "Flight ✈️" },
    { type: "train", label: "Train 🚆" },
    { type: "bus", label: "Bus 🚌" },
    { type: "cab", label: "Cab 🚕" }
  ];

  const handleSelect = (type) => {
    setSelectedTransport(type);
    navigate("/transport/book", {
      state: { transportType: type }
    });
  };

  return (
    <div className="transport-page">
      <h2>Select Transport</h2>

      <div className="transport-grid">
        {transports.map(t => (
          <button
            key={t.type}
            onClick={() => handleSelect(t.type)}
            className="transport-card"
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
