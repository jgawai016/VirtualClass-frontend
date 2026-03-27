import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import CreateAssignment from "../Assignment/CreateAssignment";
import AssignmentList from "../Assignment/AssignmentList";
import CreateExam from "../Exam/CreateExam";
import {
  FaCopy,
  FaUserPlus,
  FaTrash,
  FaPlay,
  FaStop,
  FaRedo,
  FaSearch
} from "react-icons/fa";
import "../../style/ClassDetail.css";

const ClassDetailByCode = () => {
  const { classCode } = useParams();
  const navigate = useNavigate();

  const [classInfo, setClassInfo] = useState(null);
  const [enrolledStudents, setEnrolledStudents] = useState([]);
  const [notEnrolled, setNotEnrolled] = useState([]);
  const [allNotEnrolled, setAllNotEnrolled] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingStop, setLoadingStop] = useState(false);
  const [isLive, setIsLive] = useState(false);
  const [showExamForm, setShowExamForm] = useState(false);

  const storedUser = JSON.parse(localStorage.getItem("user"));
  const teacherId = storedUser?.id;

  // ================= FETCH CLASS DATA =================
  const fetchClassData = async () => {
    try {
      const classRes = await axios.get(
        `http://localhost:8080/api/classes/code/${classCode}`
      );
      setClassInfo(classRes.data);

      const enrolledRes = await axios.get(
        `http://localhost:8080/api/enrollment/class/${classCode}/students`
      );
      const enrolled = enrolledRes.data;
      setEnrolledStudents(enrolled);

      const allStudentsRes = await axios.get(
        `http://localhost:8080/api/students`
      );
      const allStudents = allStudentsRes.data;

      const enrolledIds = new Set(enrolled.map((s) => s.id));
      const notEnrolledStudents = allStudents.filter(
        (s) => !enrolledIds.has(s.id)
      );
      setNotEnrolled(notEnrolledStudents);
      setAllNotEnrolled(notEnrolledStudents);
    } catch (error) {
      console.error("Error fetching class data:", error);
    } finally {
      setLoading(false);
    }
  };

  // ================= LIVE SESSION =================
  const checkLiveSession = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/api/live/status/${classCode}`
      );
      setIsLive(res.data?.status === "ACTIVE");
    } catch (error) {
      console.error(error);
    }
  };

  const startSession = async () => {
    if (!teacherId) return alert("Teacher info not found!");
    try {
      await axios.post(
        "http://localhost:8080/api/live/start",
        null,
        { params: { classCode, teacherId } }
      );
      setIsLive(true);
      navigate(`/teacher/live/${classCode}`, { state: { teacherId } });
    } catch (error) {
      alert("Cannot start session");
    }
  };

  const stopSession = async () => {
    setLoadingStop(true);
    try {
      await axios.post(
        "http://localhost:8080/api/live/stop",
        null,
        { params: { classCode, teacherId } }
      );
      setIsLive(false);
    } catch (error) {
      alert("Error stopping session");
    } finally {
      setLoadingStop(false);
    }
  };

  // ================= SEARCH STUDENTS =================
  const searchStudents = (value) => {
    setSearch(value);
    if (!value) return setNotEnrolled(allNotEnrolled);

    const filtered = allNotEnrolled.filter(
      (s) =>
        s.fullName?.toLowerCase().includes(value.toLowerCase()) ||
        s.email?.toLowerCase().includes(value.toLowerCase())
    );
    setNotEnrolled(filtered);
  };

  // ================= COPY CLASS CODE =================
  const copyClassCode = () => {
    navigator.clipboard.writeText(classCode);
    alert("Copied ✅");
  };

  // ================= LIFECYCLE =================
  useEffect(() => {
    fetchClassData();
    checkLiveSession();
    const interval = setInterval(checkLiveSession, 5000);
    return () => clearInterval(interval);
  }, [classCode]);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="class-dashboard">
      {/* ===== CLASS INFO ===== */}
      <div className="class-card">
        <h2>{classInfo.className}</h2>
        <p>{classInfo.subject}</p>
        <p>{classInfo.teacher?.fullName}</p>

        <div className="header-buttons">
          {!isLive ? (
            <button onClick={startSession}>
              <FaPlay /> Go Live
            </button>
          ) : (
            <>
              <button
                onClick={() => navigate(`/teacher/live/${classCode}`)}
              >
                <FaRedo /> Rejoin
              </button>
              <button onClick={stopSession} disabled={loadingStop}>
                <FaStop /> Stop
              </button>
            </>
          )}
        </div>

        <button onClick={copyClassCode}>
          <FaCopy /> Copy Code
        </button>
      </div>

      {/* ===== EXAMS ===== */}
      <div className="section">
        <h3>Exams</h3>
        {!showExamForm ? (
          <button onClick={() => setShowExamForm(true)}>➕ Create Exam</button>
        ) : (
          <CreateExam classCode={classCode} teacherId={teacherId} />
        )}
      </div>

      {/* ===== ASSIGNMENTS ===== */}
      <CreateAssignment classCode={classCode} teacherId={teacherId} />
      <AssignmentList classCode={classCode} />

      {/* ===== INVITE STUDENTS ===== */}
      <div className="section">
        <h3>Invite Students</h3>
        <input
          value={search}
          onChange={(e) => searchStudents(e.target.value)}
          placeholder="Search..."
        />
        <div className="grid">
          {notEnrolled.map((s) => (
            <div key={s.id} className="student-card">
              <h4>{s.fullName}</h4>
              <p>{s.email}</p>
              <button>
                <FaUserPlus /> Enroll
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClassDetailByCode;