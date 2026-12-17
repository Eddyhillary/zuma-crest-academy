import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import "../styles/ResetPassword.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Password visibility button styling
  const eyeButtonStyle = {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    padding: "5px",
    color: "var(--primary-color)",
    display: "flex",
    alignItems: "center",
  };

  // Eye icon
  const EyeIcon = ({ visible }) => (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {visible ? (
        <>
          <path d="M3 3l18 18" />
          <path d="M10.6 10.6a2 2 0 002.8 2.8" />
          <path d="M9.9 5.2A11 11 0 0121 12a11 11 0 01-3.2 4.3" />
          <path d="M6.2 6.2A11 11 0 003 12a11 11 0 0018 0" />
        </>
      ) : (
        <>
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}
    </svg>
  );

  // Validate password
  const validatePassword = () => {
    if (!token) {
      return "Invalid or missing password reset link.";
    }

    if (password.length < 8) {
      return "Password must contain at least 8 characters.";
    }

    if (!/[A-Za-z]/.test(password)) {
      return "Password must contain at least one letter.";
    }

    if (!/[0-9]/.test(password)) {
      return "Password must contain at least one number.";
    }

    if (!/[^A-Za-z0-9]/.test(password)) {
      return "Password must contain at least one special character.";
    }

    if (password !== confirmPassword) {
      return "Your passwords do not match.";
    }

    return "";
  };

  // Handle password reset
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    const validationError = validatePassword();

    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Password reset failed.");
      }

      setMessage("Your password has been reset successfully.");

      setTimeout(() => {
        navigate("/portal/login");
      }, 2000);
    } catch (err) {
      setError(err.message || "Unable to reset password.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="reset-page">
      <main className="reset-card">
        {/* SCHOOL LOGO */}
        <img
          src="/Zuma-logo.png"
          alt="Zuma Crest Academy Logo"
          className="reset-logo"
        />

        <h1>Zuma Crest Academy</h1>

        <span className="reset-subtitle">ACCOUNT SECURITY</span>

        {/* PAGE HEADING */}
        <div className="reset-heading">
          <h2>Create a New Password</h2>

          <p>
            Choose a strong password to secure your school portal account.
          </p>
        </div>

        {/* ERROR AND SUCCESS MESSAGES */}
        {error && <div className="reset-error">{error}</div>}

        {message && <div className="reset-success">{message}</div>}

        {/* RESET PASSWORD FORM */}
        <form onSubmit={handleSubmit}>
          {/* NEW PASSWORD */}
          <label htmlFor="new-password">New Password</label>

          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              id="new-password"
              placeholder="Enter new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                paddingRight: "48px",
                width: "100%",
              }}
            />

            <button
              type="button"
              style={eyeButtonStyle}
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              title={showPassword ? "Hide password" : "Show password"}
            >
              <EyeIcon visible={showPassword} />
            </button>
          </div>

          {/* PASSWORD REQUIREMENTS */}
          <div className="password-rules">
            <p>Your password must contain:</p>

            <ul>
              <li>At least 8 characters</li>
              <li>At least one letter</li>
              <li>At least one number</li>
              <li>At least one special character</li>
            </ul>
          </div>

          {/* CONFIRM PASSWORD */}
          <label htmlFor="confirm-password">
            Confirm New Password
          </label>

          <div style={{ position: "relative" }}>
            <input
              type={showConfirmPassword ? "text" : "password"}
              id="confirm-password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              style={{
                paddingRight: "48px",
                width: "100%",
              }}
            />

            <button
              type="button"
              style={eyeButtonStyle}
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
              }
              title={
                showConfirmPassword ? "Hide password" : "Show password"
              }
            >
              <EyeIcon visible={showConfirmPassword} />
            </button>
          </div>

          {/* SUBMIT BUTTON */}
          <button type="submit" disabled={submitting || !token}>
            {submitting ? "Updating Password..." : "Reset Password"}
          </button>
        </form>

        {/* BACK TO LOGIN */}
        <Link to="/portal/login" className="reset-back">
          ← Back to Login
        </Link>
      </main>
    </div>
  );
}