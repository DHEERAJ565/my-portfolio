
import { useState } from "react";

import {
  FaArrowLeft,
  FaEnvelope,
  FaLock,
  FaShieldAlt
} from "react-icons/fa";

import "./AdminPasswordRecovery.css";

export default function AdminPasswordRecovery() {

  const API_URL = (
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000"
  ).replace(/\/$/, "");

  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const [resetToken, setResetToken] = useState("");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // ==========================================
  // API REQUEST
  // ==========================================

  async function apiRequest(endpoint, body) {

    const response = await fetch(
      `${API_URL}/api/auth/password/${endpoint}`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(body)
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Something went wrong."
      );
    }

    return result;
  }

  // ==========================================
  // SEND OTP
  // ==========================================

  async function handleSendOTP(event) {

    event.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {

      const result = await apiRequest(
        "forgot",
        { email }
      );

      setMessage(result.message);

      setStep(2);

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  }

  // ==========================================
  // VERIFY OTP
  // ==========================================

  async function handleVerifyOTP(event) {

    event.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {

      const result = await apiRequest(
        "verify",
        {
          email,
          otp
        }
      );

      setResetToken(result.resetToken);

      setMessage(result.message);

      setStep(3);

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  }

  // ==========================================
  // RESEND OTP
  // ==========================================

  async function handleResendOTP() {

    setLoading(true);
    setError("");
    setMessage("");

    try {

      const result = await apiRequest(
        "forgot",
        { email }
      );

      setMessage(
        result.message +
        " Check your inbox. A resend cooldown may apply."
      );

      setOtp("");

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  }

  // ==========================================
  // RESET PASSWORD
  // ==========================================

  async function handleResetPassword(event) {

    event.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {

      const result = await apiRequest(
        "reset",
        {
          email,
          resetToken,
          newPassword,
          confirmPassword
        }
      );

      setMessage(result.message);

      setStep(4);

      setNewPassword("");
      setConfirmPassword("");

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  }

  // ==========================================
  // MAIN UI
  // ==========================================

  return (

    <div className="recovery-page">

      <div className="recovery-card">

        <a
          href="/admin"
          className="recovery-back"
        >
          <FaArrowLeft />
          BACK TO LOGIN
        </a>

        <div className="recovery-icon">
          <FaShieldAlt />
        </div>

        <div className="recovery-label">
          ADMIN SECURITY SYSTEM
        </div>

        <h1>
          {step === 1 && "Forgot Password?"}
          {step === 2 && "Verify OTP"}
          {step === 3 && "New Password"}
          {step === 4 && "Password Updated"}
        </h1>

        <p className="recovery-description">

          {step === 1 &&
            "Enter your registered admin email to receive a verification code."
          }

          {step === 2 &&
            `Enter the six-digit verification code sent to ${email}.`
          }

          {step === 3 &&
            "Create a new secure password for your admin account."
          }

          {step === 4 &&
            "Your admin password has been changed successfully."
          }

        </p>

        {/* ERROR MESSAGE */}

        {error && (
          <div className="recovery-error">
            {error}
          </div>
        )}

        {/* SUCCESS MESSAGE */}

        {message && (
          <div className="recovery-message">
            {message}
          </div>
        )}

        {/* STEP 1: EMAIL */}

        {step === 1 && (

          <form onSubmit={handleSendOTP}>

            <label>
              REGISTERED EMAIL
            </label>

            <div className="recovery-input">

              <FaEnvelope />

              <input
                type="email"
                placeholder="Enter admin email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

            </div>

            <button
              type="submit"
              disabled={loading}
            >
              {loading ? "SENDING OTP..." : "SEND OTP →"}
            </button>

          </form>

        )}

        {/* STEP 2: VERIFY OTP */}

        {step === 2 && (

          <form onSubmit={handleVerifyOTP}>

            <label>
              SIX-DIGIT OTP
            </label>

            <div className="recovery-input">

              <FaShieldAlt />

              <input
                type="text"
                inputMode="numeric"
                placeholder="000000"
                value={otp}
                onChange={(e) =>
                  setOtp(
                    e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 6)
                  )
                }
                maxLength={6}
                required
              />

            </div>

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
            >
              {loading ? "VERIFYING..." : "VERIFY OTP →"}
            </button>

            <button
              type="button"
              className="recovery-secondary"
              onClick={handleResendOTP}
              disabled={loading}
            >
              RESEND OTP
            </button>

          </form>

        )}

        {/* STEP 3: NEW PASSWORD */}

        {step === 3 && (

          <form onSubmit={handleResetPassword}>

            <label>
              NEW PASSWORD
            </label>

            <div className="recovery-input">

              <FaLock />

              <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(e.target.value)
                }
                minLength={8}
                required
              />

            </div>

            <label>
              CONFIRM PASSWORD
            </label>

            <div className="recovery-input">

              <FaLock />

              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                minLength={8}
                required
              />

            </div>

            <button
              type="submit"
              disabled={loading}
            >
              {loading
                ? "UPDATING PASSWORD..."
                : "RESET PASSWORD →"}
            </button>

          </form>

        )}

        {/* STEP 4: SUCCESS */}

        {step === 4 && (

          <a
            href="/admin"
            className="recovery-login-button"
          >
            GO TO ADMIN LOGIN →
          </a>

        )}

        <div className="recovery-footer">
          DG / PORTFOLIO ADMIN SECURITY
        </div>

      </div>

    </div>

  );
}