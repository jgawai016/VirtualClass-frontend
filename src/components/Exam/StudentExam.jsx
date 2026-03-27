import { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import api from "../Home/API"; // use your axios instance
import "../../style/StudentExam.css";

const StudentExam = () => {
  const { examId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const studentId = location.state?.studentId;

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [score, setScore] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!studentId) return;
    fetchQuestions();
  }, [examId, studentId]);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await api.get(`/api/questions/exam/${examId}`);
      setQuestions(res.data || []);
    } catch (err) {
      console.error(err);
      setError("Error fetching exam questions.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = async () => {
    if (submitting) return;

    const confirmSubmit = window.confirm("Are you sure you want to submit your exam?");
    if (!confirmSubmit) return;

    setSubmitting(true);
    setError("");

    try {
      const payload = {
        examId: parseInt(examId),
        studentId: studentId,
        answers: Object.keys(answers).map((qId) => ({
          questionId: parseInt(qId),
          selectedOption: answers[qId],
        })),
      };

      const res = await api.post("/api/exam-attempt/submit", payload);

      alert("Exam submitted successfully!");
      
      // navigate to results page
      navigate(`/studentdashboard/exam/${examId}/result`, { state: { studentId } });

      // set score if backend returns it
      if (res.data?.score !== undefined) {
        setScore(res.data.score);
      }

    } catch (err) {
      console.error(err);
      setError("Error submitting exam. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!studentId) return <p className="error">Error: Student not found. Please login again.</p>;
  if (loading) return <p>Loading questions...</p>;

  return (
    <div className="student-exam-page">
      <h2>Exam #{examId}</h2>

      {error && <p className="error">{error}</p>}
      {questions.length === 0 && <p>No questions found for this exam.</p>}

      {questions.map((q, idx) => (
        <div key={q.id} className="question-card">
          <h4>Q{idx + 1}: {q.question}</h4>
          <div className="options">
            {["A", "B", "C", "D"].map((option) => (
              <label key={option} className="option-label">
                <input
                  type="radio"
                  name={`question-${q.id}`}
                  value={option}
                  disabled={score !== null}
                  checked={answers[q.id] === option}
                  onChange={() => handleChange(q.id, option)}
                />
                {option}: {q[`option${option}`]}
              </label>
            ))}
          </div>
        </div>
      ))}

      {score === null && questions.length > 0 && (
        <button
          className="submit-exam-btn"
          onClick={handleSubmit}
          disabled={submitting}
        >
          {submitting ? "Submitting..." : "Submit Exam"}
        </button>
      )}

      {score !== null && (
        <div className="exam-score">
          <h3>
            Your Score: {score} / {questions.length} (
            {((score / questions.length) * 100).toFixed(2)}%)
          </h3>
          <button onClick={() => navigate("/studentdashboard")}>Back to Dashboard</button>
        </div>
      )}
    </div>
  );
};

export default StudentExam;