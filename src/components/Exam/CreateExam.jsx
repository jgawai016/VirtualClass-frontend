import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import '../../style/CreateExam.css';

const CreateExam = ({ classCode, teacherId }) => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1 = exam details, 2 = add questions
  const [examDetails, setExamDetails] = useState({
    title: "",
    description: "",
    startTime: "",
    endTime: "",
  });

  const handleChange = (e) => {
    setExamDetails({ ...examDetails, [e.target.name]: e.target.value });
  };

  const saveExamDetails = async () => {
    try {
      const res = await axios.post("http://localhost:8080/api/exams/create", {
        ...examDetails,
        classCode,
        teacherId,
      });
      const examId = res.data.id; // backend should return created exam id
      // move to next step with examId
      navigate(`/teacher/exam/${examId}/questions`);
    } catch (err) {
      console.error(err);
      alert("Error creating exam details");
    }
  };

  if (step === 1) {
    return (
      <div className="create-exam-form-card w-75">
          <h3 className="exam-form-title">Create Exam Details</h3>

          <input
            className="exam-input"
            name="title"
            placeholder="Exam Title"
            value={examDetails.title}
            onChange={handleChange}
          />

          <textarea
            className="exam-input"
            name="description"
            placeholder="Description"
            value={examDetails.description}
            onChange={handleChange}
          />

          <label className="exam-label">Start Time:</label>
          <input
            className="exam-input"
            type="datetime-local"
            name="startTime"
            value={examDetails.startTime}
            onChange={handleChange}
          />

          <label className="exam-label">End Time:</label>
          <input
            className="exam-input"
            type="datetime-local"
            name="endTime"
            value={examDetails.endTime}
            onChange={handleChange}
          />

          <button className="exam-next-btn" onClick={saveExamDetails}>
            Next: Add Questions
          </button>
        </div>
    );
  }

  return null;
};

export default CreateExam;