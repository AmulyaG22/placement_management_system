import { useState } from "react";
import PlacementSection from "../components/PlacementSection";
import ApplicationsSection from "../components/ApplicationsSection";
import StudentsSection from "../components/StudentsSection";
import "./Dashboard.css";
export default function AdminDashboard({ onLogout,  navigate  }) {
  const [active, setActive] = useState("placements");
  const nav = [{id:"placements",label:"Placements",icon:"🏢"},{id:"applications",label:"Applications",icon:"📋"},{id:"students",label:"Directory",icon:"👥"}];
  return (
    <div className="dashboard-root">
      <aside className="sidebar glass">
        <div className="sidebar-logo"><span className="logo-icon">◈</span><span>Portal</span></div>
        <div className="sidebar-role-badge"><span>🛡️</span><span>Admin</span></div>
        <nav className="sidebar-nav">
          {nav.map(n=>(
            <button key={n.id} className={`nav-item ${active===n.id?"nav-item-active":""}`} onClick={()=>setActive(n.id)}>
              <span className="nav-icon">{n.icon}</span><span className="nav-label">{n.label}</span>
            </button>
          ))}
        </nav>
        <button className="sidebar-logout" onClick={onLogout}><span>↩</span><span>Logout</span></button>
      </aside>
      <main className="dashboard-main">
       <div className="dashboard-topbar">
  <h2 className="topbar-title">
    {nav.find(n=>n.id===active)?.icon} {nav.find(n=>n.id===active)?.label}
  </h2>

  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
    
    <button 
      className="back-btn"
      onClick={() => navigate("landing")}
    >
      ⬅ Back
    </button>

    <div className="topbar-admin-tag">Admin Panel</div>
    
  </div>
</div>
        <div className="dashboard-content animate-fade-in" key={active}>
          {active==="placements"   && <PlacementSection isAdmin />}
          {active==="applications" && <ApplicationsSection />}
          {active==="students"     && <StudentsSection />}
        </div>
      </main>
    </div>
  );
}
