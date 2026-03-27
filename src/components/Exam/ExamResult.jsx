import { useEffect, useState } from "react";
import api from "../Home/API";

const ExamResults = ({ examId }) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await api.get(`/api/exam-attempt/results/${examId}`);
        setResults(res.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch results");
      } finally {
        setLoading(false);
      }
    };

    if (examId) fetchResults();
  }, [examId]);

  return (
    <div className="exam-results-container">
      <h2>Exam Results</h2>

      {loading && <p>Loading results...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && results.length === 0 && <p>No results available</p>}

      {results.length > 0 && (
        <table className="results-table">
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Marks Obtained</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, index) => (
              <tr key={index}>
                <td>{r.studentId}</td>
                <td>
                  {r.obtainedMarks} / {r.totalMarks}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ExamResults;