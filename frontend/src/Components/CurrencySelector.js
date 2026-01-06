import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CurrencyContext } from "../context/CurrencyContext";
import "./Currency.css";

export default function CurrencySelector({ onClose }) {
  const navigate = useNavigate();

  const {
    countries,
    selectedCountry,
    setSelectedCountry,
    amount,
    setAmount,
    convertedAmount,
    baseCurrency,
    setBaseCurrency
  } = useContext(CurrencyContext);

  return (
    <div className="currency-overlay" onClick={onClose}>
      <div className="drawer" onClick={(e) => e.stopPropagation()}>

        {/* HEADER */}
        <div className="drawer-header">
          <div
            className="back-arrow"
            onClick={() => {
              onClose();
              navigate("/");
            }}
          >
            ← Back
          </div>

          <h2>Currency Conversion</h2>

          {/* AMOUNT INPUT */}
          <div className="amount-box">
            <span>
              {baseCurrency === "INR" ? "₹" : selectedCountry.symbol}
            </span>
            <input
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          {/* RESULT */}
          <div className="result">
            {baseCurrency === "INR" ? (
              <>
                {amount} INR ={" "}
                <strong>
                  {selectedCountry.symbol} {convertedAmount}
                </strong>
              </>
            ) : (
              <>
                {amount} {selectedCountry.currency} ={" "}
                <strong>₹ {convertedAmount}</strong>
              </>
            )}
          </div>

          {/* SWAP */}
          <button
            className="swap-btn"
            onClick={() =>
              setBaseCurrency(baseCurrency === "INR" ? "FOREIGN" : "INR")
            }
          >
            ⇄ Swap
          </button>

          <p className="section-title">SELECT CURRENCY</p>

          {/* ✅ DROPDOWN (NO SCROLL CONTAINER) */}
          <select
            className="currency-dropdown"
            value={selectedCountry.code}
            onChange={(e) => {
              const selected = countries.find(
                (c) => c.code === e.target.value
              );
              setSelectedCountry(selected);
            }}
          >
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} — {c.name} ({c.currency})
              </option>
            ))}
          </select>
        </div>

        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
