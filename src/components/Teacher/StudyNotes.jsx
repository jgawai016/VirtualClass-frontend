import { useState, useEffect } from "react";
import { FaUpload, FaFileAlt, FaEye, FaDownload } from "react-icons/fa";
import "../../style/StudyNotes.css";
import axios from "axios";

const StudyNotes = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [classes, setClasses] = useState([]);
  const [classCode, setClassCode] = useState("");

  // Load materials for selected class
  const loadMaterials = async (code) => {
    if (!code) return;
    try {
      const res = await axios.get(`http://localhost:8080/api/materials/class/${code}`);
      console.log("Materials API response:", res.data);
      setMaterials(Array.isArray(res.data) ? res.data : res.data.materials || []);
    } catch (err) {
      console.error("Error fetching materials:", err);
    }
  };

  // Upload new material
  const handleUpload = async (e) => {
    e.preventDefault();

    if (!title || !file || !classCode) {
      alert("Title, Class, and File are required!");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("classCode", classCode);   // always save classCode, not className
    formData.append("file", file);
    formData.append("date", date);
    formData.append("time", time);

    try {
      await axios.post("http://localhost:8080/api/materials/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert("Material uploaded successfully");

      // reload materials for this class
      await loadMaterials(classCode);

      // reset form
      setTitle("");
      setDescription("");
      setFile(null);
      setDate("");
      setTime("");
      document.querySelector("input[type='file']").value = "";
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  // Load teacher's classes
  useEffect(() => {
    const teacherId = localStorage.getItem("userId");
    if (!teacherId) return;

    axios.get(`http://localhost:8080/api/classes/teacher/${teacherId}`)
      .then(res => setClasses(res.data))
      .catch(err => console.error("Error fetching classes:", err));
  }, []);

  return (
    <div className="study-container">
      <h2 className="study-heading">📚 Study Materials</h2>

      <form className="upload-form" onSubmit={handleUpload}>
        {/* Select Class */}
        <div className="select-group">
          <label>Select Class</label>
          <div className="custom-select">
            <select
              value={classCode}
              onChange={(e) => {
                setClassCode(e.target.value);
                loadMaterials(e.target.value);
              }}
            >
              <option value="">Select Class</option>
              {classes.map((cls) => (
                <option key={cls.classCode} value={cls.classCode}>
                  {cls.classCode} - {cls.className}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Title */}
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            placeholder="Enter material title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Description */}
        <div className="form-group">
          <label>Description</label>
          <textarea
            placeholder="Enter short description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* File Upload */}
        <div className="form-group">
          <label>Upload File</label>
          <input
            type="file"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
        </div>

        {/* Date & Time */}
        <div className="form-row">
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </div>

        <button className="upload-btn">
          <FaUpload /> Upload Material
        </button>
      </form>

      {/* Materials Grid */}
      <div className="materials-grid">
        {materials.length === 0 ? (
          <p className="no-materials">No materials uploaded for this class yet.</p>
        ) : (
          materials.map((item) => (
            <div key={item.id} className="material-card">
              <div className="file-icon">
                <FaFileAlt />
              </div>

              <h4 className="material-title">{item.title}</h4>
              <p className="material-description">{item.description || "No description provided."}</p>

              <span className="file-name">{item.fileName}</span>

              <div className="material-time">
                📅 {item.uploadDate || "N/A"} ⏰ {item.uploadTime || "N/A"}
              </div>

              <div className="material-actions">
                <a
                  href={`http://localhost:8080/api/materials/view/${item.fileName}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  <FaEye /> View
                </a>
                <a
                  href={`http://localhost:8080/api/materials/download/${item.fileName}`}
                  className="btn"
                >
                  <FaDownload /> Download
                </a>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StudyNotes;
