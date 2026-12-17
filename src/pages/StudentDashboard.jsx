import { useEffect, useState } from "react";
import LogoutButton from "../components/LogoutButton";
import "../styles/StudentDashboard.css";

function StudentDashboard() {
  const [user] = useState(() => {
    return JSON.parse(localStorage.getItem("zumaUser")) || {};
  });

  const [student, setStudent] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [results, setResults] = useState([]);
  const [activePage, setActivePage] = useState("Overview");

  useEffect(() => {
    loadStudentData();
  }, []);

  function loadStudentData() {
    const savedStudents = JSON.parse(
      localStorage.getItem("zumaStudents") || "[]"
    );

    const savedEnrollments = JSON.parse(
      localStorage.getItem("zumaEnrollments") || "[]"
    );

    const savedClasses = JSON.parse(
      localStorage.getItem("zumaClasses") || "[]"
    );

    const savedSubjects = JSON.parse(
      localStorage.getItem("zumaSubjects") || "[]"
    );

    const savedResults = JSON.parse(
      localStorage.getItem("zumaResults") || "[]"
    );

    // Find the student using the registered email address.
    const currentStudent = savedStudents.find(
      (item) =>
        item.email?.toLowerCase() === user.email?.toLowerCase()
    );

    if (!currentStudent) {
      setStudent(null);
      return;
    }

    setStudent(currentStudent);

    // Find this student's enrollment.
    const studentEnrollment = savedEnrollments.find(
      (item) =>
        String(item.studentId) === String(currentStudent.id)
    );

    setEnrollment(studentEnrollment || null);

    if (!studentEnrollment) {
      setSubjects([]);
      setResults([]);
      return;
    }

    // Find subjects assigned to the student's class.
    const studentSubjects = savedSubjects.filter(
      (item) =>
        String(item.classId) === String(studentEnrollment.classId)
    );

    setSubjects(studentSubjects);

    // Find only this student's examination results.
    const studentResults = savedResults.filter(
      (item) =>
        String(item.studentId) === String(currentStudent.id) &&
        String(item.classId) === String(studentEnrollment.classId)
    );

    setResults(studentResults);

    // Find the student's current class.
    const studentClass = savedClasses.find(
      (item) =>
        String(item.id) === String(studentEnrollment.classId)
    );

    if (studentClass) {
      setEnrollment({
        ...studentEnrollment,
        className: studentClass.className,
      });
    }
  }

  const studentName = student?.fullName || user.fullName || "Student";

  if (!student) {
    return (
      <div className="student-error">
        <h2>Student Profile Not Found</h2>

        <p>
          Your login email does not match a student record in the
          school management system.
        </p>

        <p>Please contact the school administrator.</p>

        <LogoutButton />
      </div>
    );
  }

  return (
    <div className="student-dashboard">
      {/* SIDEBAR */}
      <aside className="student-sidebar">
        <div className="student-profile">
          <div className="student-avatar">
            {studentName.charAt(0).toUpperCase()}
          </div>

          <div>
            <h3>{studentName}</h3>
            <p>Student</p>
          </div>
        </div>

        <div className="student-logout">
          <LogoutButton />
        </div>

        <nav className="student-navigation">
          {[
            "Overview",
            "My Profile",
            "My Class",
            "My Subjects",
            "My Results",
          ].map((item) => (
            <button
              key={item}
              className={activePage === item ? "active" : ""}
              onClick={() => setActivePage(item)}
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="student-main">
        <header className="student-topbar">
          <div>
            <h2>{activePage}</h2>
            <p>Zuma Crest Academy</p>
          </div>

          <div className="student-top-avatar">
            {studentName.charAt(0).toUpperCase()}
          </div>
        </header>

        {/* OVERVIEW */}
        {activePage === "Overview" && (
          <section className="student-content">
            <div className="student-welcome">
              <h1>Welcome, {studentName}</h1>

              <p>
                Welcome to your student portal. View your academic
                information, subjects and examination results here.
              </p>
            </div>

            <div className="student-statistics">
              <div className="student-stat-card">
                <h3>{enrollment?.className || "Not Assigned"}</h3>
                <p>My Class</p>
              </div>

              <div className="student-stat-card">
                <h3>{subjects.length}</h3>
                <p>My Subjects</p>
              </div>

              <div className="student-stat-card">
                <h3>{results.length}</h3>
                <p>Recorded Results</p>
              </div>
            </div>

            <div className="student-information">
              <h2>Student Information</h2>

              <p>
                <strong>Full Name:</strong> {student.fullName}
              </p>

              <p>
                <strong>Admission Number:</strong>{" "}
                {student.admissionNumber}
              </p>

              <p>
                <strong>Email:</strong> {student.email}
              </p>

              <p>
                <strong>Class:</strong>{" "}
                {enrollment?.className || "Not assigned yet"}
              </p>
            </div>
          </section>
        )}

        {/* PROFILE */}
        {activePage === "My Profile" && (
          <section className="student-content">
            <h2>My Personal Information</h2>

            <div className="student-information">
              <p>
                <strong>Full Name:</strong> {student.fullName}
              </p>

              <p>
                <strong>Admission Number:</strong>{" "}
                {student.admissionNumber}
              </p>

              <p>
                <strong>Email:</strong> {student.email}
              </p>

              <p>
                <strong>Phone Number:</strong> {student.phone}
              </p>

              <p>
                <strong>Gender:</strong> {student.gender}
              </p>

              <p>
                <strong>Date of Birth:</strong> {student.dateOfBirth}
              </p>

              <p>
                <strong>Guardian Name:</strong> {student.guardianName}
              </p>

              <p>
                <strong>Guardian Phone:</strong> {student.guardianPhone}
              </p>

              <p>
                <strong>Status:</strong> {student.status}
              </p>
            </div>
          </section>
        )}

        {/* CLASS */}
        {activePage === "My Class" && (
          <section className="student-content">
            <h2>My Class Information</h2>

            {enrollment ? (
              <div className="student-information">
                <p>
                  <strong>Class:</strong> {enrollment.className}
                </p>

                <p>
                  <strong>Academic Year:</strong>{" "}
                  {enrollment.academicYear}
                </p>

                <p>
                  <strong>Date Enrolled:</strong>{" "}
                  {enrollment.dateEnrolled}
                </p>
              </div>
            ) : (
              <p>You have not been assigned to a class yet.</p>
            )}
          </section>
        )}

        {/* SUBJECTS */}
        {activePage === "My Subjects" && (
          <section className="student-content">
            <h2>My Subjects</h2>

            <div className="student-table-container">
              <table>
                <thead>
                  <tr>
                    <th>Subject Name</th>
                    <th>Subject Code</th>
                  </tr>
                </thead>

                <tbody>
                  {subjects.map((item) => (
                    <tr key={item.id}>
                      <td>{item.subjectName}</td>
                      <td>{item.subjectCode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {subjects.length === 0 && (
                <p>No subjects have been assigned to your class yet.</p>
              )}
            </div>
          </section>
        )}

        {/* RESULTS */}
        {activePage === "My Results" && (
          <section className="student-content">
            <h2>My Examination Results</h2>

            <div className="student-table-container">
              <table>
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>CA Score</th>
                    <th>Exam Score</th>
                    <th>Total</th>
                    <th>Grade</th>
                    <th>Term</th>
                    <th>Academic Year</th>
                  </tr>
                </thead>

                <tbody>
                  {results.map((item) => (
                    <tr key={item.id}>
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

              {results.length === 0 && (
                <p>Your examination results are not available yet.</p>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default StudentDashboard;