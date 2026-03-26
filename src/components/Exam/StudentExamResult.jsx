import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

function ResultPage() {

  const location = useLocation();

  const examId = location.state?.examId;
  const studentId = location.state?.studentId;

  const [result, setResult] = useState(null);

  useEffect(() => {

    if (!examId || !studentId) return;

    axios.get(
      `http://localhost:8080/api/exam-attempt/result?examId=${examId}&studentId=${studentId}`
    )
    .then(res => {

      setResult(res.data);

    })
    .catch(err => {

      console.error(err);
      alert("Error fetching result");

    });

  }, [examId, studentId]);

  if (!examId || !studentId)
    return <p>Error: Missing exam or student info</p>;

  if (!result)
    return <p>Loading result...</p>;

  return (
    <div className="result-page">

      <h2>Exam Result</h2>

      <p><b>Exam ID:</b> {examId}</p>
      <p><b>Student ID:</b> {studentId}</p>

      <p><b>Total Marks:</b> {result.totalMarks}</p>
      <p><b>Obtained Marks:</b> {result.obtainedMarks}</p>

    </div>
  );
}

export default ResultPage;