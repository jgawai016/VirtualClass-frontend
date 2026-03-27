import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../Home/API";
import "../../style/ExamQuestion.css";

const ExamQuestions = () => {
  const { examId } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([
    {
      question: "",
      optionA: "",
      optionB: "",
      optionC: "",
      optionD: "",
      correctAnswer: "A",
      marks: 1,
    },
  ]);

  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(false);

  // Add Question
  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        question: "",
        optionA: "",
        optionB: "",
        optionC: "",
        optionD: "",
        correctAnswer: "A",
        marks: 1,
      },
    ]);
  };

  //Remove Question
  const removeQuestion = (index) => {
    const updated = questions.filter((_, i) => i !== index);
    setQuestions(updated);
  };

  // Handle Change
  const handleChange = (index, field, value) => {
    const updated = [...questions];
    updated[index][field] =
      field === "marks" ? Number(value) : value;
    setQuestions(updated);
  };

  //Validation
  const validateQuestions = () => {
    for (let q of questions) {
      if (
        !q.question.trim() ||
        !q.optionA.trim() ||
        !q.optionB.trim() ||
        !q.optionC.trim() ||
        !q.optionD.trim()
      ) {
        return "All fields are required";
      }
      if (q.marks <= 0) {
        return "Marks must be greater than 0";
      }
    }
    return null;
  };

  //Save Questions
  const saveQuestions = async () => {
    const errorMsg = validateQuestions();
    if (errorMsg) {
      alert(errorMsg);
      return;
    }

    try {
      setLoading(true);

      // Optimized API calls (parallel)
      await Promise.all(
        questions.map((q) =>
          api.post("/api/questions/add", {
            examId,
            question: q.question.trim(),
            optionA: q.optionA.trim(),
            optionB: q.optionB.trim(),
            optionC: q.optionC.trim(),
            optionD: q.optionD.trim(),
            correctAnswer: q.correctAnswer,
            marks: q.marks,
          })
        )
      );

      alert("Questions saved successfully!");
      navigate("/teacher");

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error saving questions");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="exam-questions-page">
      <h3 className="page-title">Add Questions</h3>

      {questions.map((q, idx) => (
        <div key={idx} className="question-card">
          <div className="question-header">
            <h4>Question {idx + 1}</h4>

            {questions.length > 1 && (
              <button
                className="delete-btn"
                onClick={() => removeQuestion(idx)}
              >
                ❌ Remove
              </button>
            )}
          </div>

          <input
            className="question-input"
            placeholder="Question"
            value={q.question}
            onChange={(e) =>
              handleChange(idx, "question", e.target.value)
            }
          />

          <div className="options-grid">
            <input
              className="question-input"
              placeholder="Option A"
              value={q.optionA}
              onChange={(e) =>
                handleChange(idx, "optionA", e.target.value)
              }
            />
            <input
              className="question-input"
              placeholder="Option B"
              value={q.optionB}
              onChange={(e) =>
                handleChange(idx, "optionB", e.target.value)
              }
            />
            <input
              className="question-input"
              placeholder="Option C"
              value={q.optionC}
              onChange={(e) =>
                handleChange(idx, "optionC", e.target.value)
              }
            />
            <input
              className="question-input"
              placeholder="Option D"
              value={q.optionD}
              onChange={(e) =>
                handleChange(idx, "optionD", e.target.value)
              }
            />
          </div>

          <div className="question-meta">
            <label>
              Correct Answer:
              <select
                value={q.correctAnswer}
                onChange={(e) =>
                  handleChange(idx, "correctAnswer", e.target.value)
                }
              >
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
              </select>
            </label>

            <label>Marks</label>
            <input
              type="number"
              className="marks-input"
              value={q.marks}
              min="1"
              onChange={(e) =>
                handleChange(idx, "marks", e.target.value)
              }
            />
          </div>
        </div>
      ))}

      <div className="question-actions">
        <button className="add-question-btn" onClick={addQuestion}>
          + Add Another Question
        </button>

        <button
          className="save-questions-btn"
          onClick={saveQuestions}
          disabled={loading}
        >
          {loading ? "Saving..." : "Save All Questions"}
        </button>

        <button
          className="save-questions-btn"
          onClick={() => setShowPreview(true)}
        >
          Preview Exam
        </button>
      </div>

      {/*Preview */}
      {showPreview && (
        <div className="preview-modal">
          <div className="preview-content">
            <button
              className="close-preview-btn"
              onClick={() => setShowPreview(false)}
            >
              Close
            </button>

            <h3>Exam Preview</h3>

            {questions.map((q, idx) => (
              <div key={idx} className="preview-question">
                <h4>
                  Question {idx + 1}: {q.question}
                </h4>
                <p>A: {q.optionA}</p>
                <p>B: {q.optionB}</p>
                <p>C: {q.optionC}</p>
                <p>D: {q.optionD}</p>
                <p>
                  <strong>Correct:</strong> {q.correctAnswer}
                </p>
                <p>
                  <strong>Marks:</strong> {q.marks}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamQuestions;