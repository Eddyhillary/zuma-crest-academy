import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

import "../styles/LoginPage.css";
import BackToHome from "../components/BackToHome";
import "../styles/BackToHome.css";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState(() => {
    return localStorage.getItem("zumaLastRegisteredUsername") || "";
  });

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    localStorage.removeItem("zumaLastRegisteredUsername");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!identifier.trim() || !password) {
      setError("Please enter your email or username and password.");
      return;
    }

    setSubmitting(true);

    try {
      const user = await login(identifier.trim(), password);

      if (user.role === "admin") {
        navigate("/portal/admin");
      } else if (user.role === "teacher") {
        navigate("/portal/teacher");
      } else if (user.role === "student") {
        navigate("/portal/student");
      } else {
        setError("Your account has an unrecognised role.");
      }
    } catch (err) {
      setError(
        err.message || "Unable to sign in. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <BackToHome />

      <div className="login-decoration login-decoration-one"></div>
      <div className="login-decoration login-decoration-two"></div>

      <div className="login-container">
        <div className="login-brand">
          <img
            src="/Zuma-logo.png"
            alt="Zuma Crest Academy Logo"
            className="login-logo"
          />

          <h1>Zuma Crest Academy</h1>
          <p>LEARN • EXCEL • LEAD</p>
        </div>

        <main className="login-card">
          <div className="login-heading">
            <span className="login-welcome">WELCOME BACK</span>

            <h2>Sign in to your account</h2>

            <p>
              Enter your login details to access the school portal.
            </p>
          </div>

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="login-input-group">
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
            </div>

            <div className="login-input-group">
              <label htmlFor="password">
                Password
              </label>

              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                  style={{
                    paddingRight: "48px",
                    width: "100%",
                  }}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  title={
                    showPassword ? "Hide password" : "Show password"
                  }
                  style={{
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
                  }}
                >
                  {showPassword ? (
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
                      <path d="M3 3l18 18" />
                      <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                      <path d="M9.9 5.2A11 11 0 0121 12a11 11 0 01-3.2 4.3" />
                      <path d="M6.2 6.2A11 11 0 003 12a11 11 0 0018 0" />
                    </svg>
                  ) : (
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
                      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="login-button"
              disabled={submitting}
            >
              {submitting ? "Signing in..." : "Sign In to Portal"}
              <span>→</span>
            </button>

            <div className="forgot-password-link">
              <Link to="/portal/forgot-password">
                Forgot Password?
              </Link>
            </div>

            <div className="login-register">
              <p>Don't have an account yet?</p>

              <Link to="/portal/register">
                Click to register→
              </Link>
            </div>
          </form>

          <p className="login-help">
            Having trouble accessing your account?
            <br />
            Contact the school administration for assistance.
          </p>
        </main>

        <footer className="login-footer">
          <p>© 2026 Zuma Crest Academy. All Rights Reserved.</p>
          <span>Maitama, Abuja, Nigeria</span>
        </footer>
      </div>
    </div>
  );
}