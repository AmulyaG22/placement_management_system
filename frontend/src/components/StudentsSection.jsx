import { useEffect, useState } from "react";

const API = "http://localhost:8080/api";

export default function StudentsSection() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // 🔥 Fetch accepted students
  useEffect(() => {
    fetch(`${API}/apply/all`)
      .then(res => res.json())
      .then(data => {
        // ✅ Filter only accepted
        const accepted = data.filter(a => a.status === "ACCEPTED");

        // ✅ Remove duplicates (same student may have multiple applications)
        const unique = [];
        const seen = new Set();

        accepted.forEach(a => {
          if (!seen.has(a.studentId)) {
            seen.add(a.studentId);
            unique.push(a);
          }
        });

        setStudents(unique);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // 🔍 Search filter
  const filtered = students.filter(s =>
    [s.studentName, s.studentEmail, s.studentCollege]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Header */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: "24px",
        flexWrap: "wrap",
        gap: "12px"
      }}>
        <div>
          <h2 className="section-title">Selected Students</h2>
          <p className="section-subtitle">
            {students.length} students selected
          </p>
        </div>

        <input
          style={{
            padding: "10px 16px",
            background: "rgba(255,255,255,.05)",
            border: "1px solid var(--glass-border)",
            borderRadius: "var(--radius-md)",
            color: "var(--white)",
            outline: "none",
            width: "220px"
          }}
          type="text"
          placeholder="Search name, college…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Content */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "60px", color: "var(--gray-400)" }}>
          Loading…
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px", color: "var(--gray-400)" }}>
          <div style={{ fontSize: "3rem", marginBottom: "12px" }}>📭</div>
          <div>No selected students</div>
        </div>
      ) : (
        <div style={{
          background: "rgba(255,255,255,.02)",
          border: "1px solid var(--glass-border)",
          borderRadius: "var(--radius-lg)",
          overflow: "hidden"
        }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>College</th>
                <th>Score</th>
                <th>Backlogs</th>
                <th>Company</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((s, i) => (
                <tr key={i}>
                  <td style={{ color: "var(--gray-400)", fontSize: ".8rem" }}>
                    {i + 1}
                  </td>

                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        background: "linear-gradient(135deg,var(--teal-400),#06b6d4)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 800,
                        fontSize: ".85rem",
                        color: "var(--navy-950)"
                      }}>
                        {s.studentName?.charAt(0).toUpperCase()}
                      </div>

                      <span style={{ fontWeight: 600 }}>
                        {s.studentName}
                      </span>
                    </div>
                  </td>

                  <td style={{ fontSize: ".85rem", color: "var(--gray-400)" }}>
                    {s.studentEmail}
                  </td>

                  <td style={{ fontSize: ".85rem" }}>
                    {s.studentCollege}
                  </td>

                  <td>
                    <span style={{ color: "var(--success)", fontWeight: 700 }}>
                      {s.studentPercentage}%
                    </span>
                  </td>

                  <td>
                    <span className={`badge ${s.studentBacklogs === 0 ? "badge-approved" : "badge-rejected"}`}>
                      {s.studentBacklogs}
                    </span>
                  </td>

                  <td style={{ fontWeight: 600 }}>
                    {s.companyName}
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