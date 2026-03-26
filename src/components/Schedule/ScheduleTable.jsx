const ScheduleTable = ({ schedules, role, onEdit }) => {

  return (
    <table className="table table-bordered">
      <thead className="table-light">
        <tr>
          <th>Date</th>
          <th>Time</th>
          <th>Subject</th>
          <th>Status</th>
          {role === "teacher" && <th>Action</th>}
        </tr>
      </thead>

      <tbody>
        {schedules.length > 0 ? (
          schedules.map((s) => (
            <tr key={s.id}>
              <td>{s.date}</td>

              <td>
                {s.startTime} - {s.endTime}
              </td>

              <td>{s.subject}</td>

              <td>
                <span
                  className={`badge ${
                    s.status === "TODAY"
                      ? "bg-success"
                      : s.status === "UPCOMING"
                      ? "bg-primary"
                      : "bg-secondary"
                  }`}
                >
                  {s.status}
                </span>
              </td>

              {role === "teacher" && (
                <td>
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => onEdit(s)}
                  >
                    Edit
                  </button>
                </td>
              )}
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="5" className="text-center">
              No schedules found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default ScheduleTable;