import React, { useState, useContext } from "react";
import { CurrencyContext } from "../context/CurrencyContext";
import CurrencyList from "./CurrencyList";
import LanguageList from "./LanguageList";
import "./HomeDrawer.css";

export default function HomeDrawer({ open, onClose }) {
  const { selectedCountry } = useContext(CurrencyContext);
  const [view, setView] = useState("main");

  if (!open) return null;

  return (
    <>
      <div className="drawer-overlay" onClick={onClose}></div>

      <div className="drawer">
        <h3>Settings</h3>

        {view === "main" && (
          <>
            <button
              className="setting-item"
              onClick={() => setView("language")}
            >
              🌐 Language
            </button>

            <button
              className="setting-item"
              onClick={() => setView("currency")}
            >
              {selectedCountry.symbol} {selectedCountry.name}
            </button>
          </>
        )}

        {view === "currency" && <CurrencyList onClose={onClose} />}
        {view === "language" && <LanguageList onClose={onClose} />}
      </div>
    </>
  );
}
