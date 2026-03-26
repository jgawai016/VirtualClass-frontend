import { useState, useEffect } from "react";
import axios from "axios";
import "../../style/MyClasses.css";
import { useNavigate } from "react-router-dom";
import { Outlet } from "react-router-dom";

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

  const fetchClasses = () => {
    axios.get(`http://localhost:8080/api/classes/teacher/${teacherId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(res => setClasses(res.data))
    .catch(err => console.error(err));
  };

  // Create class
  const handleCreateClass = () => {

    const newClass = {
      className,
      subject,
      teacherId
    };

    axios.post("http://localhost:8080/api/classes/createClass",
      newClass,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )
    .then(() => {
      setClassName("");
      setSubject("");
      setShowForm(false);
      fetchClasses(); // refresh list
    })
    .catch(err => console.error(err));
  };

  const goToClassDetails = (classCode) => {
  // pass classCode in URL
  console.log(className);
  navigate(`/teacher/classDetail/${classCode}`);
};

  return (
  <div className="classes-container">

    <div className="classes-header">
      <h3>My Classes</h3>
      <button 
        className="create-btn"
        onClick={() => setShowForm(!showForm)}
      >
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

        <button 
          className="save-btn"
          onClick={handleCreateClass}
       >
  Save Class
</button>
      </div>
    )}

   <div className="class-list">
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
              onClick={() => goToClassDetails(cls.className)} // send classCode instead of id
            >
              View Details
            </button>
          </div>
        ))}
      </div>
      <Outlet />
  </div>
);
}

export default MyClasses;