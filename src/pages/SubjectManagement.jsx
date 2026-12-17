import { useEffect, useState } from "react";
import "../styles/SubjectManagement.css";

export default function SubjectManagement() {
  const [subjects, setSubjects] = useState([]);
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);

  const [formData, setFormData] = useState({
    subjectName: "",
    subjectCode: "",
    classId: "",
    teacherId: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setSubjects(JSON.parse(localStorage.getItem("zumaSubjects") || "[]"));
    setClasses(JSON.parse(localStorage.getItem("zumaClasses") || "[]"));
    setTeachers(JSON.parse(localStorage.getItem("zumaTeachers") || "[]"));
  }, []);

  const saveSubjects = (updatedSubjects) => {
    setSubjects(updatedSubjects);
    localStorage.setItem("zumaSubjects", JSON.stringify(updatedSubjects));
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subjectCode = formData.subjectCode.trim().toUpperCase();

    const duplicate = subjects.some(
      (subject) =>
        subject.subjectCode.toLowerCase() === subjectCode.toLowerCase() &&
        subject.id !== editingId
    );

    if (duplicate) {
      alert("This subject code already exists.");
      return;
    }

    const selectedClass = classes.find(
      (item) => String(item.id) === formData.classId
    );

    const selectedTeacher = teachers.find(
      (item) => String(item.id) === formData.teacherId
    );

    const subjectData = {
      id: editingId || Date.now(),
      subjectName: formData.subjectName.trim(),
      subjectCode,
      classId: formData.classId,
      className: selectedClass?.className || "",
      teacherId: formData.teacherId,
      teacherName: selectedTeacher?.fullName || "Not Assigned",
    };

    let updatedSubjects;

    if (editingId) {
      updatedSubjects = subjects.map((subject) =>
        subject.id === editingId ? subjectData : subject
      );
    } else {
      updatedSubjects = [...subjects, subjectData];
    }

    saveSubjects(updatedSubjects);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      subjectName: "",
      subjectCode: "",
      classId: "",
      teacherId: "",
    });
    setEditingId(null);
  };

  const handleEdit = (subject) => {
    setFormData({
      subjectName: subject.subjectName,
      subjectCode: subject.subjectCode,
      classId: String(subject.classId),
      teacherId: String(subject.teacherId || ""),
    });

    setEditingId(subject.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this subject?")) {
      saveSubjects(subjects.filter((subject) => subject.id !== id));
    }
  };

  const filteredSubjects = subjects.filter((subject) =>
    `${subject.subjectName} ${subject.subjectCode} ${subject.className} ${subject.teacherName}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="subject-management">
      <div className="subject-heading">
        <div>
          <span>ACADEMIC MANAGEMENT</span>
          <h2>Subject Management</h2>
          <p>Create and manage subjects offered in each class.</p>
        </div>
      </div>

      <div className="subject-summary">
        <div className="subject-summary-card">
          <span>Total Subjects</span>
          <h3>{subjects.length}</h3>
        </div>

        <div className="subject-summary-card">
          <span>Classes Available</span>
          <h3>{classes.length}</h3>
        </div>

        <div className="subject-summary-card">
          <span>Teachers Available</span>
          <h3>{teachers.length}</h3>
        </div>
      </div>

      <div className="subject-form-card">
        <h3>{editingId ? "Update Subject" : "Add New Subject"}</h3>

        <form onSubmit={handleSubmit}>
          <div className="subject-form-grid">
            <div>
              <label>Subject Name</label>
              <input
                type="text"
                name="subjectName"
                value={formData.subjectName}
                onChange={handleChange}
                placeholder="e.g. Mathematics"
                required
              />
            </div>

            <div>
              <label>Subject Code</label>
              <input
                type="text"
                name="subjectCode"
                value={formData.subjectCode}
                onChange={handleChange}
                placeholder="e.g. MTH101"
                required
              />
            </div>

            <div>
              <label>Assign to Class</label>
              <select
                name="classId"
                value={formData.classId}
                onChange={handleChange}
                required
              >
                <option value="">Select Class</option>
                {classes.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.className}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Assign Teacher</label>
              <select
                name="teacherId"
                value={formData.teacherId}
                onChange={handleChange}
              >
                <option value="">Not Assigned</option>
                {teachers.map((teacher) => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.fullName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="subject-form-actions">
            <button type="submit" className="subject-save-btn">
              {editingId ? "Update Subject" : "Add Subject"}
            </button>

            {editingId && (
              <button
                type="button"
                className="subject-cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="subject-list-card">
        <div className="subject-list-heading">
          <h3>Registered Subjects</h3>

          <input
            type="search"
            placeholder="Search subjects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="subject-table-wrapper">
          <table className="subject-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Code</th>
                <th>Class</th>
                <th>Teacher</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredSubjects.length > 0 ? (
                filteredSubjects.map((subject) => (
                  <tr key={subject.id}>
                    <td>{subject.subjectName}</td>
                    <td>{subject.subjectCode}</td>
                    <td>{subject.className}</td>
                    <td>{subject.teacherName}</td>
                    <td>
                      <button
                        className="subject-edit-btn"
                        onClick={() => handleEdit(subject)}
                      >
                        Edit
                      </button>

                      <button
                        className="subject-delete-btn"
                        onClick={() => handleDelete(subject.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="subject-empty">
                    No subjects found.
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