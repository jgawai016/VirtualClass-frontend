import GuardianSidebar from './GuardianSidebar';
import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { FaSignOutAlt, FaUserShield, FaClipboardCheck, FaBook, FaCalendarAlt, FaBell } from "react-icons/fa";
import useLoginTimer from "../Home/useLoginTimer";
import { useState, useEffect } from 'react';
import api from "../Home/API"; // use your API instance

const GuardianDashboard = () => {
  const navigate = useNavigate();
  const loginDuration = useLoginTimer();
  const [collapsed, setCollapsed] = useState(false);
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/classform");
  };

  const fetchStudent = async () => {
    try {
      setError("");
      const res = await api.get("/api/guardian/my-student");
      setStudent(res.data);
    } catch (err) {
      console.error("Error fetching student:", err);
      setError("Failed to load student data.");
    }
  };

  useEffect(() => {
    fetchStudent();
  }, []);

  const cardData = [
    { icon: <FaClipboardCheck />, title: "Attendance", value: student?.attendance || "N/A" },
    { icon: <FaBook />, title: "Assignments", value: student?.pendingAssignments || "N/A" },
    { icon: <FaCalendarAlt />, title: "Classes Today", value: student?.classesToday || "N/A" },
    { icon: <FaBell />, title: "Notifications", value: student?.notifications || "N/A" }
  ];

  const containerStyle = { display: "flex" };
  const mainStyle = { flex: 1, padding: "20px", background: "#f5f7fb" };
  const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    background: "#fff",
    padding: "15px 20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
  };
  const cardGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginBottom: "25px"
  };
  const cardStyle = {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    transition: "0.3s",
    cursor: "pointer"
  };
  const studentCardStyle = {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
  };

  return (
    <div className="guardian-dashboard-container" style={containerStyle}>
      <GuardianSidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <main className="guardian-dashboard-main" style={mainStyle}>
        {/* HEADER */}
        <div style={headerStyle}>
          <h2 style={{ margin: 0 }}>
            <FaUserShield /> Guardian Dashboard
          </h2>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <div style={{ fontSize: "14px" }}>
              Session: <b>{loginDuration}</b>
            </div>
            <button
              onClick={handleLogout}
              style={{
                background: "#ff4d4f",
                color: "#fff",
                border: "none",
                padding: "8px 15px",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </div>

        {/* DASHBOARD CARDS */}
        <div style={cardGridStyle}>
          {cardData.map((card, index) => (
            <div key={index} style={cardStyle}>
              <h4 style={{ marginBottom: "10px" }}>{card.icon} {card.title}</h4>
              <p style={{ fontSize: "18px", fontWeight: "bold", margin: 0 }}>{card.value}</p>
            </div>
          ))}
        </div>

        {/* STUDENT CARD */}
        <div style={studentCardStyle}>
          <h3 style={{ marginBottom: "15px" }}>🎓 Student Details</h3>

          {error && <p style={{ color: "red" }}>{error}</p>}

          {student ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "15px" }}>
              <div><b>ID:</b> {student.id}</div>
              <div><b>Name:</b> {student.username}</div>
              <div><b>Email:</b> {student.email}</div>
            </div>
          ) : (
            !error && <p>Loading student data...</p>
          )}
        </div>

        {/* Nested Routes */}
        <div style={{ marginTop: "20px" }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default GuardianDashboard;