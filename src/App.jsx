import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  Navigate,
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";

import Header from "./components/Header";

import LandingPage from "./pages/LandingPage";
import About from "./pages/About";
import Contact from "./pages/Contact";

import LoginPage from "./pages/LoginPage";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import RegistrationPage from "./pages/RegistrationPage";

import AdminDashboard from "./pages/AdminDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import StudentDashboard from "./pages/StudentDashboard";

// PUBLIC WEBSITE LAYOUT
function PublicLayout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

// SEND USERS TO THEIR OWN DASHBOARD
function DashboardRedirect() {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/portal/login" replace />;
  }

  if (user.role === "admin") {
    return <Navigate to="/portal/admin" replace />;
  }

  if (user.role === "teacher") {
    return <Navigate to="/portal/teacher" replace />;
  }

  if (user.role === "student") {
    return <Navigate to="/portal/student" replace />;
  }

  return <Navigate to="/portal/login" replace />;
}

// PROTECT DASHBOARD ROUTES
function ProtectedRoute({ allowedRole }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/portal/login" replace />;
  }

  if (user.role !== allowedRole) {
    return <DashboardRedirect />;
  }

  return <Outlet />;
}

// MAIN APP
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* PUBLIC WEBSITE */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />

            <Route path="/about" element={<About />} />

            <Route path="/contact" element={<Contact />} />
          </Route>

          {/* DASHBOARD NAVIGATION */}
          <Route
            path="/dashboard"
            element={<DashboardRedirect />}
          />

          {/* AUTHENTICATION PAGES */}
          <Route
            path="/portal/login"
            element={<LoginPage />}
          />

          <Route
            path="/portal/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/portal/reset-password"
            element={<ResetPassword />}
          />

          <Route
            path="/portal/register"
            element={<RegistrationPage />}
          />

          {/* ADMIN DASHBOARD */}
          <Route element={<ProtectedRoute allowedRole="admin" />}>
            <Route
              path="/portal/admin"
              element={<AdminDashboard />}
            />
          </Route>

          {/* TEACHER DASHBOARD */}
          <Route element={<ProtectedRoute allowedRole="teacher" />}>
            <Route
              path="/portal/teacher"
              element={<TeacherDashboard />}
            />
          </Route>

          {/* STUDENT DASHBOARD */}
          <Route element={<ProtectedRoute allowedRole="student" />}>
            <Route
              path="/portal/student"
              element={<StudentDashboard />}
            />
          </Route>

          {/* UNKNOWN ROUTES */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;