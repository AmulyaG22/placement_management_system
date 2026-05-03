import { useState, useEffect } from "react";
const API = "http://localhost:8080/api";
export default function ApplicationsSection() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const loadApplications = () => {
  fetch(`${API}/apply/all`)
    .then(r => r.json())
    .then(data => {
      setApps(data);
      setLoading(false);   // 🔥 IMPORTANT
    })
    .catch(() => setLoading(false));
};
  useEffect(() => {
  loadApplications();
}, []);
  const filtered = apps.filter(a=>[a.studentName,a.companyName,a.jobRole,a.studentCollege].join(" ").toLowerCase().includes(search.toLowerCase()));
const updateStatus = async (id, status) => {
  try {
    const res = await fetch(`${API}/apply/status/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });

    console.log("Response status:", res.status);

    // 🔥 SAFE PARSE
    let data = null;
    try {
      data = await res.json();
    } catch {
      console.log("No JSON returned");
    }

    console.log("Updated:", data);

    loadApplications(); // refresh UI
  } catch (err) {
    console.error("Error updating:", err);
  }
};
  return (
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"24px",flexWrap:"wrap",gap:"12px"}}>
        <div><p className="section-subtitle">{apps.length} total applications received</p></div>
        <input style={{padding:"10px 16px",background:"rgba(255,255,255,.05)",border:"1px solid var(--glass-border)",borderRadius:"var(--radius-md)",color:"var(--white)",outline:"none",width:"220px"}} type="text" placeholder="Search applicant, company…" value={search} onChange={e=>setSearch(e.target.value)}/>
      </div>
      {loading ? <div style={{textAlign:"center",padding:"60px",color:"var(--gray-400)"}}>Loading applications…</div>
       : filtered.length===0 ? <div style={{textAlign:"center",padding:"80px",color:"var(--gray-400)"}}><div style={{fontSize:"3rem",marginBottom:"12px"}}>📭</div><div>No applications yet</div></div>
       : (
        <div style={{background:"rgba(255,255,255,.02)",border:"1px solid var(--glass-border)",borderRadius:"var(--radius-lg)",overflow:"hidden"}}>
          <table className="data-table">
            <thead><tr><th>#</th><th>Student</th><th>College</th><th>Score</th><th>Backlogs</th><th>Company</th><th>Role</th><th>Status</th><th>Actions</th><th>Resume</th></tr></thead>
            <tbody>
              {filtered.map((a,i)=>(
                <tr key={a.id}>
                  <td style={{color:"var(--gray-400)",fontSize:".8rem"}}>{i+1}</td>
                  <td><div style={{fontWeight:600}}>{a.studentName}</div><div style={{fontSize:".75rem",color:"var(--gray-400)"}}>{a.studentEmail}</div></td>
                  <td style={{fontSize:".85rem"}}>{a.studentCollege}</td>
                  <td><span style={{color:"var(--teal-400)",fontWeight:700}}>{a.studentPercentage}%</span></td>
                  <td style={{textAlign:"center"}}>{a.studentBacklogs}</td>
                  <td style={{fontWeight:600}}>{a.companyName}</td>
                  <td><span style={{fontSize:".8rem",color:"var(--gold-300)",background:"rgba(251,191,36,.08)",padding:"3px 8px",borderRadius:"12px"}}>{a.jobRole||"—"}</span></td>
                  <td>
  <span className={`badge badge-${(a.status||"pending").toLowerCase()}`}>
    {a.status||"PENDING"}
  </span>
</td>

<td>
  <button 
    className="accept-btn"
    onClick={() => updateStatus(a.id, "ACCEPTED")}
    disabled={a.status === "ACCEPTED"}
  >
    ✅
  </button>

  <button 
    className="reject-btn"
    onClick={() => updateStatus(a.id, "REJECTED")}
    disabled={a.status === "REJECTED"}
  >
    ❌
  </button>
</td>

<td>
  {a.resumePath ? (
    <a href={`${API}/files/${encodeURIComponent(a.resumePath.split("/").pop())}`}
       target="_blank"
       rel="noreferrer"
       style={{color:"var(--teal-400)",fontSize:".85rem",fontWeight:600,textDecoration:"none"}}>
       📄 Download
    </a>
  ) : (
    <span style={{color:"var(--gray-600)",fontSize:".8rem"}}>No file</span>
  )}
</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
