import { useState } from "react";
import { Link } from "react-router-dom";
import BackToHome from "../components/BackToHome";
import "../styles/ForgotPassword.css";
import "../styles/BackToHome.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function ForgotPassword() {
  const [identifier, setIdentifier] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!identifier.trim()) {
      setError("Please enter your registered email address or username.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(
        `${API_URL}/api/auth/forgot-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            identifier: identifier.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to process your request.");
      }

      setMessage(
        "If your details belong to a registered account, password reset instructions will be sent to your registered email address."
      );

      setIdentifier("");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="forgot-page">
      <BackToHome />

      <div className="forgot-card">
        <img
          src="/Zuma-logo.png"
          alt="Zuma Crest Academy"
          className="forgot-logo"
        />

        <h1>Zuma Crest Academy</h1>

        <span className="forgot-subtitle">PASSWORD RECOVERY</span>

        <div className="forgot-heading">
          <h2>Forgot your password?</h2>

          <p>
            Enter your registered email address or username. We will
            send password reset instructions to the email address
            linked to your account.
          </p>
        </div>

        {error && <div className="forgot-error">{error}</div>}

        {message && <div className="forgot-success">{message}</div>}

        <form onSubmit={handleSubmit}>
          <label htmlFor="identifier">
            Email Address or Username
          </label>

          <input
            type="text"
            id="identifier"
            placeholder="Enter your email or username"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            autoComplete="username"
            required
          />

          <button type="submit" disabled={submitting}>
            {submitting ? "Processing..." : "Send Reset Instructions"}
          </button>
        </form>

        <Link to="/portal/login" className="forgot-back">
          ← Back to Login
        </Link>
      </div>
    </div>
  );
}
