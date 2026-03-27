import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getClassStudents } from "../../api/studentApi"; // ✅ import API function

const ClassStudents = () => {
  const { classCode } = useParams();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const data = await getClassStudents(classCode);
        setStudents(data);
        setError("");
      } catch (err) {
        setError("Failed to fetch students");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, [classCode]);

  if (loading)
    return <p style={{ textAlign: "center", marginTop: "20px" }}>Loading students...</p>;
  if (error)
    return <p style={{ textAlign: "center", marginTop: "20px", color: "red" }}>{error}</p>;
  if (students.length === 0)
    return <p style={{ textAlign: "center", marginTop: "20px" }}>No students found in this class.</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Students in Class: {classCode}</h2>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
        <thead>
          <tr style={{ backgroundColor: "#0f766e", color: "white" }}>
            <th style={{ padding: "10px", border: "1px solid #ccc" }}>ID</th>
            <th style={{ padding: "10px", border: "1px solid #ccc" }}>Full Name</th>
            <th style={{ padding: "10px", border: "1px solid #ccc" }}>Email</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id} style={{ borderBottom: "1px solid #ccc" }}>
              <td style={{ padding: "10px" }}>{student.id}</td>
              <td style={{ padding: "10px" }}>{student.fullName}</td>
              <td style={{ padding: "10px" }}>{student.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ClassStudents;