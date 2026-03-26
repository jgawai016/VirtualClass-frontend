import { useState } from "react";
import { Link } from "react-router-dom";
import { BsFillBackspaceReverseFill } from "react-icons/bs";
import { CgProfile } from "react-icons/cg";
import { FaUserLarge } from "react-icons/fa6";
import { MdOutlineAccessTimeFilled } from "react-icons/md";
import '../../style/StudentSidebar.css';
import { FaFileAlt, FaCog, FaBook,FaUserPlus   } from "react-icons/fa"; 

const StudentSidebar = () => {
    const [collapsed, setCollapsed] = useState(true);

    return(
        <div className={`admin-sidebar ${collapsed ? "collapsed" : ""}`}>

        <div className="sidebar-header">
          <button
            className="toggle-btn"
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? "☰" : "✖"}
          </button>
        </div>

      <div className="sidebar-menu">
        <Link to="/studentdashboard" className="active">
          <BsFillBackspaceReverseFill   className="icon" />
          <span>Dashboard</span>
        </Link>
        <Link to="/studentdashboard/schedule">
          <MdOutlineAccessTimeFilled   className="icon" />
          <span>Schedule</span>
        </Link>
        <Link to="/studentdashboard/profile">
          <FaUserLarge  className="icon" />
          <span>Update Profile</span>
        </Link>
        <Link to="/studentdashboard/result">
          <FaFileAlt className="icon" />
          <span>Exam Result</span>
        </Link>
        <Link to="/studentdashboard/notes">
          <FaBook className="icon" />
          <span>Notes</span>
        </Link>
        <Link to="/studentdashboard/enroll">
          <FaUserPlus className="icon" />
          <span>Enrollment</span>
        </Link>
        <Link to="/studentdashboard/settings">
          <FaCog className="icon" />
          <span>Settings</span>
        </Link>   
      </div>
    </div>
    )
}

export default StudentSidebar