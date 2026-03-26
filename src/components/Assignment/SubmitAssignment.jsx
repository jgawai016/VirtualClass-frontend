import { useState } from "react";
import axios from "axios";

const SubmitAssignment = ({ assignmentId, studentId }) => {

  const [file, setFile] = useState(null);

  const handleSubmit = async () => {

    const formData = new FormData();

    formData.append("assignmentId", assignmentId);
    formData.append("studentId", studentId);
    formData.append("file", file);

    try {

      await axios.post(
        "http://localhost:8080/api/submissions/submit",
        formData
      );

      alert("Assignment Submitted");

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={handleSubmit}>
        Submit Assignment
      </button>

    </div>
  );
};

export default SubmitAssignment;