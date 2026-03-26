import { useState } from "react";
import { Link } from "react-router-dom";
import { PiBuildingApartmentFill } from "react-icons/pi";
import { ImBooks } from "react-icons/im";
import { FaTachometerAlt, FaUsers, FaFileAlt, FaCog } from "react-icons/fa"; // icons
import "../../style/AdminSidebar.css";

const AdminSidebar = () => {
  const [collapsed, setCollapsed] = useState(true);

  return (
    <div className={`admin-sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        
        <span className="sidebar-toggle" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? "▶" : "◀"}
        </span>
      </div>
      <div className="sidebar-menu">
        <Link to="/admindashboard">
          <FaTachometerAlt className="icon" />
          <span>Dashboard</span>
        </Link>
        <Link to="/admindashboard/userlist">
          <FaUsers className="icon" />
          <span>Users</span>
        </Link>
        <Link to="/admindashboard/exam">
          <FaFileAlt className="icon" />
          <span>Exam</span>
        </Link>
        <Link to="/admindashboard/enrolledStudents">
          <PiBuildingApartmentFill className="icon" />
          <span>All Enrolled Students</span>
        </Link>
         <Link to="/admindashboard/classesList">
          <PiBuildingApartmentFill className="icon" />
          <span>Classes</span>
        </Link>
         <Link to="/admindashboard/assignment">
          <ImBooks  className="icon" />
          <span>Assignment Details</span>
        </Link>
        <Link to="/admindashboard/settings">
          <FaCog className="icon" />
          <span>Settings</span>
        </Link>
        
      </div>
    </div>
  );
};

export default AdminSidebar;
