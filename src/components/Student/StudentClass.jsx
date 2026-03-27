import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../Home/API";
import "../../style/StudentClass.css";

import {
  FaEye,
  FaDownload,
  FaChalkboardTeacher,
  FaCalendarAlt,
  FaClipboardList,
  FaFileAlt,
  FaVideo
} from "react-icons/fa";

import StudentAssignments from "../Assignment/StudentAssignment";

const getFileIcon = (fileName) => {
  if (!fileName) return <FaFileAlt />;
  const ext = fileName.split(".").pop().toLowerCase();
  switch (ext) {
    case "pdf": return "📕";
    case "doc":
    case "docx": return "📗";
    case "ppt":
    case "pptx": return "📙";
    case "mp4":
    case "mov": return "🎬";
    case "zip": return "🗜️";
    default: return "📄";
  }
};

const StudentClass = () => {
  const { classCode } = useParams();
  const navigate = useNavigate();

  const [materials, setMaterials] = useState([]);
  const [teacher, setTeacher] = useState(null);
  const [schedule, setSchedule] = useState([]);
  const [exams, setExams] = useState([]);
  const [liveSession, setLiveSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [student, setStudent] = useState(null);

  // Load student from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setStudent(JSON.parse(storedUser));
  }, []);

  // Fetch class details including materials, teacher, schedule, exams
  useEffect(() => {
    const fetchClassDetails = async () => {
      if (!classCode) return;
      try {
        // Materials
        const matRes = await api.get(`/api/materials/class/${classCode}`);
        setMaterials(matRes.data || []);

        // Class info
        const classRes = await api.get(`/api/classes/code/${classCode}`);
        const data = classRes.data;

        // Teacher info
        if (data.teacher) setTeacher(data.teacher);
        else if (data.teacherInfo) setTeacher(data.teacherInfo);
        else if (data.teacherId) {
          const teacherRes = await api.get(`/api/personalinfo/getInfoById/${data.teacherId}`);
          setTeacher(teacherRes.data);
        }

        setSchedule(data.schedule || []);

        // Exams
        const examRes = await api.get(`/api/exams/class/${classCode}`);
        setExams(examRes.data || []);
      } catch (error) {
        console.error("Error fetching class details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchClassDetails();
  }, [classCode]);

  // Live session check every 5 seconds
  useEffect(() => {
    if (!classCode) return;

    const checkLiveSession = async () => {
      try {
        const res = await api.get(`/api/live/status/${classCode}`);
        setLiveSession(res.data);
      } catch (err) {
        console.error("Error checking live session:", err);
        setLiveSession(null);
      }
    };

    checkLiveSession();
    const interval = setInterval(checkLiveSession, 5000);
    return () => clearInterval(interval);
  }, [classCode]);

  const joinSession = async () => {
    try {
      const res = await api.get(`/api/live/join/${classCode}`);
      const session = res.data;

      if (!session || !session.token) {
        alert("No active session or no token found.");
        return;
      }

      navigate(`/student/meeting/${classCode}`, { state: { session } });
    } catch (err) {
      console.error("Cannot join session:", err);
      alert("No active session or you are not enrolled in this class.");
    }
  };

  return (
    <div className="student-class-container">
      {/* Class Header */}
      <div className="class-header">
        <div className="class-header-content">
          <h2>📘 Class Details</h2>
          <p className="class-code">Class Code: <span>{classCode}</span></p>
        </div>
      </div>

      {/* Teacher Info */}
      {teacher && (
        <div className="section teacher-section card">
          <div className="teacher-header">
            <FaChalkboardTeacher className="section-icon" />
            <h3>Teacher Information</h3>
          </div>
          <div className="teacher-details">
            <p><strong>Name:</strong> {teacher.personalInfo?.fullName || teacher.fullName}</p>
            <p><strong>Email:</strong> {teacher.personalInfo?.email || "Not available"}</p>
            <p><strong>Contact:</strong> {teacher.personalInfo?.contact || "Not available"}</p>
            <p><strong>Course:</strong> {teacher.personalInfo?.course || "Not available"}</p>
          </div>
        </div>
      )}

      {/* Schedule */}
      {schedule.length > 0 && (
        <div className="section card">
          <h3><FaCalendarAlt className="section-icon" /> Schedule</h3>
          <ul>
            {schedule.map((s, idx) => (
              <li key={idx}>{s.day}: {s.startTime} - {s.endTime}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Live Class */}
      <div className="section card">
        <div className="live-header">
          <h3><FaVideo className="section-icon" /> Live Class</h3>
          {liveSession?.status === "ACTIVE" && <span className="live-badge">LIVE</span>}
        </div>
        {liveSession?.status === "ACTIVE" ? (
          <div className="live-card active">
            <p>🔴 Teacher is currently conducting the class.</p>
            <button className="join-live-btn" onClick={joinSession}>Join Live Class</button>
          </div>
        ) : (
          <div className="live-card waiting">
            <p>🕒 Waiting for teacher...</p>
          </div>
        )}
      </div>

      {/* Exams */}
      {exams.length > 0 && (
        <div className="section card">
          <h3><FaClipboardList className="section-icon" /> Exams</h3>
          <ul>
            {exams.sort((a,b) => new Date(a.startTime) - new Date(b.startTime))
              .map(exam => {
                const now = new Date();
                const start = new Date(exam.startTime);
                const end = new Date(exam.endTime);
                const isActive = now >= start && now <= end;
                return (
                  <li key={exam.id} className="exam-item">
                    <div className="exam-info">
                      <strong>{exam.title}</strong>
                      <span className={`status ${exam.status?.toLowerCase()}`}>{exam.status}</span>
                      <p>{start.toLocaleString()} - {end.toLocaleString()}</p>
                    </div>
                    {isActive && student ? (
                      <button className="attempt-exam-btn"
                        onClick={() => navigate(`/studentdashboard/exam/${exam.id}`, { state: { studentId: student.id } })}
                      >
                        Attempt Exam
                      </button>
                    ) : (
                      <span className="exam-not-active">{now < start ? "Upcoming" : "Closed"}</span>
                    )}
                  </li>
                );
              })}
          </ul>
        </div>
      )}

      {/* Assignments */}
      {student && classCode && (
        <div className="section card">
          <h3><FaClipboardList className="section-icon" /> Assignments</h3>
          <StudentAssignments classCode={classCode} studentId={student.id} />
        </div>
      )}

      {/* Study Materials */}
      <div className="section card">
        <h3><FaFileAlt className="section-icon" /> Study Materials</h3>
        {loading ? (
          <p>Loading materials...</p>
        ) : materials.length === 0 ? (
          <p>No study materials uploaded yet.</p>
        ) : (
          <div className="materials-grid">
            {materials.map(material => (
              <div key={material.id} className="material-card">
                <div className="material-top">
                  <div className="file-icon">{getFileIcon(material.fileName)}</div>
                  <div className="material-info">
                    <h4>{material.title}</h4>
                    {material.description && <p>{material.description}</p>}
                  </div>
                </div>
                <div className="material-actions">
                  <a
                    href={`${api.defaults.baseURL}/api/materials/download/${material.fileName}`}
                    download
                    className="download-btn"
                  >
                    <FaDownload /> Download
                  </a>
                  <a
                    href={`${api.defaults.baseURL}/api/materials/download/${material.fileName}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="view-btn"
                  >
                    <FaEye /> View
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentClass;