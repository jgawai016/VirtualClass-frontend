import { useEffect, useState } from "react";
import axios from "axios";
import "../../style/ClassSchedule.css";

const Schedule = () => {
  const [scheduleData, setScheduleData] = useState([]); // ✅ Initialize as array
  const teacherId = localStorage.getItem("userId");

  useEffect(() => {
    fetchSchedule();
  }, []);

  const fetchSchedule = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/api/schedule/teacher/${teacherId}`
      );

      const grouped = groupByDate(res.data);
      setScheduleData(grouped);

    } catch (err) {
      console.error(err);
    }
  };

  // 🔥 Group sessions by date
  const groupByDate = (data) => {
    const grouped = {};

    data.forEach((item) => {
      const date = item.date;

      if (!grouped[date]) {
        grouped[date] = {
          id: date,
          day: date,
          session: []
        };
      }

      grouped[date].session.push({
        sessionId: item.id,
        sessionName: item.subject,
        startTime: item.startTime,
        endTime: item.endTime,
        status: item.status,
        classCode: item.classCode
      });
    });

    return Object.values(grouped);
  };

  return (
    <div className="container-wrapper">
      <h3>My Schedule</h3>

      {scheduleData.length === 0 && <p>No sessions scheduled.</p>}

      {scheduleData.map((schedulemap) => (
        <div key={schedulemap.id} className="day-card">

          <h5 className="day-title">{schedulemap.day}</h5>

          {schedulemap.session.map((smap) => (
            <div key={smap.sessionId} className="session-card">

              <div className="session-info">
                <p><strong>{smap.sessionName}</strong></p>
                <p>{smap.startTime} - {smap.endTime}</p>
                <p>Class: {smap.classCode}</p>
              </div>

              <div
                className={`status-badge ${
                  smap.status === "UPCOMING"
                    ? "status-upcoming"
                    : smap.status === "COMPLETED"
                    ? "status-completed"
                    : "status-cancelled"
                }`}
              >
                {smap.status}
              </div>

            </div>
          ))}

        </div>
      ))}
    </div>
  );
};

export default Schedule;