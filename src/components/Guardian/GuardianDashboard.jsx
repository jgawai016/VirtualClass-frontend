import GuardianSidebar from './GuardianSidebar';
import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import { FaUserShield } from "react-icons/fa";
import { FaClipboardCheck } from "react-icons/fa";
import { FaBook } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa";
import { FaBell } from "react-icons/fa";
import useLoginTimer from "../Home/useLoginTimer";
import { useState } from 'react';
import axios from 'axios';
import { useEffect } from 'react';

const GuardianDashboard = () => {

  const navigate = useNavigate();
  const loginDuration = useLoginTimer();
  const [collapsed, setCollapsed] = useState(false);
  const [student, setStudent] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/classform");
  };

  const fetchStudent = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:8080/api/guardian/my-student",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStudent(res.data);

    } catch (error) {
      console.error("Error fetching student:", error);
    }
  };

  useEffect(() => {
    fetchStudent();
  }, []);

  return (
   
      <div className="guardian-dashboard-container" style={{ display: "flex" }}>

        <GuardianSidebar collapsed={collapsed} setCollapsed={setCollapsed} />

        <main className="guardian-dashboard-main" style={{ flex: 1, padding: "20px", background: "#f5f7fb" }}>

          {/* HEADER */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
            background: "#fff",
            padding: "15px 20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
          }}>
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
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginBottom: "25px"
          }}>

            {[ 
              { icon: <FaClipboardCheck />, title: "Attendance", value: "90%" },
              { icon: <FaBook />, title: "Assignments", value: "3 Pending" },
              { icon: <FaCalendarAlt />, title: "Classes Today", value: "4 Classes" },
              { icon: <FaBell />, title: "Notifications", value: "2 New" }
            ].map((card, index) => (
              <div key={index} style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transition: "0.3s",
                cursor: "pointer"
              }}>
                <h4 style={{ marginBottom: "10px" }}>
                  {card.icon} {card.title}
                </h4>
                <p style={{ fontSize: "18px", fontWeight: "bold", margin: 0 }}>
                  {card.value}
                </p>
              </div>
            ))}

          </div>

          {/* STUDENT CARD */}
          <div style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
          }}>
            <h3 style={{ marginBottom: "15px" }}>🎓 Student Details</h3>

            {student ? (
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "15px"
              }}>
                <div><b>ID:</b> {student.id}</div>
                <div><b>Name:</b> {student.username}</div>
                <div><b>Email:</b> {student.email}</div>
              </div>
            ) : (
              <p>Loading student data...</p>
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