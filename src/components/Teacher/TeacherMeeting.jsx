import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const TeacherMeeting = () => {
  const { classCode } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const videoRef = useRef();

  const [stream, setStream] = useState(null);
  const [isLive, setIsLive] = useState(true);
  const [loadingStop, setLoadingStop] = useState(false);

  // TeacherId: first from location.state, then localStorage
  const storedUser = JSON.parse(localStorage.getItem("user")) || {};
  const teacherId = location.state?.teacherId || storedUser?.id;

  // Redirect immediately if teacherId is missing
  useEffect(() => {
    if (!teacherId) {
      alert("Teacher info not found!");
      navigate(`/teacher/classDetail/${classCode}`);
    }
  }, [teacherId, navigate, classCode]);

  // Start meeting
  useEffect(() => {
    if (!teacherId) return; // don't start if no teacher

    const startMeeting = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        setStream(mediaStream);
        if (videoRef.current) videoRef.current.srcObject = mediaStream;

        // Notify backend that session has started
        await axios.post("http://localhost:8080/api/live/start", null, {
          params: { classCode, teacherId },
        });
      } catch (error) {
        console.error("Error starting meeting:", error);
        alert("Cannot start meeting. Check permissions or server.");
        setIsLive(false);
      }
    };

    startMeeting();

    return () => {
      // Cleanup local media tracks
      if (stream) stream.getTracks().forEach((track) => track.stop());
    };
  }, [classCode, teacherId, stream]);

  const stopSession = async () => {
    if (!teacherId) return alert("Teacher info not found!");
    setLoadingStop(true);

    try {
      await axios.post("http://localhost:8080/api/live/stop", null, {
        params: { classCode, teacherId },
      });

      setIsLive(false);

      // Stop local media
      if (stream) stream.getTracks().forEach((track) => track.stop());

      alert("Meeting stopped");
      navigate(`/teacher/classDetail/${classCode}`);
    } catch (error) {
      console.error("Error stopping session:", error);
      alert("Cannot stop session. Check server.");
    } finally {
      setLoadingStop(false);
    }
  };

  return (
    <div className="teacher-meeting-container" style={{ textAlign: "center" }}>
      <h2>Teacher Meeting - Class {classCode}</h2>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{
          width: "80%",
          maxWidth: "600px",
          borderRadius: "8px",
          marginTop: "20px",
        }}
      />
      <div style={{ marginTop: "20px" }}>
        {isLive ? (
          <button
            onClick={stopSession}
            disabled={loadingStop}
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              backgroundColor: "#e74c3c",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            {loadingStop ? "Stopping..." : "Stop Meeting"}
          </button>
        ) : (
          <p>Meeting has ended.</p>
        )}
      </div>
    </div>
  );
};

export default TeacherMeeting;