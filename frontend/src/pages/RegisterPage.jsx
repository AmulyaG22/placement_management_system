import { useState } from "react";
import "./AuthPages.css";
const API = "http://localhost:8080/api";
export default function RegisterPage({ navigate }) {
  const [form, setForm] = useState({name:"",email:"",password:"",college:"",percentage:"",backlogs:"0"});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const update = (k,v) => setForm(p=>({...p,[k]:v}));
  const handleRegister = async (e) => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const res = await fetch(`${API}/students/register`, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({...form,percentage:parseFloat(form.percentage),backlogs:parseInt(form.backlogs)}) });
      const data = await res.json();
      if (data.success) { setSuccess(true); setTimeout(()=>navigate("login"),2000); }
      else setError(data.message || "Registration failed");
    } catch { setError("Cannot reach server. Is Spring Boot running on port 8080?"); }
    finally { setLoading(false); }
  };
  if (success) return (
    <div className="auth-root"><div className="auth-card glass animate-fade-up" style={{textAlign:"center"}}>
      <div style={{fontSize:"3rem",marginBottom:"16px"}}>🎉</div>
      <h2 className="auth-title">Registration Successful!</h2>
      <p className="auth-sub">Redirecting to login…</p>
    </div></div>
  );
  return (
    <div className="auth-root">
      <div className="auth-orb auth-orb-1"/><div className="auth-orb auth-orb-2"/>
      <div className="auth-card auth-card-wide glass animate-fade-up">
        <div className="auth-logo"><span className="logo-icon">◈</span><span>PlacementPortal</span></div>
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-sub">Register to access placement drives</p>
        <form className="auth-form" onSubmit={handleRegister}>
          <div className="form-row">
            <div className="form-group"><label>Full Name</label><input type="text" placeholder="John Doe" value={form.name} onChange={e=>update("name",e.target.value)} required/></div>
            <div className="form-group"><label>Email</label><input type="email" placeholder="you@college.edu" value={form.email} onChange={e=>update("email",e.target.value)} required/></div>
          </div>
          <div className="form-group"><label>Password</label><input type="password" placeholder="Choose a strong password" value={form.password} onChange={e=>update("password",e.target.value)} required/></div>
          <div className="form-group"><label>College Name</label><input type="text" placeholder="ABC Engineering College" value={form.college} onChange={e=>update("college",e.target.value)} required/></div>
          <div className="form-row">
            <div className="form-group"><label>Percentage (%)</label><input type="number" step="0.01" min="0" max="100" placeholder="75.5" value={form.percentage} onChange={e=>update("percentage",e.target.value)} required/></div>
            <div className="form-group"><label>Active Backlogs</label><input type="number" min="0" placeholder="0" value={form.backlogs} onChange={e=>update("backlogs",e.target.value)} required/></div>
          </div>
          {error && <div className="auth-error">{error}</div>}
          <button className="btn-primary auth-submit" type="submit" disabled={loading}>{loading?"Creating account…":"🚀 Create Account"}</button>
        </form>
        <p className="auth-switch">Already have an account? <button className="link-btn" onClick={()=>navigate("login")}>Sign in</button></p>
        <button className="link-btn back-btn" onClick={()=>navigate("landing")}>← Back to home</button>
      </div>
    </div>
  );
}
