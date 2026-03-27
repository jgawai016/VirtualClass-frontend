import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Home/API";
import "../../style/CreateExam.css";

const CreateExam = ({ classCode, teacherId }) => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [examDetails, setExamDetails] = useState({
    title: "",
    description: "",
    startTime: "",
    endTime: "",
  });

  const handleChange = (e) => {
    setExamDetails({
      ...examDetails,
      [e.target.name]: e.target.value,
    });
  };

  const saveExamDetails = async () => {
    try {
      setLoading(true);

      // ✅ Trim values
      const cleanedData = {
        title: examDetails.title.trim(),
        description: examDetails.description.trim(),
        startTime: examDetails.startTime,
        endTime: examDetails.endTime,
      };

      // ✅ Validation
      if (!cleanedData.title || !cleanedData.startTime || !cleanedData.endTime) {
        alert("Please fill all required fields");
        return;
      }

      // ✅ Time validation
      if (new Date(cleanedData.endTime) <= new Date(cleanedData.startTime)) {
        alert("End time must be after start time");
        return;
      }

      const res = await api.post("/api/exams/create", {
        ...cleanedData,
        classCode,
        teacherId,
      });

      const examId = res.data.id;

      // ✅ Navigate to next step
      navigate(`/teacher/exam/${examId}/questions`);

    } catch (err) {
      console.error(err);

      // ✅ Better error message
      alert(err.response?.data?.message || "Error creating exam");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Disable button if invalid
  const isFormValid =
    examDetails.title.trim() &&
    examDetails.startTime &&
    examDetails.endTime;

  return (
    <div className="create-exam-form-card w-75">
      <h3 className="exam-form-title">Create Exam Details</h3>

      <input
        className="exam-input"
        name="title"
        placeholder="Exam Title"
        value={examDetails.title}
        onChange={handleChange}
        required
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
        required
      />

      <label className="exam-label">End Time:</label>
      <input
        className="exam-input"
        type="datetime-local"
        name="endTime"
        value={examDetails.endTime}
        onChange={handleChange}
        required
      />

      <button
        className="exam-next-btn"
        onClick={saveExamDetails}
        disabled={!isFormValid || loading}
      >
        {loading ? "Creating..." : "Next: Add Questions"}
      </button>
    </div>
  );
};

export default CreateExam;