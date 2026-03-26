import { useState } from "react";
import axios from "axios";
import "../../style/CreateAssignment.css";

const CreateAssignment = ({ classCode, teacherId }) => {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {

    e.preventDefault();

    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);
    formData.append("classCode", classCode);
    formData.append("teacherId", teacherId);
    formData.append("deadline", deadline);
    formData.append("file", file);

    try {

      await axios.post(
        "http://localhost:8080/api/assignments/create",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert("Assignment Created!");

      setTitle("");
      setDescription("");
      setDeadline("");
      setFile(null);

    } catch (error) {
      console.error(error);
    }

  };

  return (

    <div className="create-assignment-card">

      <h3>Create Assignment</h3>

      <form className="assignment-form" onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Assignment Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Assignment Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="datetime-local"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          required
        />

        <input
          className="file-input"
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button className="create-btn">
          Create Assignment
        </button>

      </form>

    </div>

  );
};

export default CreateAssignment;