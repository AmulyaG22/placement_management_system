import { useState } from "react";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AdminDashboard from "./pages/AdminDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import "./styles/global.css";

export default function App() {
  const [page, setPage] = useState("landing");
  const [currentUser, setCurrentUser] = useState(null);

  const handleLoginSuccess = (userData) => {
    setCurrentUser(userData);
    setPage(userData.role === "admin" ? "admin" : "student");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setPage("landing");
  };

  if (page === "landing") return <LandingPage navigate={setPage} />;

  if (page === "login-admin")
    return <LoginPage role="admin" navigate={setPage} onLoginSuccess={handleLoginSuccess} />;

  if (page === "login-student")
    return <LoginPage role="student" navigate={setPage} onLoginSuccess={handleLoginSuccess} />;

  // fallback
  if (page === "login")
    return <LoginPage role="student" navigate={setPage} onLoginSuccess={handleLoginSuccess} />;

  if (page === "register")
    return <RegisterPage navigate={setPage} />;

  if (page === "admin" && currentUser?.role === "admin") 
  return <AdminDashboard onLogout={handleLogout} navigate={setPage} />;

  if (page === "student" && currentUser?.role === "student")
    return <StudentDashboard 
  student={currentUser.student} 
  onLogout={handleLogout}
  navigate={setPage}
/>;

  return <LandingPage navigate={setPage} />;
}