import { useState, useEffect } from "react";
import axios from "axios";
import { MdSchool } from "react-icons/md";
import "../../style/EnrollmentForm.css";
import { useNavigate } from "react-router-dom";
import MyClasses from "./MyClasses";

const EnrollmentForm = () => {

  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  const [classes, setClasses] = useState([]);
  const [classCode, setClassCode] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const fetchClasses = () => {
    axios.get(
      `http://localhost:8080/api/enrollment/student/${userId}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    )
    .then(res => setClasses(res.data))
    .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const handleEnroll = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:8080/api/enrollment/enroll",
        {
          studentId: userId,
          classCode: classCode
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setMessage("Enrollment Successful ✅");
      setClassCode("");
      fetchClasses();

    } catch (error) {

      setMessage("Enrollment Failed ❌");

    }

  };

  return (

    <div className="enroll-container">

      <div className="enroll-card">

        <div className="enroll-header">
          <MdSchool className="school-icon"/>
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

          <button type="submit">
            Enroll Now
          </button>

        </form>

        {message && (
          <p className="enroll-message">{message}</p>
        )}

      </div>

      <MyClasses />

    </div>
  );
};

export default EnrollmentForm;