import { useEffect, useState } from "react";
import axios from "axios";
import "../../style/AdminClassDetails.css";

const AdminClassDetails = () => {
  const [classes, setClasses] = useState([]);
  const [error, setError] = useState("");
  const [editingClass, setEditingClass] = useState(null);
  const [updatedName, setUpdatedName] = useState("");
  const [updatedSubject, setUpdatedSubject] = useState("");

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/classes/allclass");
      const classList = res.data;

      // Fetch student count for each class
      const withCounts = await Promise.all(
        classList.map(async (cls) => {
          try {
            const countRes = await axios.get(
              `http://localhost:8080/api/enrollment/class/${cls.classCode}/students/count`
            );
            return { ...cls, studentCount: countRes.data };
          } catch (err) {
            console.error("Error fetching count for class:", cls.classCode, err);
            return { ...cls, studentCount: 0 };
          }
        })
      );

      setClasses(withCounts);
    } catch (err) {
      setError("Failed to load classes");
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this class?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/classes/deleteClass/${id}`);
      setClasses(classes.filter((c) => c.id !== id));
      alert("Class deleted successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to delete class");
    }
  };

  const handleUpdate = async (id) => {
    try {
      await axios.put(`http://localhost:8080/api/classes/updateClass/${id}`, {
        className: updatedName,
        subject: updatedSubject,
      });
      setClasses(
        classes.map((c) =>
          c.id === id ? { ...c, className: updatedName, subject: updatedSubject } : c
        )
      );
      setEditingClass(null);
      alert("Class updated successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to update class");
    }
  };

  return (
    <div className="class-container">
      <h2>🏫 Class Details</h2>
      {error && <p className="error">{error}</p>}

      <div className="table-wrapper">
        <table className="class-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Class Code</th>
              <th>Class Name</th>
              <th>Subject</th>
              <th>Teacher</th>
              <th>Enrolled Students</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {classes.length > 0 ? (
              classes.map((cls) => (
                <tr key={cls.id}>
                  <td>{cls.id}</td>
                  <td>{cls.classCode}</td>
                  <td>
                    {editingClass === cls.id ? (
                      <input
                        value={updatedName}
                        onChange={(e) => setUpdatedName(e.target.value)}
                      />
                    ) : (
                      cls.className
                    )}
                  </td>
                  <td>
                    {editingClass === cls.id ? (
                      <input
                        value={updatedSubject}
                        onChange={(e) => setUpdatedSubject(e.target.value)}
                      />
                    ) : (
                      cls.subject
                    )}
                  </td>
                  <td>{cls.teacherName || "N/A"}</td>
                  <td>{cls.studentCount}</td>
                  <td className="actions">
                    {editingClass === cls.id ? (
                      <>
                        <button
                          onClick={() => handleUpdate(cls.id)}
                          className="save-btn"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingClass(null)}
                          className="cancel-btn"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setEditingClass(cls.id);
                            setUpdatedName(cls.className);
                            setUpdatedSubject(cls.subject);
                          }}
                          className="edit-btn"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(cls.id)}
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
                <td colSpan="7" className="no-classes">
                  No Classes Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminClassDetails;
