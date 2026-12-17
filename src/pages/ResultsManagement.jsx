import { useEffect, useState } from "react";
import "../styles/ResultsManagement.css";

export default function ResultsManagement() {
  const [enrollments, setEnrollments] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [results, setResults] = useState([]);

  const [formData, setFormData] = useState({
    enrollmentId: "",
    subjectId: "",
    term: "",
    caScore: "",
    examScore: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setEnrollments(
      JSON.parse(localStorage.getItem("zumaEnrollments") || "[]")
    );

    setSubjects(
      JSON.parse(localStorage.getItem("zumaSubjects") || "[]")
    );

    setResults(
      JSON.parse(localStorage.getItem("zumaResults") || "[]")
    );
  }, []);

  const saveResults = (updatedResults) => {
    setResults(updatedResults);
    localStorage.setItem("zumaResults", JSON.stringify(updatedResults));
  };

  const selectedEnrollment = enrollments.find(
    (item) => String(item.id) === formData.enrollmentId
  );

  const availableSubjects = selectedEnrollment
    ? subjects.filter(
        (subject) =>
          String(subject.classId) === String(selectedEnrollment.classId)
      )
    : [];

  const calculateGrade = (total) => {
    if (total >= 70) return "A";
    if (total >= 60) return "B";
    if (total >= 50) return "C";
    if (total >= 45) return "D";
    if (total >= 40) return "E";
    return "F";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
      ...(name === "enrollmentId" ? { subjectId: "" } : {}),
    });
  };

  const resetForm = () => {
    setFormData({
      enrollmentId: "",
      subjectId: "",
      term: "",
      caScore: "",
      examScore: "",
    });

    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const caScore = Number(formData.caScore);
    const examScore = Number(formData.examScore);

    if (
      !Number.isFinite(caScore) ||
      !Number.isFinite(examScore) ||
      caScore < 0 ||
      caScore > 40 ||
      examScore < 0 ||
      examScore > 60
    ) {
      alert("CA must be between 0 and 40, and Exam between 0 and 60.");
      return;
    }

    const enrollment = enrollments.find(
      (item) => String(item.id) === formData.enrollmentId
    );

    const subject = subjects.find(
      (item) => String(item.id) === formData.subjectId
    );

    if (!enrollment || !subject) {
      alert("Please select a valid student enrollment and subject.");
      return;
    }

    const duplicate = results.some(
      (result) =>
        String(result.studentId) === String(enrollment.studentId) &&
        String(result.subjectId) === String(subject.id) &&
        result.term === formData.term &&
        result.academicYear === enrollment.academicYear &&
        result.id !== editingId
    );

    if (duplicate) {
      alert("A result for this student, subject and term already exists.");
      return;
    }

    const total = caScore + examScore;

    const resultData = {
      id: editingId || Date.now(),
      enrollmentId: enrollment.id,
      studentId: enrollment.studentId,
      studentName: enrollment.studentName,
      admissionNumber: enrollment.admissionNumber,
      classId: enrollment.classId,
      className: enrollment.className,
      subjectId: subject.id,
      subjectName: subject.subjectName,
      subjectCode: subject.subjectCode,
      academicYear: enrollment.academicYear,
      term: formData.term,
      caScore,
      examScore,
      total,
      grade: calculateGrade(total),
    };

    let updatedResults;

    if (editingId) {
      updatedResults = results.map((result) =>
        result.id === editingId ? resultData : result
      );
    } else {
      updatedResults = [...results, resultData];
    }

    saveResults(updatedResults);
    resetForm();
  };

  const handleEdit = (result) => {
    setFormData({
      enrollmentId: String(result.enrollmentId),
      subjectId: String(result.subjectId),
      term: result.term,
      caScore: String(result.caScore),
      examScore: String(result.examScore),
    });

    setEditingId(result.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this result?")) {
      saveResults(results.filter((result) => result.id !== id));
    }
  };

  const filteredResults = results.filter((result) =>
    `${result.studentName} ${result.admissionNumber} ${result.subjectName} ${result.className} ${result.term} ${result.academicYear}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="results-management">

      <div className="results-heading">
        <span>ACADEMIC MANAGEMENT</span>
        <h2>Results Management</h2>
        <p>Record and manage students' academic performance.</p>
      </div>

      <div className="results-summary">

        <div className="results-summary-card">
          <span>Total Results</span>
          <h3>{results.length}</h3>
        </div>

        <div className="results-summary-card">
          <span>Enrolled Students</span>
          <h3>{enrollments.length}</h3>
        </div>

        <div className="results-summary-card">
          <span>Available Subjects</span>
          <h3>{subjects.length}</h3>
        </div>

      </div>

      <div className="results-form-card">

        <h3>{editingId ? "Update Result" : "Record Student Result"}</h3>

        <form onSubmit={handleSubmit}>

          <div className="results-form-grid">

            <div>
              <label>Student / Enrollment</label>

              <select
                name="enrollmentId"
                value={formData.enrollmentId}
                onChange={handleChange}
                required
              >
                <option value="">Select Student</option>

                {enrollments.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.studentName} - {item.admissionNumber} ({item.className})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Subject</label>

              <select
                name="subjectId"
                value={formData.subjectId}
                onChange={handleChange}
                required
                disabled={!selectedEnrollment}
              >
                <option value="">Select Subject</option>

                {availableSubjects.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.subjectName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Term</label>

              <select
                name="term"
                value={formData.term}
                onChange={handleChange}
                required
              >
                <option value="">Select Term</option>
                <option value="First Term">First Term</option>
                <option value="Second Term">Second Term</option>
                <option value="Third Term">Third Term</option>
              </select>
            </div>

            <div>
              <label>CA Score (Maximum 40)</label>

              <input
                type="number"
                name="caScore"
                min="0"
                max="40"
                step="1"
                value={formData.caScore}
                onChange={handleChange}
                placeholder="Enter CA score"
                required
              />
            </div>

            <div>
              <label>Examination Score (Maximum 60)</label>

              <input
                type="number"
                name="examScore"
                min="0"
                max="60"
                step="1"
                value={formData.examScore}
                onChange={handleChange}
                placeholder="Enter examination score"
                required
              />
            </div>

          </div>

          {formData.caScore !== "" && formData.examScore !== "" && (
            <div className="results-preview">
              <span>
                Total Score:{" "}
                {Number(formData.caScore) + Number(formData.examScore)} / 100
              </span>

              <span>
                Grade:{" "}
                {calculateGrade(
                  Number(formData.caScore) + Number(formData.examScore)
                )}
              </span>
            </div>
          )}

          <div className="results-form-actions">

            <button type="submit" className="results-save-btn">
              {editingId ? "Update Result" : "Save Result"}
            </button>

            {editingId && (
              <button
                type="button"
                className="results-cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}

          </div>

        </form>

      </div>

      <div className="results-list-card">

        <div className="results-list-heading">
          <h3>Recorded Results</h3>

          <input
            type="search"
            placeholder="Search student or subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="results-table-wrapper">

          <table className="results-table">

            <thead>
              <tr>
                <th>Admission No.</th>
                <th>Student</th>
                <th>Class</th>
                <th>Subject</th>
                <th>Term</th>
                <th>CA</th>
                <th>Exam</th>
                <th>Total</th>
                <th>Grade</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredResults.length > 0 ? (
                filteredResults.map((result) => (
                  <tr key={result.id}>
                    <td>{result.admissionNumber}</td>
                    <td>{result.studentName}</td>
                    <td>{result.className}</td>
                    <td>{result.subjectName}</td>
                    <td>{result.term}</td>
                    <td>{result.caScore}</td>
                    <td>{result.examScore}</td>
                    <td>{result.total}</td>
                    <td>
                      <strong className={`result-grade grade-${result.grade}`}>
                        {result.grade}
                      </strong>
                    </td>
                    <td>
                      <button
                        className="results-edit-btn"
                        onClick={() => handleEdit(result)}
                      >
                        Edit
                      </button>

                      <button
                        className="results-delete-btn"
                        onClick={() => handleDelete(result.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10" className="results-empty">
                    No results found.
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