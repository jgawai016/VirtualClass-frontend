import { useEffect, useState } from "react";

const useLoginTimer = () => {
  const [duration, setDuration] = useState("00:00:00");

  useEffect(() => {
    const startTime = localStorage.getItem("loginTime");

    if (!startTime) return;

    const interval = setInterval(() => {
      const diff = Date.now() - parseInt(startTime);

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setDuration(
        `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return duration;
};

export default useLoginTimer;