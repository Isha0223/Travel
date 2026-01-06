import { useContext } from "react";
import { CurrencyContext } from "../context/CurrencyContext";

/* ✅ SAFE flag helper */
const flag = (code = "") => {
  if (!code || code.length !== 2) return "🏳️";
  return code
    .toUpperCase()
    .replace(/./g, char =>
      String.fromCodePoint(127397 + char.charCodeAt())
    );
};

export default function CurrencyList({ onClose }) {
  const { countries, setSelectedCountry } = useContext(CurrencyContext);

  if (!countries || !countries.length) return null;

  return (
    <>
      {countries.map(c => (
        <button
          key={c.code}
          className="setting-item"
          onClick={() => {
            setSelectedCountry(c);
            if (onClose) onClose();
          }}
        >
          <span style={{ fontSize: "18px" }}>{flag(c.code)}</span>
          <span>
            {c.name} ({c.currency})
          </span>
        </button>
      ))}
    </>
  );
}
