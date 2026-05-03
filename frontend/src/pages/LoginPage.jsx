import { useState } from "react";
import "./AuthPages.css";
const API = "http://localhost:8080/api";
export default function LoginPage({ role, navigate, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleLogin = async (e) => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const res = await fetch(`${API}/${role === "admin" ? "admins" : "students"}/login`, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({email,password}) });
      const data = await res.json();
      if (data.success) onLoginSuccess({ role, student: data.student || data.data || null });
      else setError(data.message || "Login failed");
    } catch { setError("Cannot reach server. Is Spring Boot running on port 8080?"); }
    finally { setLoading(false); }
  };
  return (
    <div className="auth-root">
      <div className="auth-orb auth-orb-1"/><div className="auth-orb auth-orb-2"/>
      <div className="auth-card glass animate-fade-up">
        <div className="auth-logo"><span className="logo-icon">◈</span><span>PlacementPortal</span></div>
        <h1 className="auth-title">
  {role === "admin" ? "👨‍💼 Admin Login" : "🎓 Student Login"}
</h1>
        <p className="auth-sub">Sign in to your account to continue</p>
       
        {role==="admin" && <div className="admin-hint">Admin: <code>admin@placement.com</code> / <code>admin123</code></div>}
        <form className="auth-form" onSubmit={handleLogin}>
          <div className="form-group"><label>Email Address</label><input type="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} required/></div>
          <div className="form-group"><label>Password</label><input type="password" placeholder="Enter your password" value={password} onChange={e=>setPassword(e.target.value)} required/></div>
          {error && <div className="auth-error">{error}</div>}
          <button className="btn-primary auth-submit" type="submit" disabled={loading}>{loading?"Signing in…":`Sign In as ${role==="admin"?"Admin":"Student"}`}</button>
        </form>
        {role !== "admin" && (
  <p className="auth-switch">
    Don't have an account? 
    <button className="link-btn" onClick={()=>navigate("register")}>
      Register here
    </button>
  </p>
)}
        <button className="link-btn back-btn" onClick={()=>navigate("landing")}>← Back to home</button>
      </div>
    </div>
  );
}
