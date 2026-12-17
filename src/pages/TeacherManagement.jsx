import { useEffect, useState } from "react";
import "../styles/TeacherManagement.css";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  employeeId: "",
  department: "",
  qualification: "",
  hireDate: "",
  status: "Active",
};

export default function TeacherManagement() {
  const [teachers, setTeachers] = useState(() => {
    return JSON.parse(localStorage.getItem("zumaTeachers") || "[]");
  });

  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("zumaTeachers", JSON.stringify(teachers));
  }, [teachers]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone" && !/^\d*$/.test(value)) return;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const duplicate = teachers.some(
      (teacher) =>
        teacher.id !== editingId &&
        (teacher.employeeId.toLowerCase() ===
          formData.employeeId.trim().toLowerCase() ||
          teacher.email.toLowerCase() === formData.email.trim().toLowerCase())
    );

    if (duplicate) {
      alert("This employee ID or email address already exists.");
      return;
    }

    if (editingId) {
      setTeachers((previous) =>
        previous.map((teacher) =>
          teacher.id === editingId
            ? { ...formData, id: editingId }
            : teacher
        )
      );

      alert("Teacher record updated successfully.");
    } else {
      const newTeacher = {
        ...formData,
        id: crypto.randomUUID(),
      };

      setTeachers((previous) => [...previous, newTeacher]);

      alert("Teacher registered successfully.");
    }

    setFormData(initialForm);
    setEditingId(null);
  };

  const handleEdit = (teacher) => {
    setFormData({
      fullName: teacher.fullName,
      email: teacher.email,
      phone: teacher.phone,
      employeeId: teacher.employeeId,
      department: teacher.department,
      qualification: teacher.qualification,
      hireDate: teacher.hireDate,
      status: teacher.status,
    });

    setEditingId(teacher.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this teacher?")) {
      return;
    }

    setTeachers((previous) =>
      previous.filter((teacher) => teacher.id !== id)
    );
  };

  const handleCancel = () => {
    setFormData(initialForm);
    setEditingId(null);
  };

  const filteredTeachers = teachers.filter((teacher) =>
    `${teacher.fullName} ${teacher.employeeId} ${teacher.email} ${teacher.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeTeachers = teachers.filter(
    (teacher) => teacher.status === "Active"
  ).length;

  return (
    <div className="teacher-management">
      <div className="teacher-heading">
        <div>
          <span>STAFF ADMINISTRATION</span>
          <h2>Teacher Management</h2>
          <p>Register and manage Zuma Crest Academy teachers.</p>
        </div>

        <div className="teacher-total">
          <strong>{teachers.length}</strong>
          <span>Total Teachers</span>
        </div>
      </div>

      <div className="teacher-summary">
        <div>
          <span>Total Teachers</span>
          <h3>{teachers.length}</h3>
        </div>

        <div>
          <span>Active Teachers</span>
          <h3>{activeTeachers}</h3>
        </div>

        <div>
          <span>Inactive Teachers</span>
          <h3>{teachers.length - activeTeachers}</h3>
        </div>
      </div>

      <form className="teacher-form" onSubmit={handleSubmit}>
        <h3>{editingId ? "Update Teacher" : "Register New Teacher"}</h3>

        <div className="teacher-form-grid">
          <label>
            Full Name
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter teacher's full name"
              required
            />
          </label>

          <label>
            Email Address
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email address"
              required
            />
          </label>

          <label>
            Phone Number
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              inputMode="numeric"
              maxLength="15"
              required
            />
          </label>

          <label>
            Employee ID
            <input
              type="text"
              name="employeeId"
              value={formData.employeeId}
              onChange={handleChange}
              placeholder="Enter employee ID"
              required
            />
          </label>

          <label>
            Department
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              placeholder="Enter department"
              required
            />
          </label>

          <label>
            Qualification
            <input
              type="text"
              name="qualification"
              value={formData.qualification}
              onChange={handleChange}
              placeholder="e.g. B.Ed, B.Sc, M.Ed"
              required
            />
          </label>

          <label>
            Date of Employment
            <input
              type="date"
              name="hireDate"
              value={formData.hireDate}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Employment Status
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </label>
        </div>

        <div className="teacher-form-actions">
          {editingId && (
            <button
              type="button"
              className="teacher-cancel"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}

          <button type="submit" className="teacher-submit">
            {editingId ? "Update Teacher" : "Register Teacher"}
          </button>
        </div>
      </form>

      <div className="teacher-list">
        <div className="teacher-list-heading">
          <div>
            <h3>Registered Teachers</h3>
            <p>View and manage all teacher records.</p>
          </div>

          <input
            type="search"
            placeholder="Search teachers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="teacher-table-wrapper">
          <table className="teacher-table">
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Teacher Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Department</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredTeachers.length > 0 ? (
                filteredTeachers.map((teacher) => (
                  <tr key={teacher.id}>
                    <td>{teacher.employeeId}</td>
                    <td>{teacher.fullName}</td>
                    <td>{teacher.email}</td>
                    <td>{teacher.phone}</td>
                    <td>{teacher.department}</td>
                    <td>
                      <span
                        className={`teacher-status ${teacher.status.toLowerCase()}`}
                      >
                        {teacher.status}
                      </span>
                    </td>
                    <td>
                      <div className="teacher-actions">
                        <button
                          type="button"
                          onClick={() => handleEdit(teacher)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(teacher.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="teacher-empty">
                    No teacher records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
