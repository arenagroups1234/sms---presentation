import { useState, useEffect } from "react";
import { usersApi } from "../../services/api";
import { BarChart3, TrendingUp, Users, Award, ShieldAlert } from "lucide-react";
import { toast } from "sonner";

export default function PortalReports() {
  const [counts, setCounts] = useState({ teachers: 2, students: 3 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadCounts = async () => {
      setLoading(true);
      try {
        const sRes = await usersApi.getAll({ role: "student", limit: 100 });
        const tRes = await usersApi.getAll({ role: "teacher", limit: 100 });
        setCounts({
          students: sRes.data?.length || 3,
          teachers: tRes.data?.length || 2
        });
      } catch (err) {
        console.warn("Could not load counts for reports dashboard");
      } finally {
        setLoading(false);
      }
    };
    loadCounts();
  }, []);

  const reports = [
    { title: "Student Roster Ratios", value: `${counts.students} Registered Students`, trend: "Dynamic DB count", icon: <Users size={20} /> },
    { title: "Teacher-to-Student Ratio", value: `1 : ${Math.round(counts.students / (counts.teachers || 1))}`, trend: "Optimal balance range", icon: <Award size={20} /> },
    { title: "Financial Audit Summary", value: `₹${counts.students * 120} Projected Fees`, trend: "Calculated dynamically based on active students", icon: <BarChart3 size={20} /> }
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 900, color: "#1E293B" }}>SaaS Workspace Reports</h2>
        <p style={{ fontSize: 13, color: "#64748B", marginTop: 4 }}>Review live counts, database ratios, and financial projections.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
        {reports.map((rep, idx) => (
          <div key={idx} style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 14, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{ width: 36, height: 36, background: "#EFF6FF", color: "#2563EB", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {rep.icon}
              </div>
              <h4 style={{ margin: 0, fontSize: 14.5, fontWeight: 800, color: "#1E293B" }}>{rep.title}</h4>
            </div>

            <div style={{ fontSize: 22, fontWeight: 900, color: "#2563EB", marginBottom: 6 }}>{rep.value}</div>
            
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#16A34A", fontWeight: 700 }}>
              <TrendingUp size={14} /> {rep.trend}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
