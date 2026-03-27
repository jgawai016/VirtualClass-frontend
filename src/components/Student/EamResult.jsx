import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../Home/API";  // ✅ Use your API instance
import "../../style/ExamResult.css";

const ExamResult = () => {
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
        setError("Failed to load result.");
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, [examId, studentId]);

  if (!examId || !studentId) return <p className="error">Invalid result request</p>;
  if (loading) return <p className="result-loading">Loading result...</p>;
  if (error) return <p className="error">{error}</p>;

  const percentage = Math.round((result.obtainedMarks / result.totalMarks) * 100);
  const passed = percentage >= 40;

  return (
    <div className="exam-result-page">
      <div className="result-card">
        <h2 className="result-title">Exam Result</h2>

        <div className="result-info">
          <p><b>Exam ID:</b> {examId}</p>
          <p><b>Student ID:</b> {studentId}</p>
        </div>

        <div className="score-box">
          <h3>Your Score</h3>

          <div className="score-number">
            {result.obtainedMarks} / {result.totalMarks}
          </div>

          <div className="percentage">{percentage}%</div>

          <div className={`status ${passed ? "pass" : "fail"}`}>
            {passed ? "PASS 🎉" : "FAIL"}
          </div>
        </div>

        <button className="dashboard-btn" onClick={() => navigate("/studentdashboard")}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default ExamResult;