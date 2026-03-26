import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import SearchBar from "./SearchBar";
import "../style/ClassNavbar.css";

const ClassNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
    <nav className="navbar">
        <div className="logo">LearnHub</div>

        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={`nav-menu ${menuOpen ? "show" : ""}`}>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
              <li><Link to="/upcomingclasses" onClick={() => setMenuOpen(false)}>Upcoming Classes</Link></li>
              <li><Link to="/classform" onClick={() => setMenuOpen(false)}>Admin Login</Link></li>
              <li><Link to="/teacherlogin" onClick={() => setMenuOpen(false)}>Teacher Login</Link></li>
              <li><Link to="/studentlogin" onClick={() => setMenuOpen(false)}>Student Login</Link></li>
              <li><Link to="/guardianlogin" onClick={() => setMenuOpen(false)}>Guardian Login</Link></li>
        </ul>
      </nav>
    </>
  );
};

export default ClassNavbar;
