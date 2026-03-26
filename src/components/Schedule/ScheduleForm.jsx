import { useState } from "react";
import axios from "axios";

const ScheduleForm = ({ classCode }) => {

  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [subject, setSubject] = useState("");
  const [teacherId, setTeacherId] = useState("");
  const [meetingLink, setMeetingLink] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        `http://localhost:8080/api/classes/${classCode}/schedules`,
        {
          date,
          startTime,
          endTime,
          subject,
          teacherId,
          meetingLink   // ✅ IMPORTANT
        }
      );

      alert("Schedule Created Successfully");

    } catch (err) {
      console.error(err);
      alert("Error creating schedule");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px" }}>

      <h2>Create Schedule</h2>

      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} /><br /><br />

      <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} /><br /><br />

      <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} /><br /><br />

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      /><br /><br />

      <input
        type="number"
        placeholder="Teacher ID"
        value={teacherId}
        onChange={(e) => setTeacherId(e.target.value)}
      /><br /><br />

      {/* 🔥 Teams Link */}
      <input
        type="text"
        placeholder="Paste Microsoft Teams Link"
        value={meetingLink}
        onChange={(e) => setMeetingLink(e.target.value)}
      /><br /><br />

      <button type="submit">Create Schedule</button>

    </form>
  );
};

export default ScheduleForm;