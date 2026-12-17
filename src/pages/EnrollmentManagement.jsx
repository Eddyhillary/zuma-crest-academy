import { useEffect, useState } from "react";
import "../styles/EnrollmentManagement.css";

export default function EnrollmentManagement() {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);

  const [formData, setFormData] = useState({
    studentId: "",
    classId: "",
    academicYear: "",
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    setStudents(JSON.parse(localStorage.getItem("zumaStudents") || "[]"));
    setClasses(JSON.parse(localStorage.getItem("zumaClasses") || "[]"));
    setEnrollments(
      JSON.parse(localStorage.getItem("zumaEnrollments") || "[]")
    );
  }, []);

  const saveEnrollments = (updated) => {
    setEnrollments(updated);
    localStorage.setItem("zumaEnrollments", JSON.stringify(updated));
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const student = students.find(
      (item) => String(item.id) === formData.studentId
    );

    const selectedClass = classes.find(
      (item) => String(item.id) === formData.classId
    );

    if (!student || !selectedClass) {
      alert("Please select a valid student and class.");
      return;
    }

    const alreadyEnrolled = enrollments.some(
      (item) =>
        String(item.studentId) === formData.studentId &&
        item.academicYear === formData.academicYear
    );

    if (alreadyEnrolled) {
      alert("This student already has an enrollment for this academic year.");
      return;
    }

    const newEnrollment = {
      id: Date.now(),
      studentId: student.id,
      studentName: student.fullName,
      admissionNumber: student.admissionNumber,
      classId: selectedClass.id,
      className: selectedClass.className,
      academicYear: formData.academicYear.trim(),
      dateEnrolled: new Date().toLocaleDateString(),
    };

    saveEnrollments([...enrollments, newEnrollment]);

    setFormData({
      studentId: "",
      classId: "",
      academicYear: "",
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Remove this student's class enrollment?")) {
      saveEnrollments(enrollments.filter((item) => item.id !== id));
    }
  };

  const filteredEnrollments = enrollments.filter((item) =>
    `${item.studentName} ${item.admissionNumber} ${item.className} ${item.academicYear}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="enrollment-management">
      <div className="enrollment-heading">
        <span>ACADEMIC MANAGEMENT</span>
        <h2>Student Class Enrollment</h2>
        <p>Assign registered students to their classes.</p>
      </div>

      <div className="enrollment-summary">
        <div className="enrollment-summary-card">
          <span>Total Enrollments</span>
          <h3>{enrollments.length}</h3>
        </div>

        <div className="enrollment-summary-card">
          <span>Registered Students</span>
          <h3>{students.length}</h3>
        </div>

        <div className="enrollment-summary-card">
          <span>Available Classes</span>
          <h3>{classes.length}</h3>
        </div>
      </div>

      <div className="enrollment-form-card">
        <h3>Assign Student to Class</h3>

        <form onSubmit={handleSubmit}>
          <div className="enrollment-form-grid">
            <div>
              <label>Select Student</label>
              <select
                name="studentId"
                value={formData.studentId}
                onChange={handleChange}
                required
              >
                <option value="">Choose Student</option>
                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.fullName} ({student.admissionNumber})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Select Class</label>
              <select
                name="classId"
                value={formData.classId}
                onChange={handleChange}
                required
              >
                <option value="">Choose Class</option>
                {classes.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.className}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Academic Year</label>
              <input
                type="text"
                name="academicYear"
                value={formData.academicYear}
                onChange={handleChange}
                placeholder="e.g. 2026/2027"
                required
              />
            </div>
          </div>

          <button type="submit" className="enrollment-submit-btn">
            Enroll Student
          </button>
        </form>
      </div>

      <div className="enrollment-list-card">
        <div className="enrollment-list-heading">
          <h3>Enrollment Records</h3>

          <input
            type="search"
            placeholder="Search student or class..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="enrollment-table-wrapper">
          <table className="enrollment-table">
            <thead>
              <tr>
                <th>Admission No.</th>
                <th>Student Name</th>
                <th>Class</th>
                <th>Academic Year</th>
                <th>Date Enrolled</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredEnrollments.length > 0 ? (
                filteredEnrollments.map((item) => (
                  <tr key={item.id}>
                    <td>{item.admissionNumber}</td>
                    <td>{item.studentName}</td>
                    <td>{item.className}</td>
                    <td>{item.academicYear}</td>
                    <td>{item.dateEnrolled}</td>
                    <td>
                      <button
                        className="enrollment-delete-btn"
                        onClick={() => handleDelete(item.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="enrollment-empty">
                    No enrollment records found.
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