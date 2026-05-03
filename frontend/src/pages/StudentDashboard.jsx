import { useState } from "react";
import PlacementSection from "../components/PlacementSection";
import "./Dashboard.css";
export default function StudentDashboard({ student, onLogout, navigate }) {
  const [active, setActive] = useState("placements");
  return (
    <div className="dashboard-root">
      <aside className="sidebar glass">
        <div className="sidebar-logo"><span className="logo-icon">◈</span><span>Portal</span></div>
        <div className="sidebar-role-badge student-badge"><span>🎓</span><span>Student</span></div>
        <div className="student-info-card">
          <div className="student-avatar">{student?.name?.charAt(0).toUpperCase()||"S"}</div>
          <div className="student-name">{student?.name}</div>
          <div className="student-detail">{student?.college}</div>
          <div className="student-stats-row">
            <div className="student-stat"><div className="student-stat-val">{student?.percentage}%</div><div className="student-stat-lbl">Score</div></div>
            <div className="student-stat"><div className="student-stat-val">{student?.backlogs}</div><div className="student-stat-lbl">Backlogs</div></div>
          </div>
        </div>
        <nav className="sidebar-nav">

  <button 
    className="nav-item"
    onClick={() => navigate("landing")}
  >
    ⬅ Back
  </button>
</nav>
        <button className="sidebar-logout" onClick={onLogout}><span>↩</span><span>Logout</span></button>
      </aside>
      <main className="dashboard-main">
        <div className="dashboard-topbar">

  <h2 className="topbar-title">Available Jobs</h2>

  <div className="topbar-student-tag">Student View</div>
</div>
        <div className="dashboard-content animate-fade-in">
          <PlacementSection isAdmin={false} student={student} />
        </div>
      </main>
    </div>
  );
}
