import { useEffect, useState } from "react";
import api from "../Home/API";
import "../../style/AllEnrolledStudents.css"

const AllEnrolledStudents = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      const res = await api.get("/api/enrollment/all");
      setEnrollments(res.data);
    } catch (err) {
      setError("Failed to load enrolled students");
      console.error(err);
    }
  };

  return (
    <div className="enrollment-container">
      <h2>👩‍🎓 All Enrolled Students</h2>
      {error && <p className="error">{error}</p>}

      <div className="table-wrapper">
        <table className="enrollment-table">
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Student Name</th>
              <th>Email</th>
              <th>Class Code</th>
              <th>Class Name</th>
            </tr>
          </thead>
          <tbody>
            {enrollments.length > 0 ? (
              enrollments.map((e, index) => (
                <tr key={`${e.studentId}-${e.classCode}`}>
                  <td>{e.studentId}</td>
                  <td>{e.studentName}</td>
                  <td>{e.email}</td>
                  <td>{e.classCode}</td>
                  <td>{e.className}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="no-enrollments">
                  No Enrollments Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllEnrolledStudents;
