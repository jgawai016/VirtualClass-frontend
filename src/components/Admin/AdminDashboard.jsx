import AdminSidebar from "./AdminSidebar";
import { Outlet } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import { FaUserShield } from "react-icons/fa";
import "../../style/AdminDashboard.css"; 
import useLoginTimer from '../Home/useLoginTimer';
import AutoLogout from "../Functions/AutoLogout";

const AdminDashboard = () => {

  const navigate = useNavigate();
  const loginDuration = useLoginTimer();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/classform");
  };

  return (
    <div className="admin-dashboard-container">
      <AdminSidebar />
      <main className="admin-dashboard-main">
        
        <div className="admin-header">
          <AutoLogout />
          <h2>
            <FaUserShield /> Admin Dashboard
          </h2>
          
          <div className="header-right">
            <div className="session-timer">
              Session Time : <span>{loginDuration}</span>
            </div>
          </div>
          
          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
        
        <div className="dashboard-cards">
          <div className="card">
            <h4>Total Users</h4>
            <p>50 Users</p>
          </div>
          <div className="card">
            <h4>Active Sessions</h4>
            <p>8 Active</p>
          </div>
          <div className="card">
            <h4>Reports</h4>
            <p>2 New</p>
          </div>
        </div>

        <Outlet />
        
      </main>
    </div>
  );
};

export default AdminDashboard;
