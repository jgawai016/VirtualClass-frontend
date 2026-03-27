import { useEffect, useState } from "react";
import api from "../Home/API"; // Using your API file
import "../../style/ScheduleList.css";

const ScheduleList = ({ classCode }) => {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchedules();
  }, [classCode]);

  const fetchSchedules = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/api/classes/${classCode}/schedules`);
      setSchedules(res.data);
    } catch (err) {
      console.error("Error fetching schedules:", err);
      alert("Failed to load schedules.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p style={{ padding: "20px" }}>Loading schedules...</p>;

  if (schedules.length === 0)
    return <p style={{ padding: "20px" }}>No schedules available.</p>;

  return (
    <div className="schedule-list-container">
      <h2>Class Schedule</h2>

      {schedules.map((schedule) => (
        <div key={schedule.id} className="schedule-card">
          <p><b>Subject:</b> {schedule.subject}</p>
          <p><b>Date:</b> {schedule.date}</p>
          <p><b>Time:</b> {schedule.startTime} - {schedule.endTime}</p>

          {schedule.meetingLink ? (
            <button
              className="join-btn"
              onClick={() => window.open(schedule.meetingLink, "_blank")}
            >
              Join via Teams
            </button>
          ) : (
            <span className="no-link">No Meeting Link</span>
          )}
        </div>
      ))}
    </div>
  );
};

export default ScheduleList;