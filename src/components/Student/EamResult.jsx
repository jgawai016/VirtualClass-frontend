import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "../../style/ExamResult.css";

const ExamResult = () => {

  const location = useLocation();
  const navigate = useNavigate();

  const examId = location.state?.examId;
  const studentId = location.state?.studentId;

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    if (!examId || !studentId) return;

    axios
      .get(`http://localhost:8080/api/exam-attempt/result?examId=${examId}&studentId=${studentId}`)
      .then(res => {
        setResult(res.data);
      })
      .catch(err => {
        console.error(err);
        alert("Failed to load result");
      })
      .finally(() => setLoading(false));

  }, [examId, studentId]);

  if (!examId || !studentId)
    return <p>Invalid result request</p>;

  if (loading)
    return <p className="result-loading">Loading result...</p>;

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

          <div className="percentage">
            {percentage}%
          </div>

          <div className={`status ${passed ? "pass" : "fail"}`}>
            {passed ? "PASS 🎉" : "FAIL"}
          </div>

        </div>

        <button
          className="dashboard-btn"
          onClick={() => navigate("/studentdashboard")}
        >
          Back to Dashboard
        </button>

      </div>

    </div>
  );
};

export default ExamResult;