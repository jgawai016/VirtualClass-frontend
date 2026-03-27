import { useEffect, useState } from "react";
import api from "../Home/API";
import ScheduleTable from "./ScheduleTable";
import ScheduleForm from "./ScheduleForm";

const SchedulePage = ({ classCode, role = "teacher" }) => {
  const [schedules, setSchedules] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editSchedule, setEditSchedule] = useState(null);

  const teacherId = localStorage.getItem("userId");

  const fetchSchedules = async () => {
    try {
      let res;

      if (role === "teacher" && !classCode) {
        // Fetch teacher's schedules
        res = await api.get(`/api/schedule/teacher/${teacherId}`);
      } else {
        // Fetch class schedule (weekly)
        res = await api.get("/api/schedule/weekly", {
          params: {
            classCode,
            startDate: new Date().toISOString().split("T")[0],
          },
        });
      }

      setSchedules(res.data || []);
    } catch (err) {
      console.error("Error fetching schedules:", err);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, [classCode, role, teacherId]);

  return (
    <div className="container mt-3">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>📅 Schedule</h3>

        {role === "teacher" && (
          <button
            className="btn btn-primary"
            onClick={() => {
              setEditSchedule(null);
              setShowForm(true);
            }}
          >
            + Add Schedule
          </button>
        )}
      </div>

      {/* SCHEDULE TABLE */}
      <ScheduleTable
        schedules={schedules}
        role={role}
        onEdit={(schedule) => {
          setEditSchedule(schedule);
          setShowForm(true);
        }}
      />

      {/* SCHEDULE FORM */}
      {showForm && (
        <ScheduleForm
          schedule={editSchedule}
          onClose={() => {
            setShowForm(false);
            fetchSchedules(); // refresh after adding/updating
          }}
        />
      )}
    </div>
  );
};

export default SchedulePage;