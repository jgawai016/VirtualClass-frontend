import { useState, useEffect } from "react";
import { MdSchool } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import api from "../Home/API"; // ✅ Use API instance
import "../../style/EnrollmentForm.css";
import MyClasses from "./MyClasses";

const EnrollmentForm = () => {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  const [classes, setClasses] = useState([]);
  const [classCode, setClassCode] = useState("");
  const [message, setMessage] = useState("");

  // Fetch enrolled classes
  const fetchClasses = async () => {
    try {
      const res = await api.get(`/api/enrollment/student/${userId}`);
      setClasses(res.data);
    } catch (err) {
      console.error("Failed to fetch classes:", err);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  // Handle enrollment
  const handleEnroll = async (e) => {
    e.preventDefault();

    try {
      await api.post("/api/enrollment/enroll", {
        studentId: userId,
        classCode: classCode
      });

      setMessage("Enrollment Successful ✅");
      setClassCode("");
      fetchClasses();
    } catch (err) {
      console.error("Enrollment error:", err);
      setMessage("Enrollment Failed ❌");
    }
  };

  return (
    <div className="enroll-container">
      <div className="enroll-card">
        <div className="enroll-header">
          <MdSchool className="school-icon" />
          <h2>Join a Class</h2>
        </div>

        <form onSubmit={handleEnroll}>
          <input
            type="text"
            placeholder="Enter Class Code"
            value={classCode}
            onChange={(e) => setClassCode(e.target.value)}
            required
          />

          <button type="submit">Enroll Now</button>
        </form>

        {message && <p className="enroll-message">{message}</p>}
      </div>

      <MyClasses classes={classes} refreshClasses={fetchClasses} />
    </div>
  );
};

export default EnrollmentForm;