import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import AutoLogout from "../Functions/AutoLogout";
import TeacherAttendance from "./TeacherAttendance";
import "../../style/TeacherDashboard.css";

const TeacherDashboard = ({ teacher, loginDuration }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  return (
    <div className="teacher-dashboard-container">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        className={sidebarOpen ? "teacher-sidebar" : "teacher-sidebar collapsed"}
      />

      {/* Main Content */}
      <main
        className={`teacher-dashboard-main ${
          sidebarOpen ? "sidebar-open" : "sidebar-collapsed"
        }`}
      >
        <AutoLogout />

        {/* Header */}
        <div className="dashboard-header">
          <h2>Welcome, {teacher?.fullName || "Teacher"}</h2>
          <div className="header-right">
            <div className="session-timer">Session Time: {loginDuration}</div>
            <button
              className="logout-btn"
              onClick={() => {
                localStorage.clear();
                navigate("/classform");
              }}
            >
              Logout
            </button>
          </div>
        </div>

        {/* Teacher Info Card */}
        {teacher && (
          <div className="teacher-profile-card">
            <p><strong>Email:</strong> {teacher.email}</p>
            <p><strong>Contact:</strong> {teacher.contact}</p>
            <p><strong>Course:</strong> {teacher.course}</p>
          </div>
        )}

        {/* Dynamic Content */}
        <Outlet />

        {/* Attendance Component */}
        <TeacherAttendance />
      </main>
    </div>
  );
};

export default TeacherDashboard;