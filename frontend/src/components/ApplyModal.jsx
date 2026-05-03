import { useState } from "react";
const API = "http://localhost:8080/api";
export default function ApplyModal({ placement, student, onClose, onSuccess, onError }) {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const handleApply = async (e) => {
    e.preventDefault(); setLoading(true);
    const fd = new FormData();
    fd.append("studentId", student.id);
    fd.append("placementId", placement.id);
    if (resume) fd.append("resume", resume);
    try {
      const r = await fetch(`${API}/apply`, { method:"POST", body:fd });
      const d = await r.json();
      if (d.success) onSuccess(); else { onError(d.message||"Application failed"); }
    } catch { onError("Server error — could not submit application"); }
    finally { setLoading(false); }
  };
  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal-card">
        <div className="modal-header"><h2>Apply for Position</h2><button className="modal-close" onClick={onClose}>✕</button></div>
        <div style={{background:"rgba(45,212,191,.07)",border:"1px solid rgba(45,212,191,.2)",borderRadius:"var(--radius-md)",padding:"14px 18px",marginBottom:"20px"}}>
          <div style={{fontFamily:"var(--font-display)",fontWeight:700,fontSize:"1.05rem"}}>{placement.name}</div>
          <div style={{fontSize:".85rem",color:"var(--gold-300)",marginTop:"4px"}}>{placement.jobRole}</div>
          <div style={{fontSize:".8rem",color:"var(--gray-400)",marginTop:"2px"}}>Eligibility: {placement.eligibility}</div>
        </div>
        <div style={{marginBottom:"20px"}}>
          <div style={{fontSize:".75rem",fontWeight:700,color:"var(--teal-300)",textTransform:"uppercase",letterSpacing:".8px",marginBottom:"10px"}}>Your Details</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px",fontSize:".85rem"}}>
            {[["Name",student.name],["Email",student.email],["College",student.college],["Score",`${student.percentage}%`],["Backlogs",student.backlogs]].map(([l,v])=>(
              <div key={l} style={{background:"rgba(255,255,255,.04)",borderRadius:"6px",padding:"8px 12px"}}>
                <div style={{color:"var(--gray-400)",fontSize:".72rem",marginBottom:"2px"}}>{l}</div>
                <div style={{fontWeight:600}}>{v}</div>
              </div>
            ))}
          </div>
        </div>
        <form onSubmit={handleApply}>
          <div className="form-group" style={{marginBottom:"20px"}}>
            <label>Resume (PDF) — optional</label>
            <div className="file-input-wrapper">
              <div className="file-label">📎 {resume?resume.name:"Click to upload resume (PDF/DOC)"}</div>
              <input type="file" accept=".pdf,.doc,.docx" onChange={e=>setResume(e.target.files[0])}/>
            </div>
          </div>
          <div style={{display:"flex",gap:"10px",justifyContent:"flex-end"}}>
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={loading}>{loading?"Submitting…":"🚀 Submit Application"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
