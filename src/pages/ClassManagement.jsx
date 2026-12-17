import { useEffect, useState } from "react";
import "../styles/ClassManagement.css";

const initialForm = {
  className: "",
  classCode: "",
  gradeLevel: "",
  academicYear: "",
  capacity: "",
  classTeacherId: "",
};

export default function ClassManagement() {
  const [classes, setClasses] = useState(() =>
    JSON.parse(localStorage.getItem("zumaClasses") || "[]")
  );

  const [teachers] = useState(() =>
    JSON.parse(localStorage.getItem("zumaTeachers") || "[]")
  );

  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("zumaClasses", JSON.stringify(classes));
  }, [classes]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "capacity" && !/^\d*$/.test(value)) {
      return;
    }

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const duplicate = classes.some(
      (item) =>
        item.id !== editingId &&
        item.classCode.toLowerCase() ===
          formData.classCode.trim().toLowerCase()
    );

    if (duplicate) {
      alert("This class code already exists.");
      return;
    }

    if (Number(formData.capacity) < 1) {
      alert("Class capacity must be at least 1.");
      return;
    }

    if (editingId) {
      setClasses((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? { ...formData, id: editingId }
            : item
        )
      );

      alert("Class updated successfully.");
    } else {
      setClasses((previous) => [
        ...previous,
        {
          ...formData,
          id: crypto.randomUUID(),
        },
      ]);

      alert("Class created successfully.");
    }

    setFormData(initialForm);
    setEditingId(null);
  };

  const handleEdit = (item) => {
    setFormData({
      className: item.className,
      classCode: item.classCode,
      gradeLevel: item.gradeLevel,
      academicYear: item.academicYear,
      capacity: item.capacity,
      classTeacherId: item.classTeacherId || "",
    });

    setEditingId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this class?")) {
      return;
    }

    setClasses((previous) => previous.filter((item) => item.id !== id));
  };

  const handleCancel = () => {
    setFormData(initialForm);
    setEditingId(null);
  };

  const getTeacherName = (teacherId) => {
    const teacher = teachers.find((item) => item.id === teacherId);
    return teacher ? teacher.fullName : "Not assigned";
  };

  const filteredClasses = classes.filter((item) =>
    `${item.className} ${item.classCode} ${item.gradeLevel} ${item.academicYear}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="class-management">
      <div className="class-heading">
        <div>
          <span>ACADEMIC ADMINISTRATION</span>
          <h2>Class Management</h2>
          <p>Create and manage school classes.</p>
        </div>

        <div className="class-total">
          <strong>{classes.length}</strong>
          <span>Total Classes</span>
        </div>
      </div>

      <div className="class-form">
        <h3>{editingId ? "Update Class" : "Create New Class"}</h3>

        <form onSubmit={handleSubmit}>
          <div className="class-form-grid">
            <label>
              Class Name
              <input
                type="text"
                name="className"
                value={formData.className}
                onChange={handleChange}
                placeholder="e.g. JSS 1A"
                required
              />
            </label>

            <label>
              Class Code
              <input
                type="text"
                name="classCode"
                value={formData.classCode}
                onChange={handleChange}
                placeholder="e.g. JSS1A"
                required
              />
            </label>

            <label>
              Grade Level
              <select
                name="gradeLevel"
                value={formData.gradeLevel}
                onChange={handleChange}
                required
              >
                <option value="">Select grade level</option>
                <option value="JSS 1">JSS 1</option>
                <option value="JSS 2">JSS 2</option>
                <option value="JSS 3">JSS 3</option>
                <option value="SS 1">SS 1</option>
                <option value="SS 2">SS 2</option>
                <option value="SS 3">SS 3</option>
              </select>
            </label>

            <label>
              Academic Year
              <input
                type="text"
                name="academicYear"
                value={formData.academicYear}
                onChange={handleChange}
                placeholder="e.g. 2026/2027"
                required
              />
            </label>

            <label>
              Class Capacity
              <input
                type="text"
                inputMode="numeric"
                name="capacity"
                value={formData.capacity}
                onChange={handleChange}
                placeholder="Maximum students"
                required
              />
            </label>

            <label>
              Class Teacher
              <select
                name="classTeacherId"
                value={formData.classTeacherId}
                onChange={handleChange}
              >
                <option value="">Select class teacher</option>

                {teachers.map((teacher) => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.fullName}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="class-form-actions">
            {editingId && (
              <button
                type="button"
                className="class-cancel"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}

            <button type="submit" className="class-submit">
              {editingId ? "Update Class" : "Create Class"}
            </button>
          </div>
        </form>
      </div>

      <div className="class-list">
        <div className="class-list-heading">
          <div>
            <h3>School Classes</h3>
            <p>View and manage all created classes.</p>
          </div>

          <input
            type="search"
            placeholder="Search classes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="class-table-wrapper">
          <table className="class-table">
            <thead>
              <tr>
                <th>Class Name</th>
                <th>Class Code</th>
                <th>Grade</th>
                <th>Academic Year</th>
                <th>Capacity</th>
                <th>Class Teacher</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredClasses.length > 0 ? (
                filteredClasses.map((item) => (
                  <tr key={item.id}>
                    <td>{item.className}</td>
                    <td>{item.classCode}</td>
                    <td>{item.gradeLevel}</td>
                    <td>{item.academicYear}</td>
                    <td>{item.capacity}</td>
                    <td>{getTeacherName(item.classTeacherId)}</td>
                    <td>
                      <div className="class-actions">
                        <button onClick={() => handleEdit(item)}>
                          Edit
                        </button>

                        <button onClick={() => handleDelete(item.id)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="class-empty">
                    No classes found.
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