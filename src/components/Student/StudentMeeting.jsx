import React, { useEffect, useRef, useState } from "react";
import Peer from "simple-peer";
import { useLocation, useParams } from "react-router-dom";

const StudentMeeting = () => {
  const { classCode } = useParams();
  const location = useLocation();
  const teacherToken = location.state?.session?.token; // Updated to use session object

  const studentVideoRef = useRef(null);
  const teacherVideoRef = useRef(null);
  const [peer, setPeer] = useState(null);

  useEffect(() => {
    if (!teacherToken) {
      alert("No active meeting token found!");
      return;
    }

    let localStream;
    const startMeeting = async () => {
      try {
        // Get student media
        localStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

        if (studentVideoRef.current) {
          studentVideoRef.current.srcObject = localStream;
        }

        // Initialize Peer
        const newPeer = new Peer({
          initiator: false, // Student is the receiver
          trickle: false,
          stream: localStream,
        });

        // Send signal to teacher
        newPeer.on("signal", (data) => {
          console.log("Student Signal Data:", data);
          // You would send this to backend or teacher via websocket
        });

        // Receive teacher stream
        newPeer.on("stream", (teacherStream) => {
          if (teacherVideoRef.current) {
            teacherVideoRef.current.srcObject = teacherStream;
          }
        });

        // Signal teacher's token
        newPeer.signal(JSON.parse(teacherToken));

        setPeer(newPeer);
      } catch (err) {
        console.error("Error accessing media devices:", err);
        alert("Could not access camera or microphone.");
      }
    };

    startMeeting();

    // Cleanup on unmount
    return () => {
      if (peer) peer.destroy();
      if (localStream) {
        localStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [teacherToken]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Meeting - Class {classCode}</h2>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div>
          <h4>Your Video</h4>
          <video
            ref={studentVideoRef}
            autoPlay
            playsInline
            muted
            style={{ width: "300px", border: "1px solid #ccc", borderRadius: "8px" }}
          />
        </div>

        <div>
          <h4>Teacher Video</h4>
          <video
            ref={teacherVideoRef}
            autoPlay
            playsInline
            style={{ width: "300px", border: "1px solid #ccc", borderRadius: "8px" }}
          />
        </div>
      </div>
    </div>
  );
};

export default StudentMeeting;