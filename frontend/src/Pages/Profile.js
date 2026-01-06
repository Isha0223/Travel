import React, { useEffect, useState } from "react";
import API from "../Services/api";
import "./Profile.css";

export default function Profile() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/auth/me");

        setName(res.data.name || "");
        setPhone(res.data.phone || "");

        if (res.data.photoUrl) {
          // ✅ Works for local uploads OR cloud URLs
          if (res.data.photoUrl.startsWith("http")) {
            setPreview(res.data.photoUrl);
          } else {
            const baseUrl =
              import.meta.env.VITE_API_URL?.replace("/api", "") ||
              "http://localhost:5000";
            setPreview(`${baseUrl}${res.data.photoUrl}`);
          }
        }
      } catch (err) {
        console.error("Failed to load profile", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPhoto(file);

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    // 🔥 cleanup
    return () => URL.revokeObjectURL(objectUrl);
  };

  const updateProfile = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("phone", phone);
    if (photo) formData.append("photo", photo);

    try {
      await API.put("/auth/me", formData);
      alert("Profile updated successfully");
    } catch (err) {
      alert("Profile update failed");
      console.error(err);
    }
  };

  if (loading) return <div className="loading">Loading Profile...</div>;

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>My Profile</h2>

        {/* ================= AVATAR ================= */}
        <div className="avatar-section">
          <div className="avatar-wrapper">
            <img
              src={preview || "https://via.placeholder.com/120"}
              alt="Profile"
              className="avatar"
            />
          </div>

          <label className="upload-btn">
            Change Photo
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handlePhoto}
            />
          </label>
        </div>

        {/* ================= FORM ================= */}
        <form onSubmit={updateProfile} className="profile-form">
          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="input-group">
            <label>Phone Number</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone"
            />
          </div>

          <button type="submit" className="save-btn">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
