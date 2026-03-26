import { useEffect, useState } from "react";
import axios from "axios";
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
        // Teacher dashboard
        res = await axios.get(
          `http://localhost:8080/api/schedule/teacher/${teacherId}`
        );
      } else {
        // Class schedule
        res = await axios.get(
          "http://localhost:8080/api/schedule/weekly",
          {
            params: {
              classCode,
              startDate: new Date().toISOString().split("T")[0],
            },
          }
        );
      }

      setSchedules(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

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

      {/* TABLE */}
      <ScheduleTable
        schedules={schedules}
        role={role}
        onEdit={(s) => {
          setEditSchedule(s);
          setShowForm(true);
        }}
      />

      {/* FORM */}
      {showForm && (
        <ScheduleForm
          schedule={editSchedule}
          onClose={() => {
            setShowForm(false);
            fetchSchedules();
          }}
        />
      )}
    </div>
  );
};

export default SchedulePage;