import { useEffect, useState } from "react";
import axios from "axios";
import "../../style/AdminAssignment.css";

const AdminAssignment = () => {
  const [assignments, setAssignments] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/assignments/all");
      setAssignments(res.data);
    } catch (err) {
      setError("Failed to load assignments");
      console.error(err);
    }
  };

  return (
    <div className="assignment-container">
      <h2>📚 All Assignments</h2>
      {error && <p className="error">{error}</p>}

      <div className="table-wrapper">
        <table className="assignment-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Description</th>
              <th>Teacher</th>
              <th>Class</th>
              <th>Deadline</th>
            </tr>
          </thead>
          <tbody>
            {assignments.length > 0 ? (
              assignments.map((a) => (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>{a.title}</td>
                  <td>{a.description}</td>
                  <td>{a.teacherName || "N/A"}</td>
                  <td>{a.className || a.classCode}</td>
                  <td>{a.deadline ? new Date(a.deadline).toLocaleString() : "N/A"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="no-assignments">
                  No Assignments Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminAssignment;
