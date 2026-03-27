import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../style/TeacherExamList.css";

const TeacherExamList = ({ teacherId }) => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (teacherId) fetchExams();
  }, [teacherId]);

  const fetchExams = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/api/exams/teacher/${teacherId}`
      );
      setExams(res.data);
    } catch (err) {
      console.error("Error fetching exams:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <p className="text-center mt-20 text-gray-500 text-lg animate-pulse">
        Loading exams...
      </p>
    );
  }

  return (
    <div className="exam-list-page">
      <h2>My Exams</h2>

      {exams.length === 0 ? (
        <p className="text-center mt-5">No exams created yet.</p>
      ) : (
        <div className="exam-grid">
          {exams.map((exam) => (
            <div
              key={exam.id}
              className="exam-card"
              onClick={() => navigate(`/teacher/exam/${exam.id}`)}
            >
              <h3>{exam.title}</h3>
              <p>
                <strong>Class:</strong> {exam.classCode}
              </p>
              <p>
                <strong>Start:</strong>{" "}
                {new Date(exam.startTime).toLocaleString()}
              </p>
              <p>
                <strong>End:</strong> {new Date(exam.endTime).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TeacherExamList;