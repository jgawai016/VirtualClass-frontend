import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AutoLogout = () => {
  const navigate = useNavigate();

  useEffect(() => {

    // 10 minutes = 10 * 60 * 1000 ms
    const logoutTimer = setTimeout(() => {
      
      // Clear auth data (if stored)
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      alert("Session Expired! Please Login Again.");

      // Redirect to login page
      navigate("/classForm");

    }, 60 * 60 * 1000);

    // Cleanup (important)
    return () => clearTimeout(logoutTimer);

  }, [navigate]);

  return null;
};

export default AutoLogout;
