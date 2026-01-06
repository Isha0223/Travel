import { useState, useEffect } from "react";
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";
import { auth } from "../firebase";

export default function ForgotPassword() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [timer, setTimer] = useState(60);

  useEffect(() => {
    if (timer > 0) {
      const t = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [timer]);

  const sendOtp = async () => {
    window.recaptchaVerifier = new RecaptchaVerifier(
      "recaptcha",
      { size: "invisible" },
      auth
    );

    const result = await signInWithPhoneNumber(
      auth,
      phone,
      window.recaptchaVerifier
    );

    setConfirmation(result);
    setTimer(60);
  };

  const verifyOtp = async () => {
    const res = await confirmation.confirm(otp);
    const firebaseToken = await res.user.getIdToken();

    await fetch("http://localhost:5000/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firebaseToken,
        phone,
        newPassword: "newpassword123",
      }),
    });

    alert("Password reset successful");
  };

  return (
    <div>
      <h3>Forgot Password</h3>

      <input
        placeholder="+91XXXXXXXXXX"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <button onClick={sendOtp} disabled={timer > 0}>
        {timer > 0 ? `Resend in ${timer}s` : "Send OTP"}
      </button>

      <input
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />

      <button onClick={verifyOtp}>Verify OTP</button>

      <div id="recaptcha"></div>
    </div>
  );
}
