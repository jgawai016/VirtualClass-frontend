import { useEffect, useState } from "react";
import axios from "axios";
import "../../style/StudentAssignment.css";

const StudentAssignments = ({ classCode }) => {

  const [assignments, setAssignments] = useState([]);
  const [files, setFiles] = useState({});

  const studentId = localStorage.getItem("userId");

  useEffect(() => {
    if (classCode) {
      fetchAssignments();
    }
  }, [classCode]);

  const fetchAssignments = async () => {
  try {
    console.log("ClassCode:", classCode);
console.log("StudentId:", studentId);
    const res = await axios.get(
        `http://localhost:8080/api/submissions/class/${classCode}/${studentId}`
      );
      
    setAssignments(res.data);

  } catch (err) {
    console.error("Error fetching assignments:", err);
  }
};

  const handleFileChange = (assignmentId, file) => {

    setFiles(prev => ({
      ...prev,
      [assignmentId]: file
    }));

  };

  const handleSubmit = async (assignmentId) => {

    const file = files[assignmentId];

    if (!file) {
      alert("Select file first");
      return;
    }

    const formData = new FormData();

formData.append("assignmentId", assignmentId);
formData.append("studentId", studentId);
formData.append("classCode", classCode);
formData.append("file", file);

    try {

      await axios.post(
        "http://localhost:8080/api/submissions/submit",
        formData
      );

      alert("Assignment Submitted");

      fetchAssignments();

    } catch (err) {

      console.error(err);

    }

  };

  return (

    <div className="assignment-container">

      <h2>Class Assignments</h2>

      {assignments.length === 0 ? (
        <p>No assignments available</p>
      ) : (

        <table>

          <thead>
            <tr>
              <th>Title</th>
              <th>Deadline</th>
              <th>Download</th>
              <th>Upload</th>
              <th>Status</th>
              <th>Submitted Time</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {assignments.map(a => (

              <tr key={a.id}>

                <td>{a.title}</td>

                <td>{a.deadline}</td>

                <td>

                  {a.fileName && (

                    <a
                    href={`http://localhost:8080/api/assignments/download/${a.fileName}`}
                    download
                    className="download-btn"
                    >
                    Download
                    </a>

                  )}

                </td>

                <td>

                  {a.status === "SUBMITTED" ? (
                    "Uploaded"
                  ) : (
                    <input
                      type="file"
                      onChange={(e) =>
                        handleFileChange(a.id, e.target.files[0])
                      }
                    />
                  )}

                </td>

                <td
                  className={
                    a.status === "SUBMITTED"
                      ? "status-submitted"
                      : "status-pending"
                  }
                >
                  {a.status || "PENDING"}
                </td>

                <td>

                  {a.submittedAt
                    ? new Date(a.submittedAt).toLocaleString()
                    : "-"}

                </td>

                <td>

                  {a.status === "SUBMITTED" ? (

                    <span className="submitted-text">
                      ✔ Submitted
                    </span>

                  ) : (

                    <button
                      className="submit-btn"
                      onClick={() => handleSubmit(a.id)}
                    >
                      Submit
                    </button>

                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

    </div>

  );

};

export default StudentAssignments;