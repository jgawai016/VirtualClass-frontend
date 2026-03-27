import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../Home/API";
import "../../style/ResultPage.css";

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const examId = location.state?.examId;
  const studentId = location.state?.studentId;

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!examId || !studentId) return;

    const fetchResult = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await api.get(
          `/api/exam-attempt/result?examId=${examId}&studentId=${studentId}`
        );

        if (res.data) {
          setResult(res.data);
        } else {
          setError("Result not found.");
        }
      } catch (err) {
        console.error(err);
        setError("Error fetching result.");
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, [examId, studentId]);

  if (!examId || !studentId) return <p className="error">Error: Missing exam or student info.</p>;
  if (loading) return <p>Loading result...</p>;
  if (error) return <p className="error">{error}</p>;

  const percentage = ((result.obtainedMarks / result.totalMarks) * 100).toFixed(2);

  return (
    <div className="result-page">
      <h2>Exam Result</h2>

      <p><strong>Exam ID:</strong> {examId}</p>
      <p><strong>Student ID:</strong> {studentId}</p>
      <p><strong>Total Marks:</strong> {result.totalMarks}</p>
      <p><strong>Obtained Marks:</strong> {result.obtainedMarks}</p>
      <p><strong>Percentage:</strong> {percentage}%</p>

      <button onClick={() => navigate("/studentdashboard")} className="back-btn">
        Back to Dashboard
      </button>
    </div>
  );
};

export default ResultPage;