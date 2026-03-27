import { useState } from "react";
import api from "../Home/API";

const SubmitAssignment = ({ assignmentId, studentId }) => {

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {

    if (!file) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("assignmentId", assignmentId);
    formData.append("studentId", studentId);
    formData.append("file", file);

    try {

      setLoading(true); // start loading

      await api.post("/api/submissions/submit", formData);

      alert("Assignment Submitted");

      setFile(null); // reset file

    } catch (error) {

      console.error(error);
      alert("Submission failed");

    } finally {

      setLoading(false); // stop loading

    }
  };

  return (
    <div>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button disabled={loading} onClick={handleSubmit}>
        {loading ? "Submitting..." : "Submit Assignment"}
      </button>

    </div>
  );
};

export default SubmitAssignment;