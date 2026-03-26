import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import Hls from "hls.js";
import "../../style/StudentLiveClass.css";

const StudentLiveClass = () => {

  const location = useLocation();
  const navigate = useNavigate();
  const videoRef = useRef(null);

  const streamUrl = location.state?.streamUrl;

  useEffect(() => {

    if (!streamUrl) return;

    const video = videoRef.current;

    if (Hls.isSupported()) {

      const hls = new Hls();
      hls.loadSource(streamUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play();
      });

    }

  }, [streamUrl]);

  return (

    <div className="live-container">

      {/* HEADER */}
      <div className="live-header">

        <h2>🔴 Live Class</h2>

        <button
          className="leave-btn"
          onClick={() => navigate(-1)}
        >
          Leave Class
        </button>

      </div>

      {/* MAIN AREA */}
      <div className="live-main">

        {/* VIDEO SECTION */}
        <div className="video-section">

          <video
            ref={videoRef}
            controls
            autoPlay
            className="live-video"
          />

        </div>

        {/* SIDE PANEL */}
        <div className="side-panel">

          {/* CLASS INFO */}
          <div className="class-info">

            <h3>Class Info</h3>

            <p><strong>Subject:</strong> Advanced Java</p>
            <p><strong>Teacher:</strong> John Doe</p>
            <p><strong>Status:</strong> Live</p>

          </div>

          {/* CHAT BOX */}
          <div className="chat-box">

            <h3>Live Chat</h3>

            <div className="chat-messages">

              <p><b>Student1:</b> Hello sir</p>
              <p><b>Student2:</b> Good morning</p>

            </div>

            <div className="chat-input">

              <input
                type="text"
                placeholder="Type message..."
              />

              <button>Send</button>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
};

export default StudentLiveClass;