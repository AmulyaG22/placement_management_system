import { useState, useEffect } from "react";
import ApplyModal from "./ApplyModal";
import "./PlacementSection.css";
const API = "http://localhost:8080/api";
const EMPTY = {name:"",college:"",date:"",qualification:"",year:new Date().getFullYear(),jobRole:"",eligibility:""};
export default function PlacementSection({ isAdmin, student }) {
  const [applications, setApplications] = useState([]);
  const [placements, setPlacements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [applyTarget, setApplyTarget] = useState(null);
  const [toast, setToast] = useState(null);
  const [search, setSearch] = useState("");
  const showToast = (msg, type="success") => { setToast({msg,type}); setTimeout(()=>setToast(null),3000); };
  const load = async () => {
    try { const r = await fetch(`${API}/placements`); setPlacements(await r.json()); }
    catch { showToast("Failed to load placements","error"); }
    finally { setLoading(false); }
  };
  useEffect(()=>{ load(); },[]);
  useEffect(() => {
  if (!isAdmin && student?.id) {
    fetch(`http://localhost:8080/api/apply/student/${student.id}`)
      .then(res => res.json())
      .then(data => setApplications(data))
      .catch(() => setApplications([]));
  }
}, [student]);
  const update = (k,v) => setForm(p=>({...p,[k]:v}));
  const openAdd  = () => { setForm(EMPTY); setEditTarget(null); setShowForm(true); };
  const openEdit = (p) => { setForm({...p,date:p.date}); setEditTarget(p); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditTarget(null); };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = editTarget?"PUT":"POST";
    const url    = editTarget?`${API}/placements/${editTarget.id}`:`${API}/placements`;
    try {
      const r = await fetch(url,{method,headers:{"Content-Type":"application/json"},body:JSON.stringify({...form,year:parseInt(form.year)})});
      if(r.ok){ showToast(editTarget?"Updated!":"Added!"); closeForm(); load(); }
      else showToast("Save failed","error");
    } catch { showToast("Server error","error"); }
  };
  const handleDelete = async (id) => {
    if(!window.confirm("Delete this placement?")) return;
    try { await fetch(`${API}/placements/${id}`,{method:"DELETE"}); showToast("Deleted"); load(); }
    catch { showToast("Delete failed","error"); }
  };
  const getStatus = (placementId) => {
  const app = applications.find(a => a.placementId === placementId);
  return app ? app.status : null;
};
  const checkElig = (p) => {
    if(!student||!p.eligibility) return true;
    const t=p.eligibility.toLowerCase();
    const pm=t.match(/(\d+(\.\d+)?)\s*%/), bm=t.match(/(\d+)\s*backlogs?/);
    return student.percentage>=(pm?parseFloat(pm[1]):0) && student.backlogs<=(bm?parseInt(bm[1]):999);
  };
  const filtered = placements.filter(p=>[p.name,p.college,p.jobRole,p.eligibility].join(" ").toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="placement-section">
      <div className="section-header">
        <div>
          <h2 className="section-title">{isAdmin?"Manage Placements":"Available Opportunities"}</h2>
          <p className="section-subtitle">{isAdmin?`${placements.length} drives listed`:`${filtered.length} openings available`}</p>
        </div>
        <div className="section-actions">
          <input className="search-input" type="text" placeholder="Search company, role…" value={search} onChange={e=>setSearch(e.target.value)}/>
          {isAdmin && <button className="btn-primary" onClick={openAdd}>+ New Placement</button>}
        </div>
      </div>
      {loading ? <div className="loading-state">Loading placements…</div>
       : filtered.length===0 ? <div className="empty-state"><div className="empty-icon">📭</div><div>No placements found</div></div>
       : (
        <div className="placements-grid">
          {filtered.map((p,i)=>{
            const elig=checkElig(p);
            return (
              <div key={p.id} className="placement-card glass" style={{animationDelay:`${i*.05}s`}}>
                <div className="card-header-row">
                  <div className="company-logo-placeholder">{p.name?.charAt(0).toUpperCase()}</div>
                  <div><div className="company-name">{p.name}</div><div className="company-college">{p.college}</div></div>
                </div>
                <div className="card-role">{p.jobRole||"General Position"}</div>
                <div className="card-meta">
                  <span>📅 {p.date}</span><span>🎓 {p.qualification}</span><span>📆 {p.year}</span>
                </div>
                <div className="card-eligibility">
                  <span className="elig-label">Eligibility:</span>
                  <span className="elig-value">{p.eligibility||"Open to all"}</span>
                </div>
                <div className="card-footer">
                  {isAdmin ? (
                    <>
                      <button className="btn-secondary card-btn" onClick={()=>openEdit(p)}>✏️ Edit</button>
                      <button className="btn-danger card-btn" onClick={()=>handleDelete(p.id)}>🗑️ Delete</button>
                    </>
                  ) : (
                    (() => {
  const status = getStatus(p.id);

  if (status) {
    return (
      <span className={`status-badge ${status}`}>
        {status}
      </span>
    );
  }

  return (
    <button 
      className={elig ? "btn-gold card-btn" : "btn-ineligible card-btn"} 
      disabled={!elig} 
      onClick={() => elig && setApplyTarget(p)}
    >
      {elig ? "⚡ Apply Now" : "🚫 Not Eligible"}
    </button>
  );
})()
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
      {showForm && (
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&closeForm()}>
          <div className="modal-card">
            <div className="modal-header">
              <h2>{editTarget?"Edit Placement":"Add New Placement"}</h2>
              <button className="modal-close" onClick={closeForm}>✕</button>
            </div>
            <form className="placement-form" onSubmit={handleSubmit}>
              <div className="form-row2">
                <div className="form-group"><label>Company Name</label><input value={form.name} onChange={e=>update("name",e.target.value)} required placeholder="TCS, Infosys…"/></div>
                <div className="form-group"><label>College</label><input value={form.college} onChange={e=>update("college",e.target.value)} required placeholder="ABC Engineering"/></div>
              </div>
              <div className="form-row2">
                <div className="form-group"><label>Drive Date</label><input type="date" value={form.date} onChange={e=>update("date",e.target.value)} required/></div>
                <div className="form-group"><label>Year</label><input type="number" value={form.year} onChange={e=>update("year",e.target.value)} required/></div>
              </div>
              <div className="form-group"><label>Qualification</label><input value={form.qualification} onChange={e=>update("qualification",e.target.value)} required placeholder="B.Tech CSE / Any Graduate"/></div>
              <div className="form-group"><label>Job Role</label><input value={form.jobRole} onChange={e=>update("jobRole",e.target.value)} placeholder="Software Engineer…"/></div>
              <div className="form-group"><label>Eligibility</label><input value={form.eligibility} onChange={e=>update("eligibility",e.target.value)} placeholder="60% and 0 backlogs"/></div>
              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={closeForm}>Cancel</button>
                <button type="submit" className="btn-primary">{editTarget?"Save Changes":"Add Placement"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {applyTarget && <ApplyModal placement={applyTarget} student={student} onClose={()=>setApplyTarget(null)} onSuccess={()=>{setApplyTarget(null);showToast("Application submitted! 🎉");}} onError={msg=>{showToast(msg,"error");setApplyTarget(null);}}/>}
      {toast && <div className={`toast toast-${toast.type}`}>{toast.msg}</div>}
    </div>
  );
}
