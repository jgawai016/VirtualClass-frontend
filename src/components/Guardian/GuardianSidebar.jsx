import { useState } from "react";
import {
  FaHome,
  FaUserGraduate,
  FaClipboardCheck,
  FaBook,
  FaCalendarAlt,
  FaChartBar,
  FaEnvelope,
  FaBell,
  FaBars
} from "react-icons/fa";

import { useNavigate, useLocation } from "react-router-dom";
import "../../style/GuardianSidebar.css";

const GuardianSidebar = ({ collapsed, setCollapsed }) => {

  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", icon: <FaHome />, path: "/guardiandashboard" },
    { name: "Student Profile", icon: <FaUserGraduate />, path: "/guardian/student" },
    { name: "Attendance", icon: <FaClipboardCheck />, path: "/guardian/attendance" },
    { name: "Assignments", icon: <FaBook />, path: "/guardian/assignments" },
    { name: "Schedule", icon: <FaCalendarAlt />, path: "/guardian/schedule" },
    { name: "Performance", icon: <FaChartBar />, path: "/guardian/performance" },
    { name: "Messages", icon: <FaEnvelope />, path: "/guardian/messages" },
    { name: "Notifications", icon: <FaBell />, path: "/guardian/notifications" }
  ];

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>

      {/* Toggle Button */}
      <div className="sidebar-header">
        <FaBars onClick={() => setCollapsed(!collapsed)} className="toggle-btn" />
      </div>

      {/* Menu Items */}
      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li
            key={item.path}
            className={`sidebar-item ${
              location.pathname === item.path ? "active" : ""
            }`}
            onClick={() => navigate(item.path)}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-text">{item.name}</span>
          </li>
        ))}
      </ul>

    </aside>
  );
};

export default GuardianSidebar;