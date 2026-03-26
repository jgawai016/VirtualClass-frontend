import { useEffect, useState } from "react";
import axios from "axios";

const ScheduleList = ({ classCode }) => {

  const [schedules, setSchedules] = useState([]);

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/api/classes/${classCode}/schedules`
      );
      setSchedules(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Class Schedule</h2>

      {schedules.map((schedule) => (
        <div
          key={schedule.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px"
          }}
        >
          <p><b>Subject:</b> {schedule.subject}</p>
          <p><b>Date:</b> {schedule.date}</p>
          <p><b>Time:</b> {schedule.startTime} - {schedule.endTime}</p>

          {/* 🔥 JOIN BUTTON */}
          {schedule.meetingLink ? (
            <button
              onClick={() => window.open(schedule.meetingLink, "_blank")}
              style={{
                background: "#6264A7",
                color: "#fff",
                border: "none",
                padding: "6px 12px",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Join via Teams
            </button>
          ) : (
            <span>No Meeting Link</span>
          )}
        </div>
      ))}

    </div>
  );
};

export default ScheduleList;