import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const ClassStudents = () => {
  const { classCode } = useParams(); // e.g., ADV-ZDTS5
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token"); // if auth required
        const response = await axios.get(
          `http://localhost:8080/api/classes/${classCode}/students`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setStudents(response.data); // your DTO list from backend
      } catch (err) {
        console.error(err);
        setError("Failed to fetch students");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, [classCode]);

  if (loading) return <p>Loading students...</p>;
  if (error) return <p>{error}</p>;
  if (students.length === 0) return <p>No students found in this class.</p>;

  return (
    <div>
      <h2>Students in Class: {classCode}</h2>
      <table border="1" style={{ width: "100%", textAlign: "left" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.fullName}</td>
              <td>{student.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ClassStudents;