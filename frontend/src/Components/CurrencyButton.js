import React, { useState, useContext } from "react";
import { CurrencyContext } from "../context/CurrencyContext";
import CurrencySelector from "./CurrencySelector";
import "./Currency.css";

export default function CurrencyButton() {
  const [open, setOpen] = useState(false);
  const { selectedCountry } = useContext(CurrencyContext);

  return (
    <>
      <div className="currency-btn" onClick={() => setOpen(true)}>
        🌍 {selectedCountry.currency}
      </div>

      {open && <CurrencySelector onClose={() => setOpen(false)} />}
    </>
  );
}
