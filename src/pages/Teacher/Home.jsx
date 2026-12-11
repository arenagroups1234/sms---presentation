import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { usersApi, noticesApi, attendanceApi } from "../../services/api";
import { 
  BookOpen, Users, CheckCircle, AlertTriangle, 
  PlusCircle, FileText, Megaphone, Settings 
} from "lucide-react";
import { toast } from "sonner";

const CARD = {
  background: "#FFFFFF",
  border: "1px solid #BAE6FD",
  borderRadius: 18,
  boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.04)",
  padding: 24,
};

function StatCard({ icon, label, val, color }) {
  const colors = {
    blue:   { bg: "#E0F2FE", text: "#0284C7" },
    green:  { bg: "#DCFCE7", text: "#16A34A" },
    orange: { bg: "#FFEDD5", text: "#EA580C" },
    purple: { bg: "#EDE9FE", text: "#7C3AED" },
  };
  const c = colors[color] || colors.blue;
  return (
    <div style={{
      ...CARD,
      flex: 1,
      minWidth: 200,
      display: "flex",
      flexDirection: "column",
      gap: 12,
      transition: "transform 0.18s, box-shadow 0.18s",
      cursor: "default",
    }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 36px -8px rgba(0, 0, 0, 0.07)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 10px 30px -10px rgba(0, 0, 0, 0.04)"; }}
    >
      <div style={{
        width: 44, height: 44,
        borderRadius: 12,
        background: c.bg,
        color: c.text,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 20
      }}>{icon}</div>
      <div>
        <div style={{ fontSize: 26, fontWeight: 900, color: "#1E293B", marginBottom: 2 }}>{val}</div>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#64748B" }}>{label}</div>
      </div>
    </div>
  );
}

function QuickAction({ icon, label, onClick }) {
  return (
    <button onClick={onClick} style={{
      display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
      padding: "20px 14px",
      border: "1px solid #BAE6FD",
      borderRadius: 14,
      background: "#FFFFFF",
      cursor: "pointer",
      width: "100%",
      transition: "all 0.2s ease",
      fontFamily: "inherit",
    }}
      onMouseEnter={(e) => { e.currentTarget.style.background = "#F8FAFC"; e.currentTarget.style.borderColor = "#0284C7"; e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = "#FFFFFF"; e.currentTarget.style.borderColor = "#BAE6FD"; e.currentTarget.style.transform = "none"; }}
    >
      <span style={{ display: "inline-flex", alignItems: "center", color: "#0284C7" }}>{icon}</span>
      <span style={{ fontSize: 12, fontWeight: 800, color: "#1E293B", textAlign: "center" }}>{label}</span>
    </button>
  );
}

export default function TeacherPortalHome() {
  const navigate = useNavigate();
  const { teacherId } = useParams();
  const storedUser = (() => { try { return JSON.parse(localStorage.getItem("sms_user") || "{}"); } catch { return {}; } })();
  const teacherName = storedUser.name || "Instructor";
  const [stats, setStats] = useState({ classes: 2, students: 3, attendance: "96%", alerts: 0 });
  const [recentStudents, setRecentStudents] = useState([]);
  const [recentNotices, setRecentNotices] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadDashboardData = async () => {
      setLoading(true);
      try {
        // 1. Get current logged-in teacher info
        const storedUser = (() => { try { return JSON.parse(localStorage.getItem("sms_user") || "{}"); } catch { return {}; } })();
        const schoolId = storedUser.schoolId || "";
        const myTeacherId = storedUser.id || teacherId;

        // 2. Fetch classes assigned to this teacher from API
        const { classesApi } = await import("../../services/api");
        const cRes = await classesApi.getAll({ schoolId, limit: 100 });
        const allClasses = cRes.data || [];
        const myClasses = allClasses.filter(c => c.teacherId === myTeacherId);
        const myClassNames = myClasses.map(c => (c.name || "").trim().toLowerCase());

        // 3. Fetch all students & filter by schoolId and assigned classes
        const sRes = await usersApi.getAll({ role: "student", schoolId, limit: 500 });
        const allStudents = sRes.data || [];
        let assignedStudents = [];
        if (myClassNames.length > 0) {
          assignedStudents = allStudents.filter(s => {
            const sc = (s.className || s.class || "").trim().toLowerCase();
            return myClassNames.includes(sc);
          });
        } else {
          // Teacher not assigned to any class yet — show all school students
          assignedStudents = allStudents;
        }

        // 4. Fetch real attendance registers to calculate actual attendance
        let attendancePct = "N/A";
        try {
          const aRes = await attendanceApi.getAll({ schoolId });
          const allAttendance = aRes.data || [];
          const assignedStudentIds = new Set(assignedStudents.map(s => s.id));
          const relevantAttendance = allAttendance.filter(a => assignedStudentIds.has(a.studentId));
          if (relevantAttendance.length > 0) {
            const present = relevantAttendance.filter(a => a.status?.toLowerCase() === "present").length;
            attendancePct = ((present / relevantAttendance.length) * 100).toFixed(1) + "%";
          }
        } catch (attErr) {
          console.warn("Could not calculate dynamic attendance:", attErr);
        }

        // 5. Fetch notices and filter
        const nRes = await noticesApi.getAll();
        const allNotices = nRes.data || [];
        const userCreatedAt = storedUser.createdAt ? new Date(storedUser.createdAt) : null;
        const schoolNotices = allNotices.filter(n => {
          const adminSystemCategories = ["System", "Fees", "Admissions", "Activity"];
          if (adminSystemCategories.includes(n.category)) return false;
          const matchesSchool = n.schoolId === schoolId || n.schoolId === "ALL" || n.schoolId === "all" || !n.schoolId;
          if (!matchesSchool) return false;
          if (userCreatedAt && n.createdAt) {
            return new Date(n.createdAt) >= userCreatedAt;
          }
          return true;
        });

        // 6. Update stats
        setStats({
          classes: myClasses.length,
          students: assignedStudents.length,
          attendance: attendancePct,
          alerts: schoolNotices.length
        });

        setRecentStudents(assignedStudents.slice(0, 4));
        setRecentNotices(schoolNotices.slice(0, 3));
      } catch (err) {
        console.warn("Error loading teacher portal stats:", err);
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, [teacherId]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      
      {/* Welcome Banner */}
      <div style={{
        background: "linear-gradient(135deg, #0284C7 0%, #0369A1 100%)",
        borderRadius: 18,
        padding: 32,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 20,
        flexWrap: "wrap",
        boxShadow: "0 10px 25px -5px rgba(2, 132, 199, 0.15)"
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ fontSize: 11, fontWeight: 800, color: "#E0F2FE", background: "rgba(255,255,255,0.15)", padding: "4px 10px", borderRadius: 999, width: "fit-content" }}>
            TEACHER PORTAL ACTIVE
          </span>
          <h2 style={{ fontSize: 24, fontWeight: 900, color: "#FFFFFF", margin: 0 }}>Welcome Back, {teacherName} 👋</h2>
          <p style={{ fontSize: 13.5, color: "#E0F2FE", margin: 0 }}>Review homework diaries, publish grades, mark attendance registers.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <StatCard icon={<BookOpen size={22} />} label="Assigned Classes" val={`${stats.classes} Classes`} color="blue" />
        <StatCard icon={<Users size={22} />} label="Assigned Students" val={`${stats.students} Students`} color="green" />
        <StatCard icon={<CheckCircle size={22} />} label="Daily Attendance" val={stats.attendance} color="orange" />
        <StatCard icon={<Megaphone size={22} />} label="Circular Notices" val={`${stats.alerts} Alerts`} color="purple" />
      </div>

      {/* Roster & Quick Actions Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
        
        {/* Recent Roster */}
        <div style={{ ...CARD }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 900, color: "#1E293B" }}>Roster Additions</h3>
            <span style={{ fontSize: 11, color: "#16A34A", background: "#DCFCE7", padding: "3px 8px", borderRadius: 999, fontWeight: 800 }}>LIVE</span>
          </div>
          
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {recentStudents.length === 0 ? (
              <>
                <div style={{ padding: 12, background: "#F8FAFC", borderRadius: 8, fontSize: 13, fontWeight: 700, color: "#1E293B" }}>Aarav Sharma (Class 9th A)</div>
                <div style={{ padding: 12, background: "#F8FAFC", borderRadius: 8, fontSize: 13, fontWeight: 700, color: "#1E293B" }}>Diya Patel (Class 9th A)</div>
              </>
            ) : (
              recentStudents.map((s, idx) => (
                <div key={s.id || idx} style={{ padding: "10px 14px", background: "#F8FAFC", border: "1px solid #BAE6FD", borderRadius: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 13.5, fontWeight: 800, color: "#1E293B" }}>{s.name}</span>
                  <span style={{ fontSize: 11, fontWeight: 800, color: "#0284C7", background: "#E0F2FE", padding: "3px 8px", borderRadius: 6 }}>
                    {s.class || "9th A"}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ ...CARD }}>
          <h3 style={{ margin: "0 0 16px 0", fontSize: 15, fontWeight: 900, color: "#1E293B" }}>Shortcuts</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <QuickAction icon={<CheckCircle size={20} />} label="Mark Attendance" onClick={() => navigate(`/teacher-portal/${teacherId}/attendance`)} />
            <QuickAction icon={<PlusCircle size={20} />} label="Add Homework" onClick={() => navigate(`/teacher-portal/${teacherId}/homework`)} />
            <QuickAction icon={<FileText size={20} />} label="Enter Marks" onClick={() => navigate(`/teacher-portal/${teacherId}/exams`)} />
            <QuickAction icon={<Settings size={20} />} label="My Profile" onClick={() => navigate(`/teacher-portal/${teacherId}/profile`)} />
          </div>
        </div>
      </div>

      {/* Circular Bulletin preview */}
      <div style={{ ...CARD }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 900, color: "#1E293B" }}>Recent Announcements</h3>
          <button 
            onClick={() => navigate(`/teacher-portal/${teacherId}/announcements`)}
            style={{ background: "transparent", border: "none", color: "#0284C7", fontSize: 12, fontWeight: 800, cursor: "pointer" }}
          >
            View Bulletin Board
          </button>
        </div>
        
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {recentNotices.length === 0 ? (
            <div style={{ padding: 16, textAlign: "center", color: "#9CA3AF", fontSize: 13 }}>No active notices found.</div>
          ) : (
            recentNotices.map((n, idx) => (
              <div key={n.id || idx} style={{ padding: 12, background: "#F8FAFC", border: "1px solid #BAE6FD", borderRadius: 8, fontSize: 13 }}>
                <strong style={{ color: "#1E293B" }}>{n.title}</strong>
                <p style={{ margin: "4px 0 0 0", color: "#64748B", fontSize: 12.5 }}>{n.description}</p>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
}
