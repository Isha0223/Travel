import { useState } from "react";
import "./ProfilePage.css";

export default function ProfilePage({
  mode = "create",
  step,
  setStep,
}) {
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");

  /* VISIBILITY */
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  /* FORM STATES */
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  /* IMAGE */
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 200 * 1024) {
      setError("Image must be under 200KB");
      return;
    }

    setImage(URL.createObjectURL(file));
    setError("");
  };

  /* FORGOT PASSWORD → SEND OTP */
  const sendOtp = () => {
    if (phone.length !== 10) {
      setError("Enter valid 10-digit mobile number");
      return;
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setStep("otp");
    setError("");

    console.log("Mock OTP:", code);
  };

  /* VERIFY OTP + RESET PASSWORD */
  const verifyAndSave = () => {
    if (otp !== generatedOtp) {
      setError("Invalid OTP");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    alert("Password Reset Successfully");

    /* Reset everything */
    setOtp("");
    setNewPassword("");
    setGeneratedOtp("");
    setStep("profile");
  };

  return (
    <div className="profile-scroll-area">

      {/* ================= PROFILE PHOTO ================= */}
      {step === "profile" && (
        <div className="profile-avatar">
          <img src={image || "https://via.placeholder.com/100"} alt="profile" />
          <label className="upload-btn">
            Change Photo
            <input type="file" hidden accept="image/*" onChange={handleImage} />
          </label>
        </div>
      )}

      {error && <p className="error-text">{error}</p>}

      {/* ================= PROFILE FORM ================= */}
      {step === "profile" && (
        <div className="profile-form">
          <h3 className="form-title">
            {mode === "create" ? "Create Profile" : "Edit Profile"}
          </h3>

          <div className="input-group">
            <label>Name</label>
            <input placeholder="Enter Name" />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input type="email" placeholder="Enter Email" />
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
                className="password-field"
              />
              <span
                className="eye-icon"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
            </div>
          </div>

          <div className="input-group">
            <label>Mobile Number</label>
            <input
              placeholder="10 digit mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <p className="forgot-password-link" onClick={sendOtp}>
            Forgot Password?
          </p>

          <button className="save-profile-btn">
            {mode === "create" ? "Save Profile" : "Update Profile"}
          </button>
        </div>
      )}

      {/* ================= OTP + NEW PASSWORD PAGE ================= */}
      {step === "otp" && (
        <div className="profile-form">
          <h3 className="form-title">Verify OTP</h3>
          <p className="subtitle">Sent to +91 {phone}</p>

          <div className="input-group">
            <input
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
          </div>

          {/* ✅ NEW PASSWORD BOX NOW VISIBLE HERE */}
          <div className="input-group">
            <label>New Password</label>
            <div className="password-input-wrapper">
              <input
                type={showNewPassword ? "text" : "password"}
                placeholder="Enter New Password"
                className="password-field"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <span
                className="eye-icon"
                onClick={() => setShowNewPassword(!showNewPassword)}
              >
                {showNewPassword ? "🙈" : "👁️"}
              </span>
            </div>
          </div>

          <button className="save-profile-btn" onClick={verifyAndSave}>
            Save New Password
          </button>
        </div>
      )}
    </div>
  );
}
