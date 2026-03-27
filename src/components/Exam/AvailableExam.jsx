import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Home/API";

const AvailableExams = ({ classCode, studentId }) => {

  const [exams, setExams] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {

    if (!classCode) return;

    fetchExams();

  }, [classCode]);

  const fetchExams = async () => {
    try {

      const res = await api.get(`/api/exams/class/${classCode}`);
      setExams(res.data);

    } catch (err) {

      console.error(err);
      setError("Failed to load exams");

    } finally {

      setLoading(false);

    }
  };

  return (
    <div>

      <h2>Available Exams</h2>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p>Loading exams...</p>
      ) : exams.length === 0 ? (
        <p>No exams available</p>
      ) : (

        exams.map((exam) => (

          <div
            key={exam.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              margin: "10px"
            }}
          >

            <h3>{exam.title}</h3>

            <p>{exam.description || "No description"}</p>

            <p>
              Start:{" "}
              {exam.startTime
                ? new Date(exam.startTime).toLocaleString()
                : "N/A"}
            </p>

            <p>
              End:{" "}
              {exam.endTime
                ? new Date(exam.endTime).toLocaleString()
                : "N/A"}
            </p>

            <button
              onClick={() =>
                navigate(`/start-exam/${exam.id}/${studentId}`)
              }
            >
              Start Exam
            </button>

          </div>

        ))

      )}

    </div>
  );
};

export default AvailableExams;