import { useEffect, useState } from "react";
import LogoutButton from "../components/LogoutButton";
import "../styles/TeacherDashboard.css";

function TeacherDashboard() {
  const [user] = useState(() => {
    return JSON.parse(localStorage.getItem("zumaUser")) || {};
  });

  const [teacher, setTeacher] = useState(null);
  const [activePage, setActivePage] = useState("Overview");

  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [results, setResults] = useState([]);

  const [selectedStudent, setSelectedStudent] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [caScore, setCaScore] = useState("");
  const [examScore, setExamScore] = useState("");
  const [term, setTerm] = useState("First Term");
  const [academicYear, setAcademicYear] = useState("2026/2027");

  const [message, setMessage] = useState("");

  useEffect(() => {
    loadTeacherData();
  }, []);

  function loadTeacherData() {
    const savedTeachers = JSON.parse(
      localStorage.getItem("zumaTeachers") || "[]"
    );

    const savedClasses = JSON.parse(
      localStorage.getItem("zumaClasses") || "[]"
    );

    const savedSubjects = JSON.parse(
      localStorage.getItem("zumaSubjects") || "[]"
    );

    const savedStudents = JSON.parse(
      localStorage.getItem("zumaStudents") || "[]"
    );

    const savedEnrollments = JSON.parse(
      localStorage.getItem("zumaEnrollments") || "[]"
    );

    const savedResults = JSON.parse(
      localStorage.getItem("zumaResults") || "[]"
    );

    const currentTeacher = savedTeachers.find(
      (item) =>
        item.email?.toLowerCase() === user.email?.toLowerCase()
    );

    if (!currentTeacher) {
      setTeacher(null);
      return;
    }

    setTeacher(currentTeacher);

    const teacherClasses = savedClasses.filter(
      (item) => String(item.classTeacherId) === String(currentTeacher.id)
    );

    const teacherSubjects = savedSubjects.filter(
      (item) => String(item.teacherId) === String(currentTeacher.id)
    );

    const teacherClassIds = teacherClasses.map((item) => String(item.id));

    const teacherSubjectClassIds = teacherSubjects.map((item) =>
      String(item.classId)
    );

    const allowedClassIds = [
      ...new Set([...teacherClassIds, ...teacherSubjectClassIds]),
    ];

    const teacherEnrollments = savedEnrollments.filter((item) =>
      allowedClassIds.includes(String(item.classId))
    );

    const teacherStudents = teacherEnrollments
      .map((enrollment) => {
        return savedStudents.find(
          (student) => String(student.id) === String(enrollment.studentId)
        );
      })
      .filter(Boolean);

    const teacherResults = savedResults.filter((result) =>
      teacherEnrollments.some(
        (enrollment) =>
          String(enrollment.studentId) === String(result.studentId) &&
          String(enrollment.classId) === String(result.classId)
      )
    );

    setClasses(
      savedClasses.filter((item) =>
        allowedClassIds.includes(String(item.id))
      )
    );

    setSubjects(teacherSubjects);
    setEnrollments(teacherEnrollments);
    setStudents(teacherStudents);
    setResults(teacherResults);
  }

  function getGrade(total) {
    if (total >= 70) return "A";
    if (total >= 60) return "B";
    if (total >= 50) return "C";
    if (total >= 45) return "D";
    if (total >= 40) return "E";
    return "F";
  }

  function handleRecordResult(e) {
    e.preventDefault();

    const ca = Number(caScore);
    const exam = Number(examScore);

    if (!selectedStudent || !selectedSubject || !caScore || !examScore) {
      setMessage("Please fill in every field.");
      return;
    }

    if (ca < 0 || ca > 40 || exam < 0 || exam > 60) {
      setMessage("CA must be 0–40 and Exam must be 0–60.");
      return;
    }

    const enrollment = enrollments.find(
      (item) => String(item.studentId) === String(selectedStudent)
    );

    const subject = subjects.find(
      (item) => String(item.id) === String(selectedSubject)
    );

    if (!enrollment || !subject) {
      setMessage("Invalid student or subject selection.");
      return;
    }

    if (String(enrollment.classId) !== String(subject.classId)) {
      setMessage("This subject is not assigned to the student's class.");
      return;
    }

    const total = ca + exam;

    const newResult = {
      id: Date.now(),
      studentId: enrollment.studentId,
      studentName: enrollment.studentName,
      admissionNumber: enrollment.admissionNumber,
      classId: enrollment.classId,
      className: enrollment.className,
      subjectId: subject.id,
      subjectName: subject.subjectName,
      caScore: ca,
      examScore: exam,
      total,
      grade: getGrade(total),
      term,
      academicYear,
      dateRecorded: new Date().toLocaleDateString(),
    };

    const savedResults = JSON.parse(
      localStorage.getItem("zumaResults") || "[]"
    );

    const existingIndex = savedResults.findIndex(
      (item) =>
        String(item.studentId) === String(newResult.studentId) &&
        String(item.subjectId) === String(newResult.subjectId) &&
        item.term === term &&
        item.academicYear === academicYear
    );

    if (existingIndex !== -1) {
      savedResults[existingIndex] = {
        ...savedResults[existingIndex],
        ...newResult,
        id: savedResults[existingIndex].id,
      };
    } else {
      savedResults.push(newResult);
    }

    localStorage.setItem("zumaResults", JSON.stringify(savedResults));

    setResults(
      savedResults.filter((result) =>
        enrollments.some(
          (item) =>
            String(item.studentId) === String(result.studentId) &&
            String(item.classId) === String(result.classId)
        )
      )
    );

    setSelectedStudent("");
    setSelectedSubject("");
    setCaScore("");
    setExamScore("");
    setMessage("Result saved successfully.");
  }

  const availableStudents = students.filter((student) =>
    enrollments.some(
      (item) => String(item.studentId) === String(student.id)
    )
  );

  const availableSubjects = subjects.filter((subject) => {
    if (!selectedStudent) return true;

    const enrollment = enrollments.find(
      (item) => String(item.studentId) === String(selectedStudent)
    );

    return enrollment && String(subject.classId) === String(enrollment.classId);
  });

  if (!teacher) {
    return (
      <div className="teacher-error">
        <h2>Teacher Profile Not Found</h2>
        <p>
          Your login email does not match a teacher record in the school
          management system.
        </p>
        <p>Please contact the school administrator.</p>
        <LogoutButton />
      </div>
    );
  }

  return (
    <div className="teacher-dashboard">
      <aside className="teacher-sidebar">
        <div className="teacher-profile">
          <div className="teacher-avatar">
            {teacher.fullName?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h3>{teacher.fullName}</h3>
            <p>Teacher</p>
          </div>
        </div>

        <div className="teacher-logout">
          <LogoutButton />
        </div>

        <nav className="teacher-navigation">
          {["Overview", "My Classes", "My Students", "My Subjects", "Results", "Record Scores"].map(
            (item) => (
              <button
                key={item}
                className={activePage === item ? "active" : ""}
                onClick={() => {
                  setActivePage(item);
                  setMessage("");
                }}
              >
                {item}
              </button>
            )
          )}
        </nav>
      </aside>

      <main className="teacher-main">
        <header className="teacher-topbar">
          <div>
            <h2>{activePage}</h2>
            <p>Zuma Crest Academy</p>
          </div>

          <div className="teacher-top-avatar">
            {teacher.fullName?.charAt(0).toUpperCase()}
          </div>
        </header>

        {activePage === "Overview" && (
          <section className="teacher-content">
            <div className="teacher-welcome">
              <h1>Welcome, {teacher.fullName}</h1>
              <p>
                Manage your assigned classes, students, subjects and
                examination results.
              </p>
            </div>

            <div className="teacher-statistics">
              <div className="teacher-stat-card">
                <h3>{classes.length}</h3>
                <p>Assigned Classes</p>
              </div>

              <div className="teacher-stat-card">
                <h3>{students.length}</h3>
                <p>My Students</p>
              </div>

              <div className="teacher-stat-card">
                <h3>{subjects.length}</h3>
                <p>My Subjects</p>
              </div>

              <div className="teacher-stat-card">
                <h3>{results.length}</h3>
                <p>Recorded Results</p>
              </div>
            </div>
          </section>
        )}

        {activePage === "My Classes" && (
          <section className="teacher-content">
            <h2>My Assigned Classes</h2>

            <div className="teacher-table-container">
              <table>
                <thead>
                  <tr>
                    <th>Class Name</th>
                    <th>Class Code</th>
                    <th>Grade Level</th>
                    <th>Academic Year</th>
                  </tr>
                </thead>

                <tbody>
                  {classes.map((item) => (
                    <tr key={item.id}>
                      <td>{item.className}</td>
                      <td>{item.classCode}</td>
                      <td>{item.gradeLevel}</td>
                      <td>{item.academicYear}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {classes.length === 0 && <p>No assigned classes found.</p>}
            </div>
          </section>
        )}

        {activePage === "My Students" && (
          <section className="teacher-content">
            <h2>Students in My Classes</h2>

            <div className="teacher-table-container">
              <table>
                <thead>
                  <tr>
                    <th>Admission Number</th>
                    <th>Student Name</th>
                    <th>Email</th>
                    <th>Class</th>
                  </tr>
                </thead>

                <tbody>
                  {enrollments.map((item) => {
                    const student = students.find(
                      (person) =>
                        String(person.id) === String(item.studentId)
                    );

                    if (!student) return null;

                    return (
                      <tr key={item.id}>
                        <td>{student.admissionNumber}</td>
                        <td>{student.fullName}</td>
                        <td>{student.email}</td>
                        <td>{item.className}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {students.length === 0 && <p>No students found.</p>}
            </div>
          </section>
        )}

        {activePage === "My Subjects" && (
          <section className="teacher-content">
            <h2>My Assigned Subjects</h2>

            <div className="teacher-table-container">
              <table>
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Subject Code</th>
                    <th>Class</th>
                  </tr>
                </thead>

                <tbody>
                  {subjects.map((item) => (
                    <tr key={item.id}>
                      <td>{item.subjectName}</td>
                      <td>{item.subjectCode}</td>
                      <td>
                        {classes.find(
                          (classItem) =>
                            String(classItem.id) === String(item.classId)
                        )?.className || "Assigned class"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {subjects.length === 0 && <p>No assigned subjects found.</p>}
            </div>
          </section>
        )}

        {activePage === "Results" && (
          <section className="teacher-content">
            <h2>Examination Results</h2>

            <div className="teacher-table-container">
              <table>
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Subject</th>
                    <th>CA</th>
                    <th>Exam</th>
                    <th>Total</th>
                    <th>Grade</th>
                    <th>Term</th>
                    <th>Year</th>
                  </tr>
                </thead>

                <tbody>
                  {results.map((item) => (
                    <tr key={item.id}>
                      <td>{item.studentName}</td>
                      <td>{item.subjectName}</td>
                      <td>{item.caScore}</td>
                      <td>{item.examScore}</td>
                      <td>{item.total}</td>
                      <td>{item.grade}</td>
                      <td>{item.term}</td>
                      <td>{item.academicYear}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {results.length === 0 && <p>No examination results found.</p>}
            </div>
          </section>
        )}

        {activePage === "Record Scores" && (
          <section className="teacher-content">
            <h2>Record Examination Scores</h2>

            <form className="teacher-result-form" onSubmit={handleRecordResult}>
              <label>Student</label>
              <select
                value={selectedStudent}
                onChange={(e) => {
                  setSelectedStudent(e.target.value);
                  setSelectedSubject("");
                }}
              >
                <option value="">Select Student</option>

                {availableStudents.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.fullName} - {item.admissionNumber}
                  </option>
                ))}
              </select>

              <label>Subject</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
              >
                <option value="">Select Subject</option>

                {availableSubjects.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.subjectName}
                  </option>
                ))}
              </select>

              <label>Continuous Assessment (0–40)</label>
              <input
                type="number"
                min="0"
                max="40"
                step="1"
                value={caScore}
                onChange={(e) => setCaScore(e.target.value)}
              />

              <label>Examination Score (0–60)</label>
              <input
                type="number"
                min="0"
                max="60"
                step="1"
                value={examScore}
                onChange={(e) => setExamScore(e.target.value)}
              />

              <label>Term</label>
              <select value={term} onChange={(e) => setTerm(e.target.value)}>
                <option>First Term</option>
                <option>Second Term</option>
                <option>Third Term</option>
              </select>

              <label>Academic Year</label>
              <input
                type="text"
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
              />

              <button type="submit">Save Result</button>

              {message && <p className="teacher-message">{message}</p>}
            </form>
          </section>
        )}
      </main>
    </div>
  );
}

export default TeacherDashboard;