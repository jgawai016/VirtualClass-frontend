import { useEffect, useState } from "react";
import axios from "axios";
import "../../style/StudentsList.css";

const StudentsList = ({ classCode }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/students"); // Only students
        setStudents(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching students:", err);
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  const handleInvite = (studentEmail) => {
    const subject = encodeURIComponent("Invitation to Join Class");
    const body = encodeURIComponent(`Hi,\n\nYou are invited to join the class. Use this code to join: ${classCode}\n\nLink: http://localhost:3000/enroll\n\nThanks`);
    window.location.href = `mailto:${studentEmail}?subject=${subject}&body=${body}`;
  };

  if (loading) return <p className="loading">Loading students...</p>;

  return (
    <div className="students-container">
      <h2>Students List</h2>
      {students.length === 0 ? (
        <p className="no-students">No students found.</p>
      ) : (
        <div className="students-grid">
          {students.map((student) => (
            <div className="student-card" key={student.id}>
              <div className="student-avatar">
                {student.fullName ? student.fullName[0] : "S"}
              </div>
              <div className="student-info">
                <h3>{student.fullName || student.username}</h3>
                <p><strong>Email:</strong> {student.email}</p>
                <p><strong>Status:</strong> {student.status || "ACTIVE"}</p>
              </div>
              <button
                className="invite-btn"
                onClick={() => handleInvite(student.email)}
              >
                Invite
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentsList;