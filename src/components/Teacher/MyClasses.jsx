import { useState, useEffect } from "react";
import api from "../Home/API"; // your axios instance
import "../../style/MyClasses.css";
import { useNavigate, Outlet } from "react-router-dom";

const MyClasses = () => {
  const [classes, setClasses] = useState([]);
  const [className, setClassName] = useState("");
  const [subject, setSubject] = useState("");
  const [showForm, setShowForm] = useState(false);

  const navigate = useNavigate();
  const teacherId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  // Fetch teacher classes
  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const res = await api.get(`/api/classes/teacher/${teacherId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setClasses(res.data);
    } catch (err) {
      console.error("Failed to fetch classes:", err);
    }
  };

  // Create class
  const handleCreateClass = async () => {
    if (!className || !subject) return alert("All fields are required!");

    const newClass = { className, subject, teacherId };

    try {
      await api.post("/api/classes/createClass", newClass, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setClassName("");
      setSubject("");
      setShowForm(false);
      fetchClasses(); // refresh list
    } catch (err) {
      console.error("Failed to create class:", err);
      alert("Could not create class");
    }
  };

  // Navigate to class detail page
  const goToClassDetails = (classCode) => {
    navigate(`/teacher/classDetail/${classCode}`); // ✅ pass classCode
  };

  return (
    <div className="classes-container">
      <div className="classes-header">
        <h3>My Classes</h3>
        <button className="create-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "Create Class"}
        </button>
      </div>

      {showForm && (
        <div className="create-class-form">
          <input
            type="text"
            placeholder="Class Name"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
          <button className="save-btn" onClick={handleCreateClass}>
            Save Class
          </button>
        </div>
      )}

      <div className="class-list">
        {classes.length === 0 && <p>No classes created yet.</p>}
        {classes.map((cls) => (
          <div key={cls.id} className="class-card">
            <div className="card-top">
              <h4>{cls.className}</h4>
              <span className="code-badge">{cls.classCode}</span>
            </div>
            <p className="subject">
              <strong>Subject:</strong> {cls.subject}
            </p>
            <button
              className="view-btn"
              onClick={() => goToClassDetails(cls.classCode)} // ✅ fixed
            >
              View Details
            </button>
          </div>
        ))}
      </div>

      <Outlet />
    </div>
  );
};

export default MyClasses;