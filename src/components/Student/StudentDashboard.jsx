import React, { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import StudentSidebar from "./StudentSidebar";
import AutoLogout from "../Functions/AutoLogout";
import "../../style/StudentDashboard.css";
import axios from "axios";
import useLoginTimer from "../Home/useLoginTimer";
import { FaSignOutAlt, FaUserGraduate } from "react-icons/fa";

const StudentDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const loginDuration = useLoginTimer();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/classform");
  };

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");

    if (!userId || !token) {
      navigate("/classform");
      return;
    }

    axios
      .get(`http://localhost:8080/api/personalinfo/getInfoByUserId/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => {
        setStudent(res.data);
        setLoading(false);

        const userData = {
          id: userId,
          fullName: res.data.fullName,
          email: res.data.email,
          contact: res.data.contact,
          course: res.data.course
        };

        localStorage.setItem("user", JSON.stringify(userData));
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [navigate]);

  if (loading) {
    return <div style={{ padding: "100px" }}>Loading...</div>;
  }

  return (
    <div className="student-dashboard-container">
      {/* Sidebar */}
      <StudentSidebar
        isOpen={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        className={sidebarOpen ? "student-sidebar" : "student-sidebar collapsed"}
      />

      {/* Main Content */}
      <main
        className={`student-dashboard-main ${
          sidebarOpen ? "sidebar-open" : "sidebar-collapsed"
        }`}
      >
        <AutoLogout />

        {/* Header */}
      <div className="dashboard-header">

          <div className="header-left">

            <div className="student-avatar">
              {student?.fullName?.charAt(0) || "S"}
            </div>

            <div className="welcome-text">
              <h2>Welcome, {student?.fullName || "Student"}</h2>
              <p>Glad to see you back 👋</p>
            </div>

          </div>

          <div className="header-right">

            <div className="session-timer">
              ⏱ {loginDuration}
            </div>

            <button className="logout-btn" onClick={handleLogout}>
              <FaSignOutAlt /> Logout
            </button>

          </div>

        </div>

        {/* Student Info Card */}
        {student && (
          <div className="student-profile-card">
            <p><strong>Email:</strong> {student.email}</p>
            <p><strong>Contact:</strong> {student.contact}</p>
            <p><strong>Course:</strong> {student.course}</p>
          </div>
        )}

        {/* Dynamic Content */}
        <Outlet />
      </main>
    </div>
  );
};

export default StudentDashboard;
