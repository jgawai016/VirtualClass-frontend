import React, { useEffect, useRef } from "react";
import { useLocation, useParams } from "react-router-dom";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";
import Peer from "simple-peer";

function StudentLiveSession() {
  const { classCode } = useParams();
  const location = useLocation();

  const videoRef = useRef(null);
  const stompClient = useRef(null);
  const peer = useRef(null);

  useEffect(() => {
    // 🔌 Connect WebSocket
    stompClient.current = new Client({
      webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
      reconnectDelay: 5000,

      onConnect: () => {
        console.log("Student connected to WebSocket ✅");

        stompClient.current.subscribe(`/topic/signal/${classCode}`, (msg) => {
          const data = JSON.parse(msg.body);

          if (peer.current) {
            peer.current.signal(data);
          }
        });

        // 👇 Create peer (student is NOT initiator)
        peer.current = new Peer({
          initiator: false,
          trickle: false,
        });

        peer.current.on("signal", (data) => {
          stompClient.current.publish({
            destination: `/app/signal/${classCode}`,
            body: JSON.stringify(data),
          });
        });

        // 🎥 Receive stream from teacher
        peer.current.on("stream", (stream) => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        });
      },
    });

    stompClient.current.activate();

    // 🧹 Cleanup
    return () => {
      if (peer.current) peer.current.destroy();
      if (stompClient.current) stompClient.current.deactivate();
    };
  }, [classCode]);

  return (
    <div className="student-live-container">
      <h2>🎥 Live Class</h2>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        controls
        className="student-video"
      />
    </div>
  );
}

export default StudentLiveSession;