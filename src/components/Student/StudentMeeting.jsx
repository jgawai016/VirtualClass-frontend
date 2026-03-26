import React, { useEffect, useRef, useState } from "react";
import Peer from "simple-peer";
import { useLocation, useParams } from "react-router-dom";

const StudentMeeting = () => {
  const { classCode } = useParams();
  const location = useLocation();
  const teacherToken = location.state?.meetingToken;

  const videoRef = useRef();
  const [peer, setPeer] = useState(null);

  useEffect(() => {
    if (!teacherToken) return alert("No meeting token found!");

    const startStudentMeeting = async () => {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      if (videoRef.current) videoRef.current.srcObject = stream;

      const newPeer = new Peer({
        initiator: false,
        trickle: false,
        stream,
      });

      newPeer.on("signal", (data) => {
        console.log("Student Signal Data (send to teacher):", data);
        // In a real app, send this back to backend or teacher
      });

      newPeer.on("stream", (teacherStream) => {
        const video = document.getElementById("teacherVideo");
        if (video) video.srcObject = teacherStream;
      });

      // Signal teacher's token
      newPeer.signal(JSON.parse(teacherToken));
      setPeer(newPeer);
    };

    startStudentMeeting();
  }, [teacherToken]);

  return (
    <div>
      <h2>Student Meeting - Class {classCode}</h2>
      <video ref={videoRef} autoPlay playsInline muted />
      <h4>Teacher Video:</h4>
      <video id="teacherVideo" autoPlay playsInline />
    </div>
  );
};

export default StudentMeeting;