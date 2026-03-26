import { useState } from "react";
import { PiStudentFill } from "react-icons/pi";
import { FaFilePen } from "react-icons/fa6";
import { 
  FaChalkboardTeacher, 
  FaCalendarAlt, 
  FaEnvelope, 
  FaBook, 
  FaBars 
} from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import "../../style/Sidebar.css";
import { FaUserLarge } from "react-icons/fa6";

const Sidebar = () => {

  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(true);

  const menuItems = [
    { name: "Classes", icon: <FaChalkboardTeacher />, path: "/teacher/classes" },
    { name: "Schedule", icon: <FaCalendarAlt />, path: "/teacher/schedule" },
    { name: "Messages", icon: <FaEnvelope />, path: "/teacher/messages" },
    { name: "StudyNotes", icon: <FaBook />, path: "/teacher/notes" },
    { name: "All Exam", icon: <FaFilePen  />, path: "/teacher/examlist" },
    { name: "Profie", icon: <FaUserLarge  />, path: "/teacher/profile" }
  ];

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      
      {/* Toggle Button */}
      <div className="sidebar-header">
        <FaBars
          className="toggle-btn"
          onClick={() => setCollapsed(!collapsed)}
        />
      </div>

      {/* Menu */}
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

export default Sidebar;