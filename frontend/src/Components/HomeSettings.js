import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../Services/api";
import ProfilePage from "./ProfilePage";
import CurrencySelector from "./CurrencySelector";
import "./HomeSettings.css";

export default function HomeSettings() {
  const [openSection, setOpenSection] = useState(null);
  const [currentView, setCurrentView] = useState("settings"); // settings | profile
  const [profileMode, setProfileMode] = useState("create"); // create | edit
  const [profileStep, setProfileStep] = useState("profile"); // profile | otp | reset
  const [showCurrency, setShowCurrency] = useState(false);

  const navigate = useNavigate();

  const toggle = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  /* 🔙 UNIFIED BACK LOGIC */
  const handleGlobalBack = () => {
    if (currentView === "profile") {
      if (profileStep !== "profile") {
        // If inside OTP or Reset, go back to Profile Form
        setProfileStep("profile");
      } else {
        // If already on Profile Form, go back to Settings Menu
        setCurrentView("settings");
      }
    } else {
      setCurrentView("settings");
    }
  };

  /* 🔴 LOGOUT */
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  /* ❌ DELETE ACCOUNT */
  const handleDeleteAccount = async () => {
    if (!window.confirm("Are you sure? This action cannot be undone.")) return;
    try {
      await API.delete("/auth/delete-account");
      localStorage.clear();
      navigate("/register");
    } catch (err) {
      alert("Failed to delete account");
    }
  };

  /* ✅ SUB-VIEW RENDERING (Profile Page) */
  if (currentView === "profile") {
    return (
      <div className="settings-container">
        {/* Universal Back Arrow for Profile Steps */}
        <div className="back-arrow" onClick={handleGlobalBack}>
          ← Back
        </div>

        <ProfilePage
          mode={profileMode}
          step={profileStep}
          setStep={setProfileStep}
        />
      </div>
    );
  }

  /* ✅ MAIN SETTINGS MENU */
  return (
    <div className="settings-container">
      <h2 className="settings-title">Settings</h2>

      {/* ACCOUNT SECTION */}
      <div className="settings-section">
        <div className="settings-heading" onClick={() => toggle("account")}>
          Account <span>{openSection === "account" ? "▲" : "▼"}</span>
        </div>

        {openSection === "account" && (
          <div className="settings-content">
            <div
              className="settings-item"
              onClick={() => {
                setProfileMode("create");
                setProfileStep("profile");
                setCurrentView("profile");
              }}
            >
              Create Profile
            </div>

            <div
              className="settings-item"
              onClick={() => {
                setProfileMode("edit");
                setProfileStep("profile");
                setCurrentView("profile");
              }}
            >
              Edit Profile
            </div>
          </div>
        )}
      </div>

      {/* PREFERENCES SECTION */}
      <div className="settings-section">
        <div className="settings-heading" onClick={() => toggle("preferences")}>
          Preferences <span>{openSection === "preferences" ? "▲" : "▼"}</span>
        </div>
        {openSection === "preferences" && (
          <div className="settings-content">
            <div className="settings-item" onClick={() => setShowCurrency(true)}>
              Currency Conversion
            </div>
            <div className="settings-item">Language (Coming Soon)</div>
          </div>
        )}
      </div>

      {/* HELP & SUPPORT SECTION */}
      <div className="settings-section">
        <div className="settings-heading" onClick={() => toggle("help")}>
          Help & Support <span>{openSection === "help" ? "▲" : "▼"}</span>
        </div>
        {openSection === "help" && (
          <div className="settings-content">
            <div className="settings-item">Help Center / FAQ</div>
            <div className="settings-item">Contact Support</div>
          </div>
        )}
      </div>

      {/* DANGER ZONE SECTION */}
      <div className="settings-section">
        <div className="settings-content">
          <div className="settings-item danger" onClick={handleLogout}>
            Logout
          </div>
          <div className="settings-item danger" onClick={handleDeleteAccount}>
            Delete Account
          </div>
        </div>
      </div>

      {/* CURRENCY SELECTOR MODAL */}
      {showCurrency && (
        <CurrencySelector onClose={() => setShowCurrency(false)} />
      )}
    </div>
  );
}