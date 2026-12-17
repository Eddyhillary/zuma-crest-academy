import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import BackToHome from "../components/BackToHome";
import "../styles/RegistrationPage.css";
import "../styles/BackToHome.css";

export default function RegistrationPage() {
  const navigate = useNavigate();

  const [role, setRole] = useState("student");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    guardianName: "",
    guardianPhone: "",
    employeeId: "",
    department: "",
    qualification: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [generatedUsername, setGeneratedUsername] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedValue =
      name === "phone" || name === "guardianPhone"
        ? value.replace(/\D/g, "").slice(0, 15)
        : value;

    setFormData((previousData) => ({
      ...previousData,
      [name]: updatedValue,
    }));
  };

  // GENERATE A UNIQUE USERNAME FROM FULL NAME
  const generateUsername = (fullName, users) => {
    const baseUsername = fullName
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ".")
      .replace(/^\.+|\.+$/g, "");

    let username = baseUsername;
    let number = 2;

    while (
      users.some(
        (user) => user.username?.toLowerCase() === username.toLowerCase(),
      )
    ) {
      username = `${baseUsername}${number}`;
      number++;
    }

    return username;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // CHECK REQUIRED FIELDS
    const requiredFields = [
      "fullName",
      "email",
      "phone",
      "gender",
      "password",
      "confirmPassword",
      ...(role === "student"
        ? ["dateOfBirth", "guardianName", "guardianPhone"]
        : ["employeeId", "department", "qualification"]),
    ];

    const emptyField = requiredFields.some(
      (field) => !formData[field] || !formData[field].trim(),
    );

    if (emptyField) {
      setError("Please fill in every required field.");
      return;
    }

    // EMAIL VALIDATION
    const email = formData.email.trim().toLowerCase();

    const emailPattern =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)+$/;

    if (!emailPattern.test(email)) {
      setError(
        "Invalid email format. Please enter a valid email address, e.g. example@gmail.com.",
      );
      return;
    }

    if (email.length > 254) {
      setError("Email address is too long.");
      return;
    }

    // CHECK PHONE NUMBERS
    if (!/^\d+$/.test(formData.phone)) {
      setError("Phone number must contain numbers only.");
      return;
    }

    if (role === "student" && !/^\d+$/.test(formData.guardianPhone)) {
      setError("Guardian's phone number must contain numbers only.");
      return;
    }

    // PASSWORD VALIDATION
    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (
      !/[A-Za-z]/.test(formData.password) ||
      !/[0-9]/.test(formData.password) ||
      !/[^A-Za-z0-9]/.test(formData.password)
    ) {
      setError(
        "Password must contain letters, numbers and special characters.",
      );
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("zumaMockUsers") || "[]");

    // CHECK FOR EXISTING EMAIL
    const emailExists = users.some(
      (user) => user.email?.toLowerCase() === email,
    );

    if (emailExists) {
      setError("An account with this email already exists.");
      return;
    }

    // GENERATE USERNAME
    const username = generateUsername(formData.fullName, users);

    // CREATE NEW USER
    const newUser = {
      id: Date.now(),
      fullName: formData.fullName.trim(),
      username,
      email,
      phone: formData.phone.trim(),
      gender: formData.gender,
      role,
      password: formData.password,

      ...(role === "student" && {
        dateOfBirth: formData.dateOfBirth,
        guardianName: formData.guardianName.trim(),
        guardianPhone: formData.guardianPhone.trim(),
      }),

      ...(role === "teacher" && {
        employeeId: formData.employeeId.trim(),
        department: formData.department.trim(),
        qualification: formData.qualification.trim(),
      }),
    };

    users.push(newUser);

    localStorage.setItem("zumaMockUsers", JSON.stringify(users));

    setGeneratedUsername(username);
    setShowSuccess(true);
  };

  // REUSABLE PASSWORD EYE BUTTON
  const PasswordEye = ({ visible, onClick }) => (
    <button
      type="button"
      onClick={onClick}
      aria-label={visible ? "Hide password" : "Show password"}
      title={visible ? "Hide password" : "Show password"}
      style={{
        position: "absolute",
        right: "12px",
        top: "50%",
        transform: "translateY(-50%)",
        border: "none",
        background: "transparent",
        cursor: "pointer",
        padding: "5px",
        color: "var(--primary-color)",
        display: "flex",
        alignItems: "center",
      }}
    >
      {visible ? (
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
          <path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 9 7 9 7a15.5 15.5 0 01-4 4.7" />
          <path d="M6.2 6.2C3.6 8 3 12 3 12s4 7 9 7a9.8 9.8 0 004.1-.9" />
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
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )}
    </button>
  );

  return (
    <div className="registration-page">
      <BackToHome />

      <div className="registration-container">
        <div className="registration-brand">
          <img src="/Zuma-logo.png" alt="Zuma Crest Academy" />
          <h1>Zuma Crest Academy</h1>
          <p>LEARN • EXCEL • LEAD</p>
        </div>

        <main className="registration-card">
          <div className="registration-heading">
            <span>APPLICATION PORTAL</span>
            <h2>New Registration</h2>
            <p>
              Complete the application form below to register for the Zuma Crest
              Academy portal.
            </p>
          </div>

          <div className="role-selection">
            <button
              type="button"
              className={role === "student" ? "selected" : ""}
              onClick={() => {
                setRole("student");
                setError("");
              }}
            >
              Student Application
            </button>

            <button
              type="button"
              className={role === "teacher" ? "selected" : ""}
              onClick={() => {
                setRole("teacher");
                setError("");
              }}
            >
              Teacher Application
            </button>
          </div>

          {error && <div className="registration-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <h3>Personal Information</h3>

            <div className="registration-grid">
              <div className="registration-field">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="registration-field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="example@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  onInvalid={(e) =>
                    e.currentTarget.setCustomValidity(
                      "Invalid email format. Please enter a valid email address, e.g. example@gmail.com.",
                    )
                  }
                  onInput={(e) => e.currentTarget.setCustomValidity("")}
                  autoComplete="email"
                  maxLength="254"
                  required
                />
              </div>

              <div className="registration-field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  inputMode="numeric"
                  maxLength="15"
                  required
                />
              </div>

              {/* DATE OF BIRTH IS FOR STUDENTS ONLY */}
              {role === "student" && (
                <div className="registration-field">
                  <label>Date of Birth</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    required
                  />
                </div>
              )}

              {/* GENDER IS REQUIRED FOR BOTH STUDENTS AND TEACHERS */}
              <div className="registration-field">
                <label>Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
            </div>

            {/* STUDENT GUARDIAN INFORMATION */}
            {role === "student" && (
              <>
                <h3>Guardian Information</h3>

                <div className="registration-grid">
                  <div className="registration-field">
                    <label>Guardian's Name</label>
                    <input
                      type="text"
                      name="guardianName"
                      placeholder="Enter guardian's name"
                      value={formData.guardianName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="registration-field">
                    <label>Guardian's Phone</label>
                    <input
                      type="tel"
                      name="guardianPhone"
                      placeholder="Enter guardian's phone"
                      value={formData.guardianPhone}
                      onChange={handleChange}
                      inputMode="numeric"
                      maxLength="15"
                      required
                    />
                  </div>
                </div>
              </>
            )}

            {/* TEACHER PROFESSIONAL INFORMATION */}
            {role === "teacher" && (
              <>
                <h3>Professional Information</h3>

                <div className="registration-grid">
                  <div className="registration-field">
                    <label>Employee ID</label>
                    <input
                      type="text"
                      name="employeeId"
                      placeholder="Enter employee ID"
                      value={formData.employeeId}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="registration-field">
                    <label>Department</label>
                    <input
                      type="text"
                      name="department"
                      placeholder="Enter department"
                      value={formData.department}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="registration-field">
                    <label>Qualification</label>
                    <input
                      type="text"
                      name="qualification"
                      placeholder="Enter qualification"
                      value={formData.qualification}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </>
            )}

            <h3>Account Security</h3>

            <div className="registration-grid">
              <div className="registration-field">
                <label>Password</label>

                <div style={{ position: "relative" }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="At least 8 characters (letters, numbers & symbols)"
                    value={formData.password}
                    onChange={handleChange}
                    style={{ paddingRight: "45px", width: "100%" }}
                    required
                  />

                  <PasswordEye
                    visible={showPassword}
                    onClick={() => setShowPassword(!showPassword)}
                  />
                </div>

                <small className="password-hint">
                  Minimum 8 characters, including letters, numbers and special
                  characters.
                </small>
              </div>

              <div className="registration-field">
                <label>Confirm Password</label>

                <div style={{ position: "relative" }}>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    style={{ paddingRight: "45px", width: "100%" }}
                    required
                  />

                  <PasswordEye
                    visible={showConfirmPassword}
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                  />
                </div>
              </div>
            </div>

            <button type="submit" className="registration-submit">
              Submit Application
              <span>→</span>
            </button>
          </form>

          <Link to="/portal/login" className="registration-back">
            Already registered? Sign in
          </Link>
        </main>

        <footer className="registration-footer">
          © 2026 Zuma Crest Academy. All Rights Reserved.
        </footer>
      </div>

      {/* REGISTRATION SUCCESS POPUP */}
      {showSuccess && (
        <div className="success-overlay">
          <div className="success-modal">
            <div className="success-icon">✓</div>

            <h2>Registration Successful!</h2>

            <p>
              Your account has been created successfully. Your institutional
              username is:
            </p>

            <h3 className="generated-username">{generatedUsername}</h3>

            <p>
              Please keep your username safe. You can use it or your email
              address to sign in.
            </p>

            <button
              onClick={() => {
                localStorage.setItem(
                  "zumaLastRegisteredUsername",
                  generatedUsername,
                );
                navigate("/portal/login");
              }}
            >
              Proceed to Login →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}