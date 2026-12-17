import { useEffect, useState } from "react";
import "../styles/StudentManagement.css";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  admissionNumber: "",
  gender: "",
  dateOfBirth: "",
  guardianName: "",
  guardianPhone: "",
  status: "Active",
};

export default function StudentManagement() {
  const [students, setStudents] = useState(() => {
    return JSON.parse(localStorage.getItem("zumaStudents") || "[]");
  });

  const [formData, setFormData] = useState(initialForm);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("zumaStudents", JSON.stringify(students));
  }, [students]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (["phone", "guardianPhone"].includes(name)) {
      if (!/^\d*$/.test(value) || value.length > 15) return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    const duplicateAdmission = students.some(
      (student) =>
        student.admissionNumber.toLowerCase() ===
          formData.admissionNumber.trim().toLowerCase() &&
        student.id !== editingId
    );

    const duplicateEmail = students.some(
      (student) =>
        student.email.toLowerCase() ===
          formData.email.trim().toLowerCase() &&
        student.id !== editingId
    );

    if (duplicateAdmission) {
      setMessage("This admission number already exists.");
      return;
    }

    if (duplicateEmail) {
      setMessage("This email address is already registered.");
      return;
    }

    if (editingId) {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === editingId
            ? {
                ...formData,
                id: editingId,
                fullName: formData.fullName.trim(),
                email: formData.email.trim().toLowerCase(),
                admissionNumber: formData.admissionNumber.trim(),
              }
            : student
        )
      );

      setMessage("Student record updated successfully.");
    } else {
      const newStudent = {
        ...formData,
        id: crypto.randomUUID(),
        fullName: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        admissionNumber: formData.admissionNumber.trim(),
        createdAt: new Date().toISOString(),
      };

      setStudents((prev) => [...prev, newStudent]);
      setMessage("Student registered successfully.");
    }

    setFormData(initialForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (student) => {
    setFormData({
      fullName: student.fullName,
      email: student.email,
      phone: student.phone,
      admissionNumber: student.admissionNumber,
      gender: student.gender,
      dateOfBirth: student.dateOfBirth,
      guardianName: student.guardianName,
      guardianPhone: student.guardianPhone,
      status: student.status,
    });

    setEditingId(student.id);
    setShowForm(true);
    setMessage("");
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student record?"
    );

    if (!confirmed) return;

    setStudents((prev) => prev.filter((student) => student.id !== id));
    setMessage("Student record deleted successfully.");
  };

  const handleCancel = () => {
    setFormData(initialForm);
    setEditingId(null);
    setShowForm(false);
    setMessage("");
  };

  const filteredStudents = students.filter((student) => {
    const search = searchTerm.toLowerCase();

    return (
      student.fullName.toLowerCase().includes(search) ||
      student.admissionNumber.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search)
    );
  });

  return (
    <section className="student-management">
      <div className="student-management-heading">
        <div>
          <span>STUDENT RECORDS</span>
          <h2>Student Management</h2>
          <p>Register and manage Zuma Crest Academy students.</p>
        </div>

        <button
          className="student-add-button"
          onClick={() => {
            handleCancel();
            setShowForm(true);
          }}
        >
          + Register Student
        </button>
      </div>

      {message && (
        <div className="student-message">
          {message}
        </div>
      )}

      <div className="student-summary">
        <div>
          <span>Total Students</span>
          <h3>{students.length}</h3>
        </div>

        <div>
          <span>Active Students</span>
          <h3>
            {students.filter((student) => student.status === "Active").length}
          </h3>
        </div>

        <div>
          <span>Inactive Students</span>
          <h3>
            {students.filter((student) => student.status === "Inactive").length}
          </h3>
        </div>
      </div>

      {showForm && (
        <div className="student-form-card">
          <div className="student-form-heading">
            <h3>{editingId ? "Update Student" : "Register New Student"}</h3>
            <button type="button" onClick={handleCancel}>
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="student-form-grid">
              <div className="student-form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="student-form-group">
                <label>Admission Number *</label>
                <input
                  type="text"
                  name="admissionNumber"
                  value={formData.admissionNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="student-form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="student-form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength="15"
                  required
                />
              </div>

              <div className="student-form-group">
                <label>Gender *</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              <div className="student-form-group">
                <label>Date of Birth *</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="student-form-group">
                <label>Guardian Name *</label>
                <input
                  type="text"
                  name="guardianName"
                  value={formData.guardianName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="student-form-group">
                <label>Guardian Phone *</label>
                <input
                  type="tel"
                  name="guardianPhone"
                  value={formData.guardianPhone}
                  onChange={handleChange}
                  maxLength="15"
                  required
                />
              </div>

              <div className="student-form-group">
                <label>Student Status *</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  required
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="student-form-actions">
              <button type="button" onClick={handleCancel}>
                Cancel
              </button>

              <button type="submit">
                {editingId ? "Save Changes" : "Register Student"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="student-table-card">
        <div className="student-table-heading">
          <div>
            <h3>All Students</h3>
            <p>View and manage registered student records.</p>
          </div>

          <input
            type="search"
            placeholder="Search name, admission number or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="student-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Admission No.</th>
                <th>Student Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Gender</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.admissionNumber}</td>
                    <td>{student.fullName}</td>
                    <td>{student.email}</td>
                    <td>{student.phone}</td>
                    <td>{student.gender}</td>
                    <td>
                      <span
                        className={`student-status ${
                          student.status === "Active" ? "active" : "inactive"
                        }`}
                      >
                        {student.status}
                      </span>
                    </td>
                    <td>
                      <div className="student-actions">
                        <button onClick={() => handleEdit(student)}>
                          Edit
                        </button>

                        <button onClick={() => handleDelete(student.id)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="student-empty">
                    {searchTerm
                      ? "No matching students found."
                      : "No students registered yet."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}