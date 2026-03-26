import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import '../../style/ExamQuestion.css';

const ExamQuestions = () => {
  const { examId } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([
    { question: "", optionA: "", optionB: "", optionC: "", optionD: "", correctAnswer: "A", marks: 1 },
  ]);

  const [showPreview, setShowPreview] = useState(false);

  const addQuestion = () => {
    setQuestions([...questions, { question: "", optionA: "", optionB: "", optionC: "", optionD: "", correctAnswer: "A", marks: 1 }]);
  };

  const handleChange = (index, field, value) => {
    const updated = [...questions];
    updated[index][field] = value;
    setQuestions(updated);
  };

  const saveQuestions = async () => {
    try {
      for (let q of questions) {
        await axios.post(`http://localhost:8080/api/questions/add`, {
          examId,
          question: q.question,
          optionA: q.optionA,
          optionB: q.optionB,
          optionC: q.optionC,
          optionD: q.optionD,
          correctAnswer: q.correctAnswer,
          marks: q.marks,
        });
      }
      alert("Questions saved!");
      navigate(`/teacher`); 
    } catch (err) {
      console.error(err);
      alert("Error saving questions");
    }
  };

  return (
    <div className="exam-questions-page">
      <h3 className="page-title">Add Questions</h3>

      {questions.map((q, idx) => (
        <div key={idx} className="question-card">
          <h4>Question {idx + 1}</h4>
          <input className="question-input" placeholder="Question" value={q.question} onChange={e => handleChange(idx, "question", e.target.value)} />
          <div className="options-grid">
            <input className="question-input" placeholder="Option A" value={q.optionA} onChange={e => handleChange(idx, "optionA", e.target.value)} />
            <input className="question-input" placeholder="Option B" value={q.optionB} onChange={e => handleChange(idx, "optionB", e.target.value)} />
            <input className="question-input" placeholder="Option C" value={q.optionC} onChange={e => handleChange(idx, "optionC", e.target.value)} />
            <input className="question-input" placeholder="Option D" value={q.optionD} onChange={e => handleChange(idx, "optionD", e.target.value)} />
          </div>
          <div className="question-meta">
            <label>
              Correct Answer:
              <select value={q.correctAnswer} onChange={e => handleChange(idx, "correctAnswer", e.target.value)}>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
              </select>
            </label>
            <label>Marks</label>
            <input type="number" className="marks-input" placeholder="Marks" value={q.marks} onChange={e => handleChange(idx, "marks", e.target.value)} />
          </div>
        </div>
      ))}

      <div className="question-actions">
        <button className="add-question-btn" onClick={addQuestion}>+ Add Another Question</button>
        <button className="save-questions-btn" onClick={saveQuestions}>Save All Questions</button>
        <button className="save-questions-btn" onClick={() => setShowPreview(true)}>Preview Exam</button>
      </div>

      {showPreview && (
        <div className="preview-modal">
          <div className="preview-content">
            <button className="close-preview-btn" onClick={() => setShowPreview(false)}>Close</button>
            <h3>Exam Preview</h3>
            {questions.map((q, idx) => (
              <div key={idx} className="preview-question">
                <h4>Question {idx + 1}: {q.question}</h4>
                <p>A: {q.optionA}</p>
                <p>B: {q.optionB}</p>
                <p>C: {q.optionC}</p>
                <p>D: {q.optionD}</p>
                <p><strong>Correct Answer:</strong> {q.correctAnswer}</p>
                <p><strong>Marks:</strong> {q.marks}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamQuestions;