import { useState } from "react";
import api from "../Home/API"; // Using your API file
import "../../style/ScheduleForm.css";

const ScheduleForm = ({ classCode }) => {
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [subject, setSubject] = useState("");
  const [teacherId, setTeacherId] = useState("");
  const [meetingLink, setMeetingLink] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!date || !startTime || !endTime || !subject || !teacherId) {
      alert("Please fill all required fields!");
      return;
    }

    setSubmitting(true);

    try {
      await api.post(`/api/classes/${classCode}/schedules`, {
        date,
        startTime,
        endTime,
        subject,
        teacherId,
        meetingLink,
      });

      alert("Schedule Created Successfully");

      // Reset form
      setDate("");
      setStartTime("");
      setEndTime("");
      setSubject("");
      setTeacherId("");
      setMeetingLink("");

    } catch (err) {
      console.error(err);
      alert("Error creating schedule");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="schedule-form" onSubmit={handleSubmit}>
      <h2>Create Schedule</h2>

      <div className="form-group">
        <label>Date *</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>

      <div className="form-group">
        <label>Start Time *</label>
        <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
      </div>

      <div className="form-group">
        <label>End Time *</label>
        <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
      </div>

      <div className="form-group">
        <label>Subject *</label>
        <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" />
      </div>

      <div className="form-group">
        <label>Teacher ID *</label>
        <input type="number" value={teacherId} onChange={(e) => setTeacherId(e.target.value)} placeholder="Teacher ID" />
      </div>

      <div className="form-group">
        <label>Microsoft Teams Link</label>
        <input type="text" value={meetingLink} onChange={(e) => setMeetingLink(e.target.value)} placeholder="Paste Teams Link" />
      </div>

      <button type="submit" disabled={submitting}>
        {submitting ? "Creating..." : "Create Schedule"}
      </button>
    </form>
  );
};

export default ScheduleForm;