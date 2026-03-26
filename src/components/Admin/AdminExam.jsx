import { useEffect, useState } from "react";
import axios from "axios";
import "../../style/AdminExam.css";

const AdminExam = () => {
  const [exams, setExams] = useState([]);
  const [error, setError] = useState("");
  const [editingExam, setEditingExam] = useState(null);
  const [updatedTitle, setUpdatedTitle] = useState("");
  const [updatedStatus, setUpdatedStatus] = useState("");

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/exams/all"); 
      setExams(res.data);
    } catch (err) {
      setError("Failed to load exams");
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this exam?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/exams/delete/${id}`);
      setExams(exams.filter((e) => e.id !== id));
      alert("Exam deleted successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to delete exam");
    }
  };

  const handleUpdate = async (id) => {
    try {
      await axios.put(`http://localhost:8080/api/exams/update/${id}`, {
        title: updatedTitle,
        status: updatedStatus,
      });
      setExams(
        exams.map((e) =>
          e.id === id ? { ...e, title: updatedTitle, status: updatedStatus } : e
        )
      );
      setEditingExam(null);
      alert("Exam updated successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to update exam");
    }
  };

  return (
    <div className="exam-container">
      <h2>📝 Exam Management</h2>
      {error && <p className="error">{error}</p>}

      <div className="table-wrapper">
        <table className="exam-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Class Code</th>
              <th>Teacher</th>
              <th>Status</th>
              <th>Scheduled Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {exams.length > 0 ? (
              exams.map((exam) => (
                <tr key={exam.id}>
                  <td>{exam.id}</td>
                  <td>
                    {editingExam === exam.id ? (
                      <input
                        value={updatedTitle}
                        onChange={(e) => setUpdatedTitle(e.target.value)}
                      />
                    ) : (
                      exam.title
                    )}
                  </td>
                  <td>{exam.classCode}</td>
                  <td>{exam.teacherName || "N/A"}</td>
                  <td>
                    {editingExam === exam.id ? (
                      <select
                        value={updatedStatus}
                        onChange={(e) => setUpdatedStatus(e.target.value)}
                      >
                        <option value="SCHEDULED">Scheduled</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="CANCELLED">Cancelled</option>
                      </select>
                    ) : (
                      exam.status
                    )}
                  </td>
                  <td>
                    {exam.scheduledAt
                      ? new Date(exam.scheduledAt).toLocaleString()
                      : "N/A"}
                  </td>
                  <td className="actions">
                    {editingExam === exam.id ? (
                      <>
                        <button
                          onClick={() => handleUpdate(exam.id)}
                          className="save-btn"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingExam(null)}
                          className="cancel-btn"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setEditingExam(exam.id);
                            setUpdatedTitle(exam.title);
                            setUpdatedStatus(exam.status);
                          }}
                          className="edit-btn"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(exam.id)}
                          className="delete-btn"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="no-exams">
                  No Exams Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminExam;
