import { useState } from "react";

import LogoutButton from "../components/LogoutButton";

import StudentManagement from "./StudentManagement";
import TeacherManagement from "./TeacherManagement";
import ClassManagement from "./ClassManagement";
import SubjectManagement from "./SubjectManagement";
import EnrollmentManagement from "./EnrollmentManagement";
import ResultsManagement from "./ResultsManagement";

import "../styles/AdminDashboard.css";

const menuItems = [
  "Overview",
  "Students",
  "Teachers",
  "Classes",
  "Subjects",
  "Enrollments",
  "Results",
  "Payments",
];

export default function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState("Overview");

  const students = JSON.parse(
    localStorage.getItem("zumaStudents") || "[]"
  );

  const teachers = JSON.parse(
    localStorage.getItem("zumaTeachers") || "[]"
  );

  const classes = JSON.parse(
    localStorage.getItem("zumaClasses") || "[]"
  );

  const subjects = JSON.parse(
    localStorage.getItem("zumaSubjects") || "[]"
  );

  return (
    <div className="admin-dashboard">

      <aside className="admin-sidebar">

        <div className="admin-sidebar-header">

          <div className="admin-profile">
            <div className="admin-avatar">A</div>

            <div>
              <h3>Administrator</h3>
              <p>School Management</p>
            </div>
          </div>

          <LogoutButton className="admin-logout" />

        </div>

        <nav className="admin-navigation">

          <span className="admin-nav-title">MAIN MENU</span>

          {menuItems.map((item) => (
            <button
              key={item}
              className={activeMenu === item ? "active" : ""}
              onClick={() => setActiveMenu(item)}
            >
              <span>{item === "Overview" ? "⌂" : "•"}</span>
              {item}
            </button>
          ))}

        </nav>

      </aside>

      <main className="admin-main">

        <header className="admin-topbar">

          <div>
            <h1>{activeMenu}</h1>
            <p>Zuma Crest Academy Management Portal</p>
          </div>

          <div className="admin-topbar-right">
            <span>Administrator</span>
            <div className="admin-avatar">A</div>
          </div>

        </header>

        {/* OVERVIEW */}
        {activeMenu === "Overview" && (
          <section className="admin-content">

            <div className="admin-welcome">

              <div>
                <span>ADMINISTRATION</span>

                <h2>Welcome to the Admin Dashboard</h2>

                <p>
                  Manage students, teachers, classes and academic records
                  from one central platform.
                </p>
              </div>

              <img
                src="/Zuma-logo.png"
                alt="Zuma Crest Academy logo"
              />

            </div>

            <h2 className="admin-section-title">
              School Overview
            </h2>

            <div className="admin-stat-grid">

              <div className="admin-stat-card">
                <span>Total Students</span>
                <h3>{students.length}</h3>
                <p>Registered students</p>
              </div>

              <div className="admin-stat-card">
                <span>Total Teachers</span>
                <h3>{teachers.length}</h3>
                <p>Registered teachers</p>
              </div>

              <div className="admin-stat-card">
                <span>Total Classes</span>
                <h3>{classes.length}</h3>
                <p>Created classes</p>
              </div>

              <div className="admin-stat-card">
                <span>Total Subjects</span>
                <h3>{subjects.length}</h3>
                <p>Available subjects</p>
              </div>

            </div>

            <h2 className="admin-section-title">
              School Management
            </h2>

            <div className="admin-management-grid">

              {menuItems.slice(1).map((item) => (
                <button
                  key={item}
                  className="admin-management-card"
                  onClick={() => setActiveMenu(item)}
                >
                  <span>›</span>

                  <h3>{item}</h3>

                  <p>
                    Manage school {item.toLowerCase()} records.
                  </p>
                </button>
              ))}

            </div>

            <div className="admin-notice">
              <h3>Important</h3>

              <p>
                School statistics will update as records are added
                to the system.
              </p>
            </div>

          </section>
        )}

        {/* STUDENTS */}
        {activeMenu === "Students" && (
          <section className="admin-content">
            <StudentManagement />
          </section>
        )}

        {/* TEACHERS */}
        {activeMenu === "Teachers" && (
          <section className="admin-content">
            <TeacherManagement />
          </section>
        )}

        {/* CLASSES */}
        {activeMenu === "Classes" && (
          <section className="admin-content">
            <ClassManagement />
          </section>
        )}

        {/* SUBJECTS */}
        {activeMenu === "Subjects" && (
          <section className="admin-content">
            <SubjectManagement />
          </section>
        )}

        {/* ENROLLMENTS */}
        {activeMenu === "Enrollments" && (
          <section className="admin-content">
            <EnrollmentManagement />
          </section>
        )}

        {/* RESULTS */}
        {activeMenu === "Results" && (
          <section className="admin-content">
            <ResultsManagement />
          </section>
        )}

        {/* PLACEHOLDER FOR FEATURES NOT BUILT YET */}
        {activeMenu === "Payments" && (
          <section className="admin-content">

            <div className="admin-placeholder">
              <span>ADMINISTRATION</span>

              <h2>Payments Management</h2>

              <p>
                This section will allow administrators to manage
                school payment records.
              </p>
            </div>

          </section>
        )}

      </main>

    </div>
  );
}