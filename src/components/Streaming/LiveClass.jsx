import Hls from "hls.js";
import { useEffect, useRef } from "react";

function LiveClass() {

  const videoRef = useRef(null);

  useEffect(() => {

    const videoSrc = "http://localhost:8081/live/class101.m3u8";

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(videoSrc);
      hls.attachMedia(videoRef.current);
    }

  }, []);

  return (
    <video ref={videoRef} controls width="800" />
  );
}

export default LiveClass;